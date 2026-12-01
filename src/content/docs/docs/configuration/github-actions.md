---
title: "GitHub Actions"
description: "Set up Barklarm as a GitHub Actions desktop monitor and collect failed-run jobs, steps and log excerpts."
sidebar:
  order: 1
---

In Barklarm, open **Observers → New observer** and select **GitHub Actions**.

The GitHub configuration requires:

* **Owner (Mandatory)**: GitHub handle of the user or organization the project belongs to.
* **Repo (Mandatory)**: name of the repository that the pipeline belongs to.
* **Workflow ID**: GitHub workflow ID or workflow filename.
* **Authorization Token**: for a fine-grained personal access token, select the target repository and grant repository permission **Actions: Read-only**. The token must be allowed to access the repository.
* **Alias**: a friendly name shown in the Radiator.

For public repositories, basic status monitoring may work without a token. Use a token when the repository or diagnostic endpoints require authentication. See [GitHub’s Actions workflow-job permissions](https://docs.github.com/en/rest/actions/workflow-jobs). If evidence collection is enabled in **Settings → Diagnostics**, Barklarm can retrieve failed jobs, steps and bounded log excerpts for the failed run attempt. A cancelled or skipped run can have too little evidence for analysis.

Evidence collection is opt-in and remains separate from the operational status check. Review evidence before sharing it; pattern-based redaction cannot guarantee every secret is removed.

See [Diagnostics and agent handoff](/docs/diagnostics) to enable collection and use the evidence.
