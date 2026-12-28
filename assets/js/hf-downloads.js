/*! Live download counts for resource pills.
 *  The source APIs block cross-origin reads, so we pull shields.io dynamic
 *  badges (CORS-open) and parse the counts from their SVG labels.
 */
(function () {
  var nodes = document.querySelectorAll(
    "[data-hf-downloads], [data-model-pulse], [data-github-stars]"
  );
  if (!nodes.length) return;

  function formatCount(n) {
    if (n >= 1e6) {
      var m = n / 1e6;
      return (m >= 10 ? m.toFixed(0) : m.toFixed(1).replace(/\.0$/, "")) + "M";
    }
    if (n >= 1e3) {
      var k = n / 1e3;
      return (k >= 100 ? k.toFixed(0) : k.toFixed(1).replace(/\.0$/, "")) + "k";
    }
    return String(n);
  }

  function badgeUrl(modelId) {
    var api = "https://huggingface.co/api/models/" + modelId;
    return (
      "https://img.shields.io/badge/dynamic/json?url=" +
      encodeURIComponent(api) +
      "&query=%24.downloads&label=d"
    );
  }

  function pulseBadgeUrl(modelId, field) {
    var api = "https://modelpulse.ifsp.dev/api/model/" + modelId;
    return (
      "https://img.shields.io/badge/dynamic/json?url=" +
      encodeURIComponent(api) +
      "&query=" +
      encodeURIComponent("$.model." + field) +
      "&label=d"
    );
  }

  function apply(node, count) {
    node.textContent = formatCount(count);
    var anchor = node.closest("a");
    if (anchor) {
      var pulseModel = node.getAttribute("data-model-pulse");
      var githubRepo = node.getAttribute("data-github-stars");
      var target = pulseModel || githubRepo || node.getAttribute("data-hf-downloads");
      var suffix = pulseModel
        ? " aggregated family downloads all time (Model Pulse)"
        : githubRepo
          ? " stars on GitHub"
          : " downloads last month on Hugging Face";
      anchor.title = (target ? target + " · " : "") + count.toLocaleString("en-US") + suffix;
    }
  }

  function cacheKey(node) {
    return (
      "pill-count:" +
      (node.getAttribute("data-model-pulse") ||
        node.getAttribute("data-github-stars") ||
        node.getAttribute("data-hf-downloads")) +
      ":" +
      (node.getAttribute("data-model-pulse-field") || "")
    );
  }

  function readCache(node) {
    try {
      var raw = window.localStorage.getItem(cacheKey(node));
      var n = raw ? parseInt(raw, 10) : NaN;
      return isFinite(n) ? n : null;
    } catch (e) {
      return null;
    }
  }

  function writeCache(node, count) {
    try {
      window.localStorage.setItem(cacheKey(node), String(count));
    } catch (e) {}
  }

  function fetchWithTimeout(url, ms) {
    if (typeof AbortController === "undefined") {
      return fetch(url, { credentials: "omit" });
    }
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, ms);
    return fetch(url, { credentials: "omit", signal: ctrl.signal }).then(
      function (res) { clearTimeout(timer); return res; },
      function (err) { clearTimeout(timer); throw err; }
    );
  }

  function parseBadge(svg) {
    var match =
      svg.match(/aria-label="[^"]*:\s*([\d,]+)"/i) ||
      svg.match(/<title>[^<:]*:\s*([\d,]+)<\/title>/i);
    if (!match) throw new Error("count not found");
    var count = parseInt(match[1].replace(/,/g, ""), 10);
    if (!isFinite(count)) throw new Error("bad count");
    return count;
  }

  function loadCount(node, attempt) {
    var pulseModel = node.getAttribute("data-model-pulse");
    var githubRepo = node.getAttribute("data-github-stars");

    var request;
    if (githubRepo) {
      // GitHub's API allows cross-origin reads, so no proxy is needed for stars.
      request = fetchWithTimeout("https://api.github.com/repos/" + githubRepo, 8000)
        .then(function (res) {
          if (!res.ok) throw new Error("github " + res.status);
          return res.json();
        })
        .then(function (json) { return json.stargazers_count; });
    } else {
      var url = pulseModel
        ? pulseBadgeUrl(pulseModel, node.getAttribute("data-model-pulse-field") || "fam_all")
        : badgeUrl(node.getAttribute("data-hf-downloads"));
      request = fetchWithTimeout(url, 10000)
        .then(function (res) {
          if (!res.ok) throw new Error("badge " + res.status);
          return res.text();
        })
        .then(parseBadge);
    }

    return request.then(function (count) {
      if (!isFinite(count)) throw new Error("bad count");
      writeCache(node, count);
      apply(node, count);
    }).catch(function () {
      if (attempt < 2) {
        return new Promise(function (resolve) {
          setTimeout(resolve, 1500 * (attempt + 1));
        }).then(function () { return loadCount(node, attempt + 1); });
      }
      // Keep whatever is already shown (last cached value or the static fallback).
    });
  }

  function refresh(node) {
    var model =
      node.getAttribute("data-model-pulse") ||
      node.getAttribute("data-github-stars") ||
      node.getAttribute("data-hf-downloads");
    if (!model) return;

    // Show the last value that loaded successfully while the fresh one is fetched.
    var cached = readCache(node);
    if (cached !== null) apply(node, cached);

    loadCount(node, 0);
  }

  // These badges live below the fold. Do not compete with the first paint.
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          refresh(entry.target);
        }
      });
    }, { rootMargin: "200px" });
    Array.prototype.forEach.call(nodes, function (node) {
      observer.observe(node);
    });
  } else {
    Array.prototype.forEach.call(nodes, refresh);
  }
})();
