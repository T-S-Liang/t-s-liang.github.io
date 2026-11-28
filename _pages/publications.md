---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: false
---

<style>
.section-lead {
  margin: 0 0 0.8rem;
  color: var(--ink-subtle);
  line-height: 1.6;
}

.venue-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  margin-bottom: 0.4rem;
  padding: 0.2rem 0.58rem;
  border-radius: 4px;
  background: var(--badge-default);
  color: var(--badge-ink);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  line-height: 1.35;
  white-space: nowrap;
}

.venue-badge--preprint {
  background: var(--badge-preprint);
}

.venue-badge--journal {
  background: var(--badge-journal);
}

.venue-badge--award {
  background: var(--badge-award);
}

.venue-badge--conference {
  background: var(--badge-conference);
}

.venue-badge--workshop {
  background: var(--badge-workshop);
}

.venue-badge + .venue-badge {
  margin-left: 0.35rem;
}

.venue-badge__note {
  font-weight: 600;
  opacity: 0.88;
}

.resource-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.75rem;
}

.resource-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  padding: 0.28rem 0.62rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface-sunken);
  color: var(--pill-ink);
  font-size: 0.84rem;
  line-height: 1.2;
  text-decoration: none !important;
  white-space: nowrap;
}

.resource-pill:hover {
  background: var(--pill-hover);
  border-color: var(--pill-hover-border);
}

.resource-pill--disabled {
  opacity: 0.58;
  cursor: help;
  border-style: dashed;
}

.resource-pill__mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.15rem;
  height: 1.15rem;
  color: var(--pill-mark);
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1;
}

.resource-pill__mark img {
  width: 0.92rem;
  height: 0.92rem;
  display: block;
}

.resource-pill__mark--pdf {
  min-width: 1.4rem;
  height: 1rem;
  padding: 0 0.18rem;
  border-radius: 3px;
  background: #e14b3b;
  color: #ffffff;
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.05em;
}

.resource-pill__mark--downloads {
  min-width: 2.1rem;
  height: 1rem;
  padding: 0 0.28rem;
  border-radius: 3px;
  background: #ffd21e;
  color: #121212;
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
}

.publication-table {
  width: 100% !important;
  border-spacing: 0 0.45rem !important;
  border-collapse: separate !important;
}

.publication-table td {
  padding: 0.62rem 0.9rem !important;
  border: 1px solid var(--line-strong) !important;
  border-radius: 6px;
  background: var(--surface-sunken);
  vertical-align: middle;
}

