---
title: Diagnostics and Agent Handoff
description: "Enable optional GitHub Actions evidence, read cited Barklarm diagnoses, and copy an investigation prompt to your coding agent."
---

Barklarm keeps operational status, diagnostic evidence, model interpretation and recommendations as separate parts of a failure detail. Evidence collection is disabled by default and does not change the observer’s status.

## Turn on evidence collection

Open **Settings → Diagnostics** and enable **Diagnostic evidence**. The setting applies to supported failures and can be turned off again at any time.

GitHub Actions is currently the only integration that provides detailed evidence. For a failed workflow, Barklarm can retrieve the failed jobs and steps and bounded excerpts from available logs. Other integrations continue to provide traditional status monitoring.

Collection is limited and kept in memory while the app runs. Evidence may be incomplete when a run has no logs, a request is rate limited, a token lacks access, or the source is temporarily unavailable.

## Read a failure detail

Select a failed observer in the **Radiator** or tray. Review the sections separately:

1. **What happened** describes the observed failure and source details.
2. **Diagnostic evidence** shows available jobs, steps, log excerpts, redactions and collection limits.
3. **AI analysis**, when enabled and available, interprets evidence and cites the items it used.
4. **What to do next** lists suggested checks with supporting context.

The analysis is a model interpretation. A cause marked supported is still not a guarantee; compare it with the cited source evidence before acting. Barklarm may report that evidence is partial, insufficient or unavailable rather than guess.

![Barklarm failure detail with a cited AI analysis, a recommended next step and diagnostic evidence](/img/product/failure-detail.webp)

The screenshot uses synthetic sample data.

## Copy context to a coding agent

Choose **Copy agent prompt** to review the generated investigation context, then choose **Copy**. Barklarm prepares the prompt locally from the selected failure, available sanitized evidence and any validated analysis. Copying is an explicit action; Barklarm does not open an agent, transmit the prompt or execute its suggestions.

Paste the prompt into the coding agent you choose. Review the evidence and recommendations there, make changes yourself, and use your existing pipeline or monitor to validate the result.

## Review sensitive evidence

Diagnostic evidence may contain text from build logs. Barklarm bounds and sanitizes collected content and redacts recognizable credential patterns, but pattern-based redaction is not a guarantee that every secret has been removed. Review the exact evidence and prompt before sharing either with a coding agent or provider.

With built-in intelligence, Barklarm runs inference through its local model. With a custom non-loopback provider, the selected endpoint receives the evidence after you approve that destination. See [Intelligence and privacy](/docs/intelligence).
