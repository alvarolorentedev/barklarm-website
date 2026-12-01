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

Enable **Settings → Diagnostics → Diagnostic evidence**, then open a failed observer. Check the [integration matrix](/docs/configuration) for evidence depth, required permissions and supported versions. CCTray supplies identity for handoff. New Relic provides monitoring.

Evidence may be partial or unavailable if a source has no retained logs or events, the token lacks access or a request is rate limited. For Graylog, verify HTTPS for non-loopback hosts and a valid 24-character hexadecimal stream ID for legacy diagnostics. For Grafana, check runtime rules access. The provisioning fallback supplies monitoring only. Datadog, Grafana and Opsgenie diagnostics are pending live qualification. The failed operational status remains visible when collection is unavailable.

## There is no AI diagnosis

Check that diagnostic evidence is enabled, then check the selected intelligence mode:

- For built-in local AI, confirm the model is downloaded and Barklarm reports the runtime as available. The model needs at least 8 GB RAM and about 1.1 GB of disk space, in addition to the rest of the application.
- For a custom provider, check the base URL, model identifier and optional API key. Use **Test connection**; it does not include evidence.
- For a private-network or remote endpoint, approve the displayed destination. Non-loopback endpoints need HTTPS. Changing the destination can require a new approval.

A provider can reject a request or return an analysis Barklarm cannot validate. Barklarm may also report insufficient evidence. Use **Collect again** when available if the failure has gained new evidence. If you have usable evidence, you can still [copy an evidence-only prompt](/docs/diagnostics#copy-context-to-a-coding-agent).

## The model download or runtime fails

Check the hardware and download status shown in **Settings → Intelligence**. Make sure there is enough free disk space and that your platform and processor have a managed runtime available. Retry an interrupted download from the same settings page. If the model cannot be verified after repeated retries, do not use the file.

The managed runtime currently supports macOS on Intel or Apple silicon, Windows x64, and Linux x86_64 or ARM64 when the required runtime artifact is available. Barklarm reports when managed inference is unavailable on the current computer. Native managed-inference qualification is recorded on macOS arm64.

## Platform notes

Current installers are published for macOS Intel and Apple silicon, Windows x64, and Linux x86_64 or ARM64. Linux desktop environments do not expose the tray click events Barklarm uses for the compact overlay, so Linux uses a native **Open Barklarm / Quit** menu.

The full app and traditional monitoring remain usable without the overlay or built-in AI. Custom inference-provider support depends on the endpoint’s compatibility with Barklarm’s OpenAI-compatible chat-completions interface.

## Get help

If an issue persists, include your Barklarm version, operating system and a description of what happened in the [Barklarm application issues](https://github.com/alvarolorentedev/barklarm-app/issues). Do not attach exported configuration, API keys, private build logs or unreviewed diagnostic prompts.
