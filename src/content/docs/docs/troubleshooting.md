---
title: Troubleshooting
description: "Resolve common Barklarm installation, observer, diagnostic evidence, local AI, provider, and platform issues."
---

## Barklarm is running, but I cannot find its window

Barklarm starts in the desktop tray. On macOS and Windows, select the tray icon to open the compact Radiator, then choose **Open Barklarm** for the full app.

The tray overlay is not available on Linux. Use the native Barklarm tray menu and choose **Open Barklarm**. If the tray icon is hidden, check your desktop environment’s tray or status-area settings.

## An observer is unavailable

Check the source URL, account or project identifier, workflow or monitor ID, and token permissions in **Observers**. Confirm that the source is reachable and that its credentials have not expired. For CCTray, verify that the feed returns valid XML and that the project pattern matches at least one project.

## There is no diagnostic evidence

Diagnostic collection is disabled by default. Enable **Settings → Diagnostics → Diagnostic evidence**, then check a failed GitHub Actions workflow. GitHub Actions is currently the only integration with detailed evidence collection.

Evidence may be partial or unavailable if the workflow is still running, the source has no readable job logs, the token lacks access, or GitHub limits the request. A failed operational status remains visible even when diagnostics cannot collect evidence.

## There is no AI diagnosis

Check that diagnostic evidence is enabled, then check the selected intelligence mode:

- For built-in local AI, confirm the model is downloaded and Barklarm reports the runtime as available. The model needs at least 8 GB RAM and about 1.1 GB of disk space, in addition to the rest of the application.
- For a custom provider, check the base URL, model identifier and optional API key. Use **Test connection**; it does not include evidence.
- For a private-network or remote endpoint, approve the displayed destination. Non-loopback endpoints need HTTPS. Changing the destination can require a new approval.

A provider may reject a request, lack the required compatibility, or return an analysis Barklarm cannot validate. Barklarm can also report insufficient evidence rather than guess.

## The model download or runtime fails

Check the hardware and download status shown in **Settings → Intelligence**. Make sure there is enough free disk space and that your platform and processor have a managed runtime available. Retry an interrupted download from the same settings page. If the model cannot be verified after repeated retries, do not use the file.

The managed runtime currently supports macOS on Intel or Apple silicon, Windows x64, and Linux x86_64 or ARM64 when the required runtime artifact is available. Barklarm reports when managed inference is unavailable on the current computer.

## Platform notes

Current installers are published for macOS Intel and Apple silicon, Windows x64, and Linux x86_64 or ARM64. Linux desktop environments do not expose the tray click events Barklarm uses for the compact overlay, so Linux uses a native **Open Barklarm / Quit** menu.

The full app and traditional monitoring remain usable without the overlay or built-in AI. Custom inference-provider support depends on the endpoint’s compatibility with Barklarm’s OpenAI-compatible chat-completions interface.

## Get help

If an issue persists, include your Barklarm version, operating system and a description of what happened in the [Barklarm application issues](https://github.com/alvarolorentedev/barklarm-app/issues). Do not attach exported configuration, API keys, private build logs or unreviewed diagnostic prompts.
