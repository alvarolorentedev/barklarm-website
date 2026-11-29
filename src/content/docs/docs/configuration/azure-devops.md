---
title: Azure DevOps
description: "Connect an Azure DevOps pipeline to Barklarm for desktop status monitoring."
sidebar:
  order: 6
---

Open **Observers → New observer** and select **Azure DevOps**. This integration provides traditional status monitoring; detailed diagnostic evidence is not currently available.

Enter the values requested by Barklarm:

- **Organization URL:** the Azure DevOps organization or TFS server URL.
- **Project:** the project name.
- **Pipeline ID:** the pipeline’s numeric ID.
- **Authorization Token:** a token that can read the selected project and pipeline.
- **Alias:** optional name shown in the Radiator.

If Barklarm reports the source as unavailable, check the URL, project, pipeline ID and token access.
