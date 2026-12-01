---
title: Configuration
description: "Connect CI, monitoring and alert sources to Barklarm, and see which integrations provide detailed diagnostic evidence."
---

Open the full app, choose **Observers**, and select **New observer**. Choose an integration, fill in the fields shown for that service, and add an alias that makes the observer easy to recognize in the Radiator.

Each listed source provides desktop status monitoring. Diagnostic depth depends on permissions, supported versions and the evidence available for that failure. Collection and AI are separate opt-ins.

## Integrations with setup guides

<span id="other-integrations"></span>

| Integration | Diagnostic evidence in 4.1 |
| --- | --- |
| [GitHub Actions](/docs/configuration/github-actions) | Detailed execution diagnostics |
| [Azure DevOps](/docs/configuration/azure-devops) | Detailed build timeline and log evidence |
| [Bitbucket Pipelines](/docs/configuration/bitbucket-pipelines) | Detailed pipeline diagnostics |
| [CCTray](/docs/configuration/cctray) | Identity-only evidence and handoff |
| [Sentry](/docs/configuration/sentry) | Detailed application exception diagnostics |
| [Graylog](/docs/configuration/graylog) | Detailed Graylog 4.x legacy alerts with a valid stream ID |
| [Datadog](/docs/configuration/datadog-monitors) | Operational diagnostics implemented, pending live qualification |
| [Grafana (alpha)](/docs/configuration/grafana) | Runtime rule diagnostics implemented, pending live qualification |
| [Opsgenie](/docs/configuration/opsgenie) | Limited alert evidence implemented, pending live qualification |
| [New Relic](/docs/configuration/new-relic) | Monitoring only |

See the [published diagnostic support matrix](https://github.com/alvarolorentedev/barklarm-app/blob/v4.1.0/docs/specs/diagnostic-adapters/support-matrix.md) for the recorded evidence and per-provider validation status.

CCTray supports services that publish a compatible CCTray XML feed. Existing server-specific notes remain available under [CCTray](/docs/configuration/cctray), including [Jenkins](/docs/configuration/cctray/jenkins), [TeamCity](/docs/configuration/cctray/team-city), and [Buildkite](/docs/configuration/cctray/buildkite).

## About observer credentials

Barklarm stores observer configuration locally. Enter only the access needed for the specific source. Treat exported configuration as sensitive, and review the service’s permissions when you create or rotate a token.

Diagnostic evidence is separately opt-in. See [Diagnostics and agent handoff](/docs/diagnostics) for its collection limits and [Intelligence setup](/docs/intelligence) for inference destinations.
