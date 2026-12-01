---
title: Bitbucket Pipelines
description: "Monitor a Bitbucket Cloud pipeline from your desktop and collect failed steps and log excerpts with a read-only OAuth token."
---

Open **Observers → New observer** and select **Bitbucket Pipelines**. Enter the **Workspace**, **Repository** slug and **Branch** you want to monitor. Add a recognizable alias.

In **Authorization Token**, use a Bitbucket Cloud OAuth 2.0 access token with the read-only `pipeline` scope and access to the target repository. Barklarm uses Bearer authentication. Atlassian API tokens that require an email and HTTP Basic authentication do not fit this field.

With diagnostic evidence enabled, Barklarm can collect run metadata, failed steps and bounded log excerpts for the failed pipeline. Failed and error outcomes are monitored as failures. Stopped runs are reported as unavailable. Synthetic fixtures and browser coverage are recorded. Live API validation remains open.

See [Diagnostics and agent handoff](/docs/diagnostics) to enable collection and use the evidence.
