---
title: 'Generative Pretraining as a Data Lever: From Image Diffusion to General-Purpose Video Vision Learners'
date: 2026-12-31
permalink: /posts/2026/12/diffusion-as-scalable-pretraining-data-lever/
tags:
  - Diffusion Models
  - Representation Learning
  - Pretraining
  - Computer Vision
  - World Models
---

Progress in visual perception has long been tied to scaling task-specific labels: millions of RGB-D frames for monocular depth, large annotated keypoint corpora for human pose estimation, and dense video datasets for temporal geometry. While this supervised recipe achieves strong in-domain accuracy, it runs into a persistent data bottleneck. Dense 3D and 4D annotations (metric depth, surface normals, 133-keypoint whole-body pose, camera trajectories) are costly to collect, noisy in the wild, and narrow in visual coverage. When a supervised model trained on natural photographs is evaluated on paintings, illustrations, weather corruptions, or humanoid robots, accuracy drops sharply.

A sequence of recent works, including **Marigold** (CVPR 2024), **Lotus** (ICLR 2025), **SDPose** (WACV 2027, ECCV 2026 HuMoWM Workshop), **DVD** (TMLR 2026, ICML 2026 Workshop), and **GenCeption** (ECCV 2026), points to a different scaling path. Generative modeling (image and video diffusion) provides a scalable pretraining paradigm over web-scale visual data; on top of this foundation, downstream perception tasks can mine the learned representations as a natural **data lever**.

Here, a data lever refers to the generalization obtained per unit of downstream labeled data: in-domain accuracy, zero-shot out-of-domain (OOD) transfer, and temporal stability. Once a backbone has internalized geometry, anatomy, lighting, and physical motion during generative pretraining, downstream fine-tuning no longer needs to learn visual structure from scratch. A small, clean supervised dataset is sufficient to align and read out what the pretrained representation already encodes.

Below, I trace how these five works move from stochastic diffusion sampling to general-purpose video perception backbones, examine why generative pretraining produces representations with strong data leverage, and summarize three recurring principles for adapting them.

---

## 1. Five Steps from Stochastic Samplers to General-Purpose Vision Backbones

Taken together, Marigold, Lotus, SDPose, DVD, and GenCeption follow a clear progression, with each paper addressing a limitation of the preceding stage.

