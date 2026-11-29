---
title: Radiator and Tray
description: "Read Barklarm status from the full Radiator or the compact desktop tray surface."
---

## Summary Icon

The tray icon summarizes operational status for your observers. Green, red, yellow and gray states indicate healthy, failed, checking and unavailable sources. AI analysis never changes the operational status or tray icon.

## Menu

On macOS and Windows, clicking the Barklarm tray icon opens a compact Radiator. Select a failed observer to see its failure details, evidence and available next steps. The tray header also provides Settings and close controls; **Open Barklarm** opens the full app window.

![Barklarm compact tray Radiator showing the status of sample observers](/img/product/tray-overview.webp)

The screenshot uses synthetic sample data.

On Linux, the tray overlay is unavailable. Barklarm uses a small native menu with **Open Barklarm** and **Quit** instead.

The full app opens on the **Radiator** page. It shows counts for healthy, failed, checking and unavailable observers and a row for each observer. Select a failed row to open its detail page. Choose **Observers** to manage sources or **Settings** to configure evidence, inference and app behavior.

## Legend

- **Healthy:** the latest check succeeded.
- **Failed:** the latest check reported a failure. Muting a notification does not change this status.
- **Checking:** Barklarm is waiting for the observer’s current status.
- **Unavailable:** Barklarm could not retrieve a usable status.

These are operational states from the connected source. A diagnosis can be absent, limited or uncertain while the failure remains visible.
