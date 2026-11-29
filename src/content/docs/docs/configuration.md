---
title: Configuration
description: "Connect CI, monitoring and alert sources to Barklarm, and see which integrations provide detailed diagnostic evidence."
---

Open the full app, choose **Observers**, and select **New observer**. Choose an integration, fill in the fields shown for that service, and add an alias that makes the observer easy to recognize in the Radiator.

All integrations listed here provide traditional operational status monitoring. **GitHub Actions is currently the only integration with detailed diagnostic evidence collection.** AI analysis is optional and requires evidence collection to be enabled separately.

## Integrations with setup guides

| Integration | Barklarm setup guide | Detailed diagnostics |
| --- | --- | --- |
| [GitHub Actions](/docs/configuration/github-actions) | Owner, repository, workflow and token | Yes, opt in |
| [Azure DevOps](/docs/configuration/azure-devops) | Organization, project, pipeline and token | Status only |
| [CCTray](/docs/configuration/cctray) | A compatible CCTray feed URL | Status only |
| [Datadog](/docs/configuration/datadog-monitors) | Site, monitor and API credentials | Status only |
| [Sentry](/docs/configuration/sentry) | Organization, project and token | Status only |
| [New Relic](/docs/configuration/new-relic) | Site and API key | Status only |

## Other integrations

These sources are also available in **Observers → New observer**. They currently provide traditional status monitoring; detailed evidence collection is not available for them.

<span id="other-integrations"></span>

| Integration | Fields shown in Barklarm | Diagnostics |
| --- | --- | --- |
| Bitbucket Pipelines | Workspace, repository, branch and authorization token | Status only |
| Grafana (Alpha) | URL and authorization token | Status only |
| Graylog | URL, stream ID, username and password | Status only |
| Opsgenie | Host, identifier and API key | Status only |

CCTray supports services that publish a compatible CCTray XML feed. Existing server-specific notes remain available under [CCTray](/docs/configuration/cctray), including [Jenkins](/docs/configuration/cctray/jenkins), [TeamCity](/docs/configuration/cctray/team-city), and [Buildkite](/docs/configuration/cctray/buildkite).

## About observer credentials

Barklarm stores observer configuration locally. Enter only the access needed for the specific source. Treat exported configuration as sensitive, and review the service’s permissions when you create or rotate a token.

Diagnostic evidence is separately opt-in. See [Diagnostics and agent handoff](/docs/diagnostics) for its collection limits and [Intelligence setup](/docs/intelligence) for inference destinations.
