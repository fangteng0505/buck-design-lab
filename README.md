# Buck Design Lab · Buck 降压计算器

**[在线使用 / Open in browser](https://fangteng0505.github.io/buck-design-lab/)** · 无需安装，计算在本机浏览器完成。

[![Tests](https://github.com/fangteng0505/buck-design-lab/actions/workflows/check.yml/badge.svg)](https://github.com/fangteng0505/buck-design-lab/actions/workflows/check.yml) · [下载离线版 / Download HTML](https://github.com/fangteng0505/buck-design-lab/releases/latest/download/buck-design-lab.html) · [MIT](LICENSE)

Explore an ideal fixed-frequency step-down converter. Check the conduction boundary, inspect triangular inductor current and split the estimated output ripple into capacitance and ESR terms.

## 快速开始

估算稳态纹波，检查轻载边界与电容需求。 点击上方在线入口，或下载 HTML 文件，用现代浏览器直接打开。也可以下载本仓库并双击 `index.html`。无需安装依赖或启动服务器。数据与计算都留在浏览器中。

默认 12 V → 5 V，2 A，500 kHz，10 µH，47 µF，ESR 10 mΩ。占空比约 41.67%，电流峰峰值约 0.5833 A，电压纹波估计约 8.94 mV。改为 0.1 A 观察断续导通提示。将 ESR 设为 50 mΩ 可检查 20 mV 预算为何不足。

CSV 按参数、值、单位三列保存。BCM 表示临界状态，DCM 仅导出输入和边界。模型假设无反向电感电流，不适用于强制连续模式的轻载计算。

延伸阅读 [Texas Instruments 降压变换器功率级计算](https://www.ti.com/lit/an/slva477c/slva477c.pdf)。

## 计算说明

连续导通模式下，占空比 D = Vo/Vin。电感峰峰值 ΔI = (Vin−Vo)D/(Lf)，临界负载电流为 ΔI/2。电感 RMS 电流为 √(Io²+ΔI²/12)。
电容充放电与 ESR 引起的纹波按幅值相加，ΔV ≈ ΔI/(8fC) + ΔI·ESR。两项峰值时刻可能不同，结果仅为一阶估计。电容需求按给定纹波预算反算。
不含开关损耗、磁饱和、寄生尖峰、环路稳定性和瞬态响应。断续导通时仅显示模式边界。实物设计需另行核对器件资料与测量结果。

## Development

Use the [live app](https://fangteng0505.github.io/buck-design-lab/) or open `index.html` in a modern browser. The interface is in Simplified Chinese. There are no build steps, CDNs or runtime dependencies. Use Node.js 22+ for tests.

```sh
node --test test.mjs
```

Tests exercise the same inline JavaScript as the standalone file. For a reproducible issue, include browser version, input parameters and expected vs. observed results. Use synthetic data in public reports.
