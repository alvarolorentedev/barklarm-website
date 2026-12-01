---
title: Diagnostics and Agent Handoff
description: "Collect failure evidence across supported CI, application and infrastructure sources, inspect cited AI analysis and copy context to a coding agent."
---

Barklarm keeps operational status, diagnostic evidence, model interpretation and recommendations as separate parts of a failure detail. Evidence collection is disabled by default and does not change the observer’s status.

## Turn on evidence collection

Open **Settings → Diagnostics** and enable **Diagnostic evidence**. Barklarm starts collecting for eligible failures it sees during monitoring. You can turn collection off again at any time.

Detailed evidence is available for GitHub Actions, Azure DevOps, Bitbucket Pipelines, Sentry and Graylog 4.x legacy alerts with a valid stream ID. CCTray supplies build identity for handoff. Datadog, Grafana and Opsgenie adapters are implemented and pending live qualification, with limited evidence for Opsgenie. New Relic provides monitoring. See [integration depth and setup](/docs/configuration).

Collection is bounded and held in memory. Evidence can be partial or unavailable when logs or events are missing, the source rate-limits a request, permissions are insufficient or the required API is unavailable. The operational status remains visible.

## Read a failure detail

Select a failed observer in the **Radiator** or tray. Review the sections separately:

1. **What happened** describes the observed failure and source details.
2. **Diagnostic evidence** shows available jobs, logs, exceptions or alert details alongside redactions and collection limits.
3. **AI analysis**, when enabled and available, interprets evidence and cites the items it used.
4. **What to do next** lists suggested checks with supporting context.

A cause marked supported is a model interpretation to compare with the cited evidence. Barklarm reports when the available evidence is insufficient.

### Refresh an evolving failure

Completed executions stay tied to their specific run or attempt. An open issue, alert or rule error can gain new evidence while its occurrence remains the same. Barklarm can refresh that evidence while polling. Use **Collect again** to request a refresh yourself when the action is available. If intelligence is enabled, Barklarm queues analysis for eligible updated evidence. Resolution and expiry clear the associated evidence and analysis.

![Barklarm failure detail with a cited AI analysis, a recommended next step and diagnostic evidence](/img/product/failure-detail.webp)

The screenshot uses synthetic sample data.

## Copy context to a coding agent

Choose **Preview prompt** on the Radiator or **Copy agent prompt** in the tray to review the investigation context. Choose **Copy prompt** when ready. Barklarm prepares the prompt locally from the selected failure, available sanitized evidence and any validated analysis. If AI is disabled or unavailable, the prompt uses evidence alone. The preview separates instructions from source text, and copying writes it to your clipboard.

Paste the prompt into the coding agent you choose. Review the evidence and recommendations there, make changes yourself, and use your existing pipeline or monitor to validate the result.

## Review sensitive evidence

Diagnostic evidence may contain text from build logs, exception messages or other source data. Barklarm bounds and sanitizes collected content and redacts recognizable credential patterns, but pattern-based redaction is not a guarantee that every secret has been removed. Review the exact evidence and prompt before sharing either with a coding agent or provider.

With built-in intelligence, Barklarm runs inference through its local model. With a custom non-loopback provider, the selected endpoint receives the evidence after you approve that destination. See [Intelligence and privacy](/docs/intelligence).