| Stage | Work | Pretrained Backbone | Inference Regime | Downstream Data | Tasks | Core Advance |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | [Marigold](https://github.com/prs-eth/marigold) (CVPR 2024 Oral) | Stable Diffusion v2 (Image) | Multi-step stochastic denoising + ensembling | ~74K synthetic images (HyperSim + Virtual KITTI) | Monocular depth | Zero-shot real-world depth from small synthetic data |
| 2 | [Lotus](https://arxiv.org/abs/2409.18124) (ICLR 2025) | Stable Diffusion v2 (Image) | Single-step deterministic ($x_0$-prediction) | ~59K synthetic images (39K HyperSim + 20K Virtual KITTI) | Depth, surface normals | Removes multi-step variance; adds Detail Preserver |
| 3 | [SDPose](https://tsliang.top/files/SDPose.pdf) (WACV 2027, ECCV 2026 HuMoWM Workshop) | Stable Diffusion v2 (Image) | Single-step multi-level feature fusion | Standard MS COCO only (no stylized data) | 17-kpt body, 133-kpt whole-body pose | Extends priors to structured semantics; analyzes embedding geometry vs. MAE |
| 4 | [DVD](https://dvd-project.github.io) (TMLR 2026, ICML 2026 Workshop) | Wan2.1-T2V-1.3B (Video) | Single-step deterministic + LMR | ~367K video frames | Long-video depth | Adapts video diffusion for temporally coherent depth without flickering |
| 5 | [GenCeption](https://arxiv.org/abs/2607.09024) (ECCV 2026) | Text-to-Video Diffusion (Video) | Single-step feed-forward, text-steered | Unified multi-task supervision | Depth, normals, camera pose, referring seg., 3D keypoints | Unifies diverse vision tasks under one text-steered video backbone |

**Marigold: proving the data lever.** Marigold fine-tunes Stable Diffusion v2 using only 74K synthetic images from HyperSim and Virtual KITTI, with no real-world depth supervision, and still generalizes well to real-world depth benchmarks. However, it retains the full generative sampling pipeline: noise/velocity prediction, multi-step iterative denoising, and test-time ensembling. Inference is slow, leaving open whether the gain comes from iterative diffusion sampling or from the pretrained U-Net representations themselves.

**Lotus: separating pretraining from sampling.** Lotus analyzes Marigold's formulation and finds that $\epsilon$-prediction introduces stochastic variance that accumulates across denoising steps. While useful for diverse image synthesis, this variance hurts deterministic dense prediction. Lotus replaces multi-step $\epsilon$-prediction with single-step direct annotation prediction ($x_0$-prediction) and adds a Detail Preserver (a task-switching branch that reconstructs RGB latents). Using only 59K synthetic training samples, Lotus improves both accuracy and inference speed by orders of magnitude. The result shows that perception benefits from the pretrained diffusion weights, while iterative sampling can be discarded.

**SDPose: crossing into structured semantic perception.** Depth and surface normals are pixel-aligned geometric quantities closely tied to shading and image formation. [SDPose](https://tsliang.top/files/SDPose.pdf) tests whether the same generative prior transfers to structured semantic tasks, specifically 17-keypoint body pose and 133-keypoint whole-body pose. Instead of decoding heatmaps through the 8×-downsampled VAE or extracting coarse cross-attention maps, SDPose reads out selected upsampling blocks from the Stable Diffusion v2 U-Net, aggregates them with a lightweight PAFPN module, and predicts keypoint heatmaps in a single deterministic forward pass ($t = 1000$) paired with an auxiliary RGB latent reconstruction loss.

Trained exclusively on natural-image MS COCO (0.98B SD-v2 parameters), SDPose reaches in-domain COCO accuracy comparable to Sapiens-2B (2.16B parameters, pretrained with MAE on 300M human images), while surpassing Sapiens-2B zero-shot on HumanArt (+2.2 AP) and stylized COCO-OOD splits (+3.4 to +4.4 AP across Body and WholeBody). Removing the pretrained diffusion weights drops HumanArt accuracy by 17.4 AP, directly illustrating the contribution of the generative prior.

**DVD: extending the lever to video diffusion.** [DVD](https://dvd-project.github.io) applies the same deterministic adaptation principle to video diffusion, building on Wan2.1-T2V-1.3B. Removing iterative ODE sampling eliminates temporal flickering and stochastic drift; combining LoRA adaptation with Latent Manifold Rectification (LMR) and training-free global affine coherence yields stable long-video depth estimation. DVD achieves this using 367K training frames, orders of magnitude fewer than the tens of millions of frames typically used by discriminative video depth baselines.

**GenCeption: video generation as a general-purpose vision learner.** [GenCeption](https://arxiv.org/abs/2607.09024) (Google DeepMind, Oxford, MIT, UCL, and UofT) generalizes this direction from single-task adaptation to a unified multi-task vision learner. Drawing an analogy to next-token prediction in language modeling, the authors argue that large-scale text-to-video diffusion provides spatiotemporal priors, 3D geometry awareness, and vision-language alignment in a single pretraining stage. GenCeption converts a pretrained text-to-video diffusion backbone into a single-step feed-forward perception model steered by natural language instructions, covering depth estimation, surface normals, camera pose estimation, expression-referring segmentation, and 3D keypoint prediction within one shared set of weights.

---

## 2. Why Generative Pretraining Acts as a Strong Data Lever

Comparing diffusion against the other major visual pretraining paradigms clarifies where this data leverage comes from.

| Pretraining Paradigm | Examples | Objective | Strengths | Limitations as a Data Lever |
| :--- | :--- | :--- | :--- | :--- |
| Contrastive learning | CLIP, SigLIP | Global image-text alignment | Open-vocabulary semantics, zero-shot classification | Discards fine spatial layout and dense 3D geometry |
| Self-distillation | DINOv2 | View-invariant local-to-global consistency | Strong dense correspondence and geometric features | Trained mainly on curated natural photos; weaker invariance under strong artistic shifts; no native language conditioning |
| Masked autoencoding | MAE, Sapiens | Reconstruction of masked spatial patches | Scalable self-supervised pretraining; strong in-domain transfer | Single spatial corruption type encourages local texture and style shortcuts |
| Denoising diffusion / Flow matching | Stable Diffusion, Wan2.1 | Multi-scale denoising conditioned on text and time | Hierarchical 3D/4D structure, style-invariant semantics, native language interface | Large parameter counts; 8× VAE spatial compression; susceptible to forgetting under naive fine-tuning |

### Evidence from the Embedding Space

The difference between MAE and diffusion representations is visible directly in feature geometry. In [SDPose](https://tsliang.top/files/SDPose.pdf) (Sec. 5.2, Fig. 2), evaluating 1,200 person crops rendered across four domains (original photos, Monet oil paintings, Ukiyo-e prints, and color sketches) shows a clear split in Silhouette Scores. Pretrained Sapiens-1B features cluster strongly by artistic style (Style Silhouette `0.35`, Person-Instance Silhouette `-0.16`), indicating that surface texture dominates the embedding space. By contrast, pretrained SD-v2 U-Net features, even before any pose fine-tuning, keep Style Silhouette near zero while achieving positive Person-Instance Silhouette (up to `0.22`), grouping the same human across artistic domains. After pose fine-tuning, mid-level SDPose features widen this instance coherence gap further while remaining style-invariant.

### Three Structural Causes

Three properties of generative diffusion pretraining explain this representation geometry:

1. **Multi-scale noise curriculum.** MAE applies a single corruption type (spatial patch masking). Diffusion trains the same network across a continuous schedule of noise levels $t \in [0, T]$. Near $t = T$, local texture is destroyed, so reducing the denoising loss requires inferring global 3D layout, object identity, and body structure. At intermediate $t$, the network resolves part geometry and occlusion boundaries. Near $t = 0$, it refines high-frequency edges. This curriculum naturally separates structural invariance from surface appearance across network layers.
2. **Generative completeness.** Synthesizing coherent images and videos across photographs, paintings, illustrations, and physical motion forces the backbone to encode implicit 3D/4D world rules (surface shading, anatomical articulation, camera parallax, temporal continuity) in a way that transfers across rendering styles.
3. **Web-scale data and native text conditioning.** Text-to-image and text-to-video pretraining scales directly on web corpora without dense perception annotations. Because text conditioning is built into the pretraining objective, the resulting backbone already aligns dense spatial features with natural language, which GenCeption exploits directly for instruction-steered multi-task perception.

---

## 3. Three Convergent Principles for Adapting Generative Backbones

Strong pretrained representations alone do not guarantee strong downstream perception. Naive fine-tuning of a high-capacity diffusion backbone on a small labeled dataset can easily overfit to the training domain or degrade spatial precision. Across Lotus, SDPose, DVD, and GenCeption, three adaptation principles recur.

### 1. Decouple Pretraining from Inference via Single-Step Deterministic Adaptation

Standard latent diffusion models train a denoiser $f_\theta$ to predict Gaussian noise $\epsilon_t$, recovering the clean latent as

$$\hat{x}_0 = \frac{z_t - \sqrt{1 - \bar{\alpha}_t}\, f_\theta(z_t, t)}{\sqrt{\bar{\alpha}_t}}.$$

For deterministic perception targets $y = \mathcal{F}(x)$, multi-step $\epsilon$-prediction accumulates variance across steps. Lotus, SDPose, DVD, and GenCeption all collapse the reverse chain into a single deterministic forward pass:

$$\hat{y} = g_\theta(z_{\text{RGB}}, t_{\text{fixed}}, c_{\text{task}}).$$

Removing iterative sampling eliminates stochastic variance and test-time ensembling, reduces inference latency by an order of magnitude, and allows direct optimization with standard perception losses.

### 2. Extract Multi-Level Internal Features to Avoid the VAE Bottleneck

Latent diffusion models operate in an 8×-downsampled VAE latent space. Decoding smooth fields such as depth through the frozen VAE works well, but high-precision localization tasks such as 133-keypoint whole-body pose (hands and facial landmarks) suffer from latent spatial compression.

SDPose's block-wise study across the U-Net upsampling hierarchy (`F1` shallowest to `F4` deepest) illustrates a localization-vs-invariance trade-off: the shallowest block `F1` preserves the finest spatial detail for in-domain accuracy, mid-level blocks (`F2` and `F3`) are more stable under style shift, and the deepest block `F4` is too coarse for precise keypoint localization. Fusing `{F1, F2, F3}` with a lightweight PAFPN module bypasses the VAE decoder and combines fine localization with style-invariant semantics (+3.7 AP on COCO-OOD Monet WholeBody over a single-level baseline). Treating the pretrained diffusion network as a hierarchical feature pyramid is more effective than using it strictly as an image-to-image pixel generator.

### 3. Anchor Fine-Tuning to the Generative Manifold

Because downstream datasets are orders of magnitude smaller than the pretraining corpus, unconstrained fine-tuning can overwrite the pretrained prior and erode OOD generalization. Three independent works converge on the same remedy: anchoring the adapted weights back to the generative manifold.

- **Lotus** uses a Detail Preserver: a task-switcher conditioning embedding that jointly trains the U-Net to reconstruct RGB latents alongside dense geometry.
- **SDPose** applies an auxiliary RGB latent reconstruction branch via a task embedding $C \in \{C_{\text{RGB}}, C_{\text{Pose}}\}$:

$$\mathcal{L} = \underbrace{\| Z_{\text{RGB}} - f_\theta(Z_{\text{RGB}}, t, C_{\text{RGB}}) \|_2^2}_{\mathcal{L}_{\text{RGB}}} + \underbrace{\| H_{\text{Pose}} - \hat{H}_{\text{Pose}} \|_2^2}_{\mathcal{L}_{\text{Pose}}}.$$

  Removing $\mathcal{L}_{\text{RGB}}$ consistently degrades cross-domain generalization on both HumanArt and COCO-OOD.
- **DVD** pairs LoRA (limiting weight drift in Wan2.1) with Latent Manifold Rectification (LMR) to preserve high-frequency boundary geometry without breaking the pretrained video manifold.

---

## 4. Summary

The progression from Marigold and Lotus to SDPose, DVD, and GenCeption reframes the role of diffusion in computer vision. For perception, the value of diffusion lies less in iterative stochastic sampling and more in **scalable generative pretraining**. By compressing 3D/4D geometry, cross-domain semantics, and language alignment into reusable internal representations, image and video generative backbones give downstream tasks a natural data lever: turning small, clean labeled datasets into models with strong zero-shot generalization and temporal consistency. Moving from image diffusion to video diffusion extends this lever from static scene geometry to 4D spatiotemporal dynamics, pointing toward generative video foundations as a shared visual backbone for perception and embodied control.

*Prior first.*

---

## References

1. **Marigold:** Bingxin Ke, Anton Obukhov, Shengyu Huang, Nando Metzger, Rodrigo Caye Daudt, Konrad Schindler. *Repurposing Diffusion-Based Image Generators for Monocular Depth Estimation.* CVPR 2024 (Oral). [[arXiv:2312.02145](https://arxiv.org/abs/2312.02145)] [[GitHub](https://github.com/prs-eth/marigold)]
2. **Lotus:** Jing He, Haodong Li, Wei Yin, Yixun Liang, Leheng Li, Kaiqiang Zhou, Hongbo Zhang, Bingbing Liu, Yingcong Chen. *Lotus: Diffusion-based Visual Foundation Model for High-quality Dense Prediction.* ICLR 2025. [[arXiv:2409.18124](https://arxiv.org/abs/2409.18124)]
3. **SDPose:** Shuang Liang, Jing He, Lejun Liao, Chuanmeizhi Wang, Guo Zhang, Yingcong Chen, Yuan Yuan. *SDPose: Exploiting Diffusion Priors for Out-of-Domain and Robust Pose Estimation.* WACV 2027; ECCV 2026 HuMoWM Workshop. [[PDF](https://tsliang.top/files/SDPose.pdf)] [[GitHub](https://github.com/T-S-Liang/SDPose-OOD)]
4. **DVD:** EnVision Research (HKUST-GZ). *DVD: Deterministic Video Depth Estimation with Generative Priors.* TMLR 2026; ICML 2026 Workshop. [[arXiv:2603.12250](https://arxiv.org/abs/2603.12250)] [[Project Page](https://dvd-project.github.io)]
5. **GenCeption:** Letian Wang, Chuhan Zhang, Rishabh Kabra, Jasper Uijlings, Steven Waslander, Andrew Zisserman, Joao Carreira, Kaiming He, Misha Andriluka, Eduard Gabriel Bazavan, Andrei Zanfir, Cristian Sminchisescu. *Video Generation Models are General-Purpose Vision Learners.* ECCV 2026. [[arXiv:2607.09024](https://arxiv.org/abs/2607.09024)]
6. **Sapiens:** Rawal Khirodkar, Timur Bagautdinov, Julieta Martinez, Su Zhaoen, Austin James, Peter Selednik, Stuart Anderson, Shunsuke Saito. *Sapiens: Foundation for Human Vision Models.* ECCV 2024.
7. **DINOv2:** Maxime Oquab et al. *DINOv2: Learning Robust Visual Features without Supervision.* TMLR 2024.
