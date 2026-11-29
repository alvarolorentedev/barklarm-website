---
title: Radiator, Observers, and Settings
description: "Use the Barklarm Radiator to review status, manage observers, and configure diagnostics and intelligence."
---

Barklarm 4 opens on the **Radiator** page. It summarizes the status of all configured observers and keeps the four operational states distinct.

![Barklarm 4 Radiator showing healthy, failed, checking and unavailable sample observers](/img/product/radiator-overview.webp)

The screenshot uses synthetic sample data. Select a failed row to view what happened, available evidence and any diagnosis. A missing diagnosis never hides the underlying failure.

## Manage observers

Choose **Observers** in the app sidebar to search, add or edit sources. Select **New observer** to see the available integrations, then enter the service details and an alias for the row in the Radiator.

See the [integration setup guides](/docs/configuration) or read [how the Radiator and tray work](/docs/application/menu).

## Configure evidence and intelligence

Open **Settings** in the sidebar:

- **Diagnostics:** evidence collection is disabled by default. Enable **Diagnostic evidence** only if you want Barklarm to retrieve supported failure details.
- **Intelligence:** choose no inference, the built-in local model, or a custom OpenAI-compatible provider. AI also needs diagnostic evidence to be enabled.
- **Backup:** import or export observer configuration. Imported files do not turn intelligence on automatically.
- **Startup:** decide whether Barklarm starts when you log in.

See [Diagnostics and agent handoff](/docs/diagnostics) and [Intelligence setup](/docs/intelligence) for the details.
