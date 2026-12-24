# SpecGS: Frequency–Spatial Support Coupled Gaussian Splatting for Memory-Efficient Large-Scale Scene Reconstruction

[![Project Page](https://img.shields.io/badge/SpecGS-Project%20Page-2563EB?logo=googlechrome&logoColor=white)](https://cypressli01.github.io/SpecGS/)
[![Interactive Comparison](https://img.shields.io/badge/Interactive-Comparison-16836B)](https://cypressli01.github.io/SpecGS/#comparison)
[![Code Coming Soon](https://img.shields.io/badge/Code-Coming%20Soon-E89122?logo=github&logoColor=white)](#news)

Changbai Li<sup>*</sup>, Shuo Yang<sup>*</sup>, Huobin Tan<sup>†</sup>, Linlin Yang, Kaiyao Zhu, Tongfei Chen, Shuwei Shao, Sheng Xu, Baochang Zhang

Beihang University · Communication University of China · Shandong University<br>
<sup>*</sup> Equal contribution · <sup>†</sup> Corresponding author [Huobin Tan](mailto:thbin@buaa.edu.cn)

## News

- **Code coming soon!** We are preparing the official SpecGS implementation for public release in this repository.
- The [project page](https://cypressli01.github.io/SpecGS/) is live. Explore the [interactive comparisons with 3DGS](https://cypressli01.github.io/SpecGS/#comparison) and [experimental results](https://cypressli01.github.io/SpecGS/#results).

## Overview

**SpecGS** reconstructs large urban scenes on a single GPU by allocating more Gaussians to fine details such as window frames and roof edges, while keeping smooth regions compact.

[![SpecGS pipeline showing coarse-to-fine training, frequency-guided support regulation, and densification](docs/assets/pipeline.webp)](https://cypressli01.github.io/SpecGS/#pipeline)

Training starts at low resolution. The Adaptive Convergence Trigger (ACT) increases the resolution as optimization slows. At full resolution, SpecGS aggregates local image detail into a frequency score for each Gaussian. Higher scores discourage Gaussian expansion across sharp boundaries and give those regions priority during densification.
