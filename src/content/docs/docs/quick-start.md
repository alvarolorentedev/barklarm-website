---
title: Quick Start
description: "Install Barklarm 4.1, add your first observer, and follow a failure from the desktop Radiator."
---

<div class="legacy-anchors" aria-hidden="true"><span id="getting-started"></span><span id="install"></span><span id="using-package-manager"></span><span id="manual"></span></div>

## Install or upgrade Barklarm

[Download Barklarm](https://github.com/alvarolorentedev/barklarm-app/releases/latest) and choose the installer for your operating system and processor.

| Platform | Available installers |
| --- | --- |
| **macOS** | **.dmg** for Apple silicon or Intel |
| **Windows** | x64 **.exe** installer or **.msi** |
| **Linux** | x86_64 or ARM64 **.deb**, **.rpm**, or AppImage |

To upgrade, install the latest release for the same platform. macOS packages are signed and notarized. Windows and Linux packages are unsigned. Before a major upgrade or moving to another computer, use **Settings → Backup → Export** to save your observer configuration. Keep that exported file private because it can contain connection details.

## Add your first observer

1. Open Barklarm. If it opens in the tray surface, select **Open Barklarm** to show the full app.
2. Choose **Observers** in the app sidebar, then select **New observer**.
3. Choose **GitHub Actions** and enter the owner, repository, workflow ID or filename, and an authorization token with read access to that repository’s Actions data when access is required. Give the observer an alias you will recognize.
4. Return to **Radiator** to see the observer’s operational status.

Other monitoring integrations are available too. See [Configuration](/docs/configuration) for the complete list and setup guides.

## Enable diagnostic evidence

Evidence collection is off by default. To enable it, open **Settings → Diagnostics** and turn on **Diagnostic evidence**. When a supported source fails, open its row in the **Radiator**. Barklarm can show source-specific evidence such as failed steps, log excerpts, stack frames or alert details. Check [your integration](/docs/configuration) for its evidence depth and permissions.

Review the evidence before sharing it. Barklarm redacts recognizable secret patterns, but this cannot guarantee every secret is removed. See [diagnostic evidence and handoff](/docs/diagnostics) for details.

## Add an optional diagnosis

For a local diagnosis, open **Settings → Intelligence**, choose **Built-in local AI**, review the model information, and select **Download model**. Barklarm downloads the model only after you choose to. The managed model is about 1.1 GB and needs at least 8 GB RAM; 16 GB is recommended. Available disk space and runtime support also matter.

You can also configure a compatible local or remote provider. A non-local destination requires explicit approval before Barklarm can send it a diagnosis request. Read [Intelligence setup and data handling](/docs/intelligence) first.

## Follow a failure

Open a failed row in the Radiator or tray to inspect the failure details. Observed facts, diagnostic evidence, AI interpretation and recommendations are presented separately. With AI enabled, Barklarm queues eligible evidence for analysis. Open the citations in the result to review the evidence behind the suggested next check.

If you want help from a coding agent, preview and copy the investigation prompt, then paste it into the agent you choose. The prompt can use evidence alone with AI disabled. Recheck the same observer to see whether the issue is resolved.

## Learn more

- [Radiator and tray](/docs/application/menu)
- [Observer management and settings](/docs/application/configuration-window)
- [Diagnostics, evidence and agent handoff](/docs/diagnostics)
- [Local AI and custom inference providers](/docs/intelligence)
- [Troubleshooting](/docs/troubleshooting)
