---
title: CCTray
description: "Monitor a CCTray XML feed from Barklarm’s desktop Radiator and copy build identity into a coding-agent investigation prompt."
sidebar:
  order: 1
---

Barklarm can monitor CI servers that publish a [CCTray V1-compatible XML feed](https://cctray.org/v1/). With diagnostics enabled, a failed build can supply its identity and status for an evidence-only handoff. The feed carries no job logs or detailed error evidence for AI diagnosis. Validation used synthetic CCTray protocol fixtures.

Open **Observers → New observer** and select **CCTray**:

- **URL:** the address of a CCTray XML feed Barklarm can read directly. The observer has no credential or custom-header fields. For diagnostics, use a feed reachable without an Authorization header, cookies or a login redirect. Diagnostics reject URLs containing a username or password.
- **Project:** optional exact name or pattern. Leave it empty to include every project in the feed. Use an asterisk to match any run of characters, such as <code>application / Test*</code>.
- **Alias:** an optional name shown in the Radiator.

When multiple projects match, Barklarm shows the worst operational status among them. If the observer is unavailable, confirm the feed is reachable and returns valid CCTray XML, then check that the project pattern matches at least one entry. Monitoring accepts up to 2 MB and 5,000 projects. Diagnostic matching is capped at 500 projects, so a failure beyond the evidence cap can still appear in monitoring.

See the notes for [Jenkins](/docs/configuration/cctray/jenkins), [TeamCity](/docs/configuration/cctray/team-city), [Buildkite](/docs/configuration/cctray/buildkite), and other CCTray-compatible services in the sidebar. Those legacy guides describe monitoring setups. Feeds that include tokens in their URLs need the same care as any other credential.

See [Diagnostics and agent handoff](/docs/diagnostics) to enable collection and use the evidence.
