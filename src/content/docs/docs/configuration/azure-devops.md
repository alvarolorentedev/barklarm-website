---
title: Azure DevOps
description: "Monitor Azure DevOps pipeline runs from your desktop and collect failed build timelines and bounded logs."
sidebar:
  order: 6
---

Open **Observers → New observer** and select **Azure DevOps**. Barklarm can collect build metadata, failed timeline records and bounded logs for the failed run when diagnostics are enabled.

Enter the values requested by Barklarm:

- **Organization URL:** the Azure DevOps Services organization URL, such as `https://dev.azure.com/your-org`. The adapter uses REST API 7.1. Existing on-premises monitoring setups may depend on the server’s API support. Diagnostic validation scope is Azure DevOps Services.
- **Project:** the project name.
- **Pipeline ID:** the pipeline’s numeric ID.
- **Authorization Token:** a personal access token with **Build (Read)** (`vso.build`). The token’s identity also needs access to the project.
- **Alias:** optional name shown in the Radiator.

If Barklarm reports the source as unavailable, check the URL, project, pipeline ID and token access. Barklarm has exercised the adapter with synthetic fixtures and browser journeys. Live API validation remains open.

See [Diagnostics and agent handoff](/docs/diagnostics) to enable collection and use the evidence.
