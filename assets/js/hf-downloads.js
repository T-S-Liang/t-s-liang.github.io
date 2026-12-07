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

  function githubStarsBadgeUrl(repo) {
    var api = "https://api.github.com/repos/" + repo;
    return (
      "https://img.shields.io/badge/dynamic/json?url=" +
      encodeURIComponent(api) +
      "&query=%24.stargazers_count&label=s"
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

  function refresh(node) {
    var pulseModel = node.getAttribute("data-model-pulse");
    var githubRepo = node.getAttribute("data-github-stars");
    var model = pulseModel || githubRepo || node.getAttribute("data-hf-downloads");
    if (!model) return;

    var url = pulseModel
      ? pulseBadgeUrl(
          pulseModel,
          node.getAttribute("data-model-pulse-field") || "fam_all"
        )
      : githubRepo
        ? githubStarsBadgeUrl(githubRepo)
        : badgeUrl(model);

    fetch(url, { credentials: "omit" })
      .then(function (res) {
        if (!res.ok) throw new Error("badge " + res.status);
        return res.text();
      })
      .then(function (svg) {
        var match =
          svg.match(/aria-label="[^"]*:\s*([\d,]+)"/i) ||
          svg.match(/<title>[^<:]*:\s*([\d,]+)<\/title>/i);
        if (!match) throw new Error("count not found");
        var count = parseInt(match[1].replace(/,/g, ""), 10);
        if (!isFinite(count)) throw new Error("bad count");
        apply(node, count);
      })
      .catch(function () {
        // Keep the static fallback already in the markup.
      });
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
