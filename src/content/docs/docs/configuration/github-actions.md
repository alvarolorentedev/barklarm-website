---
title: "GitHub Actions"
description: "Monitor a GitHub Actions workflow in Barklarm and get desktop notifications when its status changes."
sidebar:
  order: 1
---

In Barklarm, open **Observers → New observer** and select **GitHub Actions**. This is currently the only integration with detailed diagnostic evidence.

The GitHub configuration requires:

* **Owner (Mandatory)**: GitHub handle of the user or organization the project belongs to.
* **Repo (Mandatory)**: name of the repository that the pipeline belongs to.
* **Workflow ID**: GitHub workflow ID or workflow filename.
* **Authorization Token**: enter a token with read access to the repository’s Actions data when required. Use the narrowest permission that works.
* **Alias**: a friendly name shown in the Radiator.

For public repositories, basic status monitoring may work without a token. Private repositories and diagnostic evidence need sufficient read access. If evidence collection is enabled in **Settings → Diagnostics**, Barklarm can retrieve failed jobs, steps and bounded log excerpts after a failure.

Evidence collection is opt-in and remains separate from the operational status check. Review evidence before sharing it; pattern-based redaction cannot guarantee every secret is removed.
