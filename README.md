<h2 align="center">SpecGS: Frequency–Spatial Support Coupled Gaussian Splatting for Memory-Efficient Large-Scale Scene Reconstruction</h2>

<p align="center">
  <a href="https://cypressli01.github.io/SpecGS/"><img alt="Project Page" src="https://img.shields.io/badge/SpecGS-Project%20Page-2563EB?logo=googlechrome&amp;logoColor=white"></a>
  <a href="https://cypressli01.github.io/SpecGS/#comparison"><img alt="Interactive Comparison" src="https://img.shields.io/badge/Interactive-Comparison-16836B"></a>
  <a href="#news"><img alt="Code Coming Soon" src="https://img.shields.io/badge/Code-Coming%20Soon-E89122?logo=github&amp;logoColor=white"></a>
</p>

<p align="center">
  Changbai Li, Shuo Yang, Huobin Tan, Linlin Yang, Kaiyao Zhu,<br>
  Tongfei Chen, Shuwei Shao, Sheng Xu, Baochang Zhang
</p>

<p align="center">Beihang University · Communication University of China · Shandong University</p>

## News

- **Code coming soon!** We are preparing the official SpecGS implementation for public release in this repository.
- The [project page](https://cypressli01.github.io/SpecGS/) is live. Explore the [interactive comparisons with 3DGS](https://cypressli01.github.io/SpecGS/#comparison) and [experimental results](https://cypressli01.github.io/SpecGS/#results).

## Overview

**SpecGS** reconstructs large urban scenes on a single GPU by allocating more Gaussians to fine details such as window frames and roof edges, while keeping smooth regions compact.

<p align="center">
  <a href="https://cypressli01.github.io/SpecGS/#pipeline"><img src="docs/assets/pipeline.webp" width="90%" alt="SpecGS pipeline showing coarse-to-fine training, frequency-guided support regulation, and densification"></a>
</p>

Training starts at low resolution. The Adaptive Convergence Trigger (ACT) increases the resolution as optimization slows. At full resolution, SpecGS aggregates local image detail into a frequency score for each Gaussian. Higher scores discourage Gaussian expansion across sharp boundaries and give those regions priority during densification.