@media (max-width: 768px) {
  .resource-links {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem 0.45rem;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  .resource-pill {
    padding: 0.32rem 0.5rem;
    font-size: 0.8rem;
    white-space: normal;
    justify-content: center;
    text-align: center;
    min-height: 2.35rem;
    box-sizing: border-box;
  }

  .resource-pill__mark {
    flex-shrink: 0;
  }

  .publication-table {
    width: 100% !important;
    max-width: 100% !important;
    display: block !important;
    box-sizing: border-box !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .publication-table tbody {
    display: block !important;
    width: 100% !important;
    box-sizing: border-box !important;
  }

  .publication-table tr {
    display: block !important;
    margin-bottom: 25px !important;
    width: 100% !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
  }

  .publication-table td {
    display: block !important;
    width: 100% !important;
    max-width: 100% !important;
    padding: 0.95rem !important;
    margin: 0 !important;
    box-sizing: border-box !important;
    word-wrap: break-word !important;
    word-break: break-word !important;
    overflow-wrap: break-word !important;
    hyphens: auto !important;
  }

  .publication-table td * {
    word-wrap: break-word !important;
    word-break: break-word !important;
    overflow-wrap: break-word !important;
  }
}
</style>

<!-- {% if author.googlescholar %}
  You can also find my articles on <u><a href="{{author.googlescholar}}">my Google Scholar profile</a>.</u>
{% endif %}

{% include base_path %}

{% for post in site.publications reversed %}
  {% include archive-single.html %}
{% endfor %} -->

<p class="section-lead">†These authors contributed equally. *Corresponding author.</p>

<table class="publication-table" style="width:100%;border:None;border-spacing:0px;border-collapse:separate;margin-right:0;margin-left:0;font-size:0.95em;">

  <tr>
    <td style="padding:5px;vertical-align:middle;border-right:none;border-bottom:none;">
      <span class="venue-badge venue-badge--preprint">Preprint 2026</span>
      <br>
      <b>8. "Beyond Image-Text Pairs: Aligning Semantic Changes for Fine-Grained Visual Understanding"</b>,
      <br>
      Yujie Sun, Zeqing Wang, <u>Shuang Liang</u>, Zhenlin Zhao, Kunyu Zhang and Xiaowu Sun.
      <div class="resource-links">
        <a class="resource-pill" href="https://arxiv.org/pdf/2611.32817">
          <span class="resource-pill__mark resource-pill__mark--pdf">PDF</span>
          <span>PDF</span>
        </a>
        <a class="resource-pill" href="https://arxiv.org/abs/2611.32817">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/arxiv" alt="arXiv logo"></span>
          <span>arXiv</span>
        </a>
      </div>
    </td>
  </tr>


  <tr>
    <td style="padding:5px;vertical-align:middle;border-right:none;border-bottom:none;">
      <span class="venue-badge venue-badge--preprint">Preprint 2026</span>
      <br>
      <b>7. "Association profile conditioning in a set-temporal transformer for cross-session intracortical motor decoding"</b>,
      <br>
      Xinyuan Zhang†, Handong Mo†, Pengfei Wen†, <u>Shuang Liang</u>, Jichang Yang, Yan Zeng, Zhongrui Wang* and Han Wang*.
      <div class="resource-links">
        <a class="resource-pill" href="https://arxiv.org/pdf/2609.39080">
          <span class="resource-pill__mark resource-pill__mark--pdf">PDF</span>
          <span>PDF</span>
        </a>
        <a class="resource-pill" href="https://github.com/HsinyuanZhang/APST">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/github" alt="GitHub logo"></span>
          <span>Code</span>
        </a>
        <a class="resource-pill" href="https://arxiv.org/abs/2609.39080">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/arxiv" alt="arXiv logo"></span>
          <span>arXiv</span>
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td style="padding:5px;vertical-align:middle;border-right:none;border-bottom:none;">
      <span class="venue-badge venue-badge--preprint">Preprint 2026</span>
      <br>
      <b>6. "SAGE: Salient Factor Discovery and Generation with Visual Foundation Representations"</b>,
      <br>
      <u>Shuang Liang</u>†, Lejun Liao†, Shiyuan Zhang†, Max C. Zhang, Xiaolong Luo, Han Wang, Stefano Anzellotti and Yuan Yuan*.
{% assign sage = site.data.home.common.publications.items | where: "title", "SAGE: Salient Factor Discovery and Generation with Visual Foundation Representations" | first %}
{% include home/pills.html links=sage.links %}
    </td>
  </tr>

  <tr>
    <td style="padding:5px;vertical-align:middle;border-right:none;border-bottom:none;">
      <span class="venue-badge">IEDM 2026</span>
      <br>
      <b>5. "All-PWM RRAM Compute-in-Memory with In-Loop State Memory for Energy-Efficient Closed-Loop State Evolution"</b>,
      <br>
      Jichang Yang†, Xinyuan Zhang†, Songqi Wang†, Hegan Chen, Z. Li, <u>Shuang Liang</u>, Hangming Zhang, Ning Lin, Yi Li, Zhongrui Wang* and Han Wang*.
    </td>
  </tr>

  <tr>
    <td style="padding:5px;vertical-align:middle;border-right:none;border-bottom:none;">
      <span class="venue-badge venue-badge--conference">NeurIPS 2026 E&D</span>
      <br>
      <b>4. "From Pixels to Concepts: Do Segmentation Models Understand What They Segment?"</b>,
      <br>
      <u>Shuang Liang</u>†, Zeqing Wang†, Yuxian Li†, Xihui Liu and Han Wang*.
      <div class="resource-links">
        <a class="resource-pill" href="/files/CAFE.pdf">
          <span class="resource-pill__mark resource-pill__mark--pdf">PDF</span>
          <span>PDF</span>
        </a>
        <a class="resource-pill" href="/files/CAFE_NeurIPS_Poster.png">
          <span class="resource-pill__mark"><i class="fa fa-image" aria-hidden="true"></i></span>
          <span>Poster</span>
        </a>
        <a class="resource-pill" href="https://tsliang.top/CAFE/">
          <span class="resource-pill__mark"><i class="fa fa-window-maximize" aria-hidden="true"></i></span>
          <span>Project Page</span>
        </a>
        <a class="resource-pill" href="https://github.com/T-S-Liang/CAFE">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/github" alt="GitHub logo"></span>
          <span>Code</span>
        </a>
        <a class="resource-pill" href="https://huggingface.co/datasets/teemosliang/CAFE">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/huggingface" alt="Hugging Face logo"></span>
          <span>Dataset</span>
        </a>
        <a class="resource-pill" href="https://arxiv.org/abs/2605.09591">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/arxiv" alt="arXiv logo"></span>
          <span>arXiv</span>
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td style="padding:5px;vertical-align:middle;border-right:none;border-bottom:none;">
      <span class="venue-badge">IEDM 2025</span>
      <br>
      <b>3. "A Monolithic Reconfigurable RRAM CIM Array Integrating PUF, TRNG, and a Lightweight Block Cipher for Secure Edge AI"</b>,
      <br>
      Songqi Wang†, <u>Shuang Liang†</u>, Shaonan Wu†, Zhiqi Yang, Jichang Yang, Xinyuan Zhang, Yi Li, Yuhao Zhang*, Zhongrui Wang*, Aoyang Zhang* and Han Wang*.
      <div class="resource-links">
        <a class="resource-pill" href="https://scholar.google.com.hk/citations?view_op=view_citation&hl=zh-CN&user=L236mPUAAAAJ&citation_for_view=L236mPUAAAAJ:9yKSN-GCB0IC" target="_blank">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/googlescholar" alt="Google Scholar logo"></span>
          <span>Google Scholar</span>
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td style="padding:5px;vertical-align:middle;border-right:none;border-bottom:none;">
      <span class="venue-badge venue-badge--conference">WACV 2027</span><span class="venue-badge venue-badge--workshop">ECCV Workshop 2026</span>
      <br>
      <b>2. "SDPose: Exploiting Diffusion Priors for Out-of-Domain and Robust Pose Estimation"</b>,
      <br>
      <u>Shuang Liang</u>†, Jing He†, Lejun Liao, Chuanmeizhi Wang, Guo Zhang, Yingcong Chen and Yuan Yuan*.
      <div class="resource-links">
        <a class="resource-pill" href="/files/SDPose.pdf">
          <span class="resource-pill__mark resource-pill__mark--pdf">PDF</span>
          <span>PDF</span>
        </a>
        <a class="resource-pill" href="https://github.com/T-S-Liang/SDPose-OOD">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/github" alt="GitHub logo"></span>
          <span>Code</span>
        </a>
        <a class="resource-pill" href="https://arxiv.org/abs/2509.24980">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/arxiv" alt="arXiv logo"></span>
          <span>arXiv</span>
        </a>
        <a class="resource-pill" href="https://t-s-liang.github.io/SDPose">
          <span class="resource-pill__mark"><i class="fa fa-window-maximize" aria-hidden="true"></i></span>
          <span>Project Page</span>
        </a>
        <a class="resource-pill" href="https://huggingface.co/spaces/teemosliang/SDPose">
          <span class="resource-pill__mark"><img src="https://cdn.simpleicons.org/huggingface" alt="Hugging Face logo"></span>
          <span>Demo</span>
        </a>
        <a class="resource-pill" href="https://docs.comfy.org/tutorials/utility/pose-detection-sdpose">
          <span class="resource-pill__mark"><img src="/images/comfy-symbol.svg" alt="ComfyUI icon"></span>
          <span>ComfyUI</span>
        </a>
        <a class="resource-pill" href="https://human-motion-world-model.github.io/">
          <span class="resource-pill__mark"><i class="fa fa-users" aria-hidden="true"></i></span>
          <span>ECCV 2026 HuMoWM Workshop</span>
        </a>
        <a class="resource-pill" href="https://huggingface.co/Comfy-Org/SDPose" target="_blank" rel="noopener" title="Comfy-Org/SDPose · downloads last month on Hugging Face">
          <span class="resource-pill__mark resource-pill__mark--downloads" data-hf-downloads="Comfy-Org/SDPose">81.8k</span>
          <span>HF downloads / mo</span>
        </a>
      </div>
    </td>
  </tr>

  <tr>
    <td style="padding:5px;vertical-align:middle;border-right:none;border-bottom:none;">
      <span class="venue-badge venue-badge--journal">Opt. Express 2025 <span class="venue-badge__note">JCR Q1, CAS Q2</span></span>
      <br>
      <b>1. "Saturable Absorption of Few-layer $\mathrm{WS_{2}}$ and $\mathrm{WSe_{2}}$ at Exciton Resonance"</b>,
      <br>
      <u>Shuang Liang</u>, Yuze Lu, Haimu Liu, Xiaohe Shang, Jiamin Ji, Rongguang Du, Yiling Yu and Shunping Zhang*.
      <div class="resource-links">
        <a class="resource-pill" href="/files/OE25.pdf">
          <span class="resource-pill__mark resource-pill__mark--pdf">PDF</span>
          <span>PDF</span>
        </a>
        <a class="resource-pill" href="https://doi.org/10.1364/OE.539834">
          <span class="resource-pill__mark"><img src="/images/optica-symbol.svg" alt="Optica icon"></span>
          <span>Optica</span>
        </a>
      </div>
    </td>
  </tr>
</table>
