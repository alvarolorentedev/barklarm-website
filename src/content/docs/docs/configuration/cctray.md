---
title: CCTray
description: "Connect a CI server that publishes a CCTray XML feed to Barklarm for status monitoring."
sidebar:
  order: 1
---

Barklarm can monitor CI servers that publish a [CCTray V1-compatible XML feed](https://cctray.org/v1/). CCTray provides traditional build status; detailed diagnostic evidence is not currently available.

Open **Observers → New observer** and select **CCTray**:

- **URL:** the address of the XML feed.
- **Project:** optional exact name or pattern. Leave it empty to include every project in the feed. Use an asterisk to match any run of characters, such as <code>application / Test*</code>.
- **Alias:** an optional name shown in the Radiator.

When multiple projects match, Barklarm shows the worst operational status among them. If the observer is unavailable, confirm the feed is reachable and returns valid CCTray XML, then check that the project pattern matches at least one entry.

See the notes for [Jenkins](/docs/configuration/cctray/jenkins), [TeamCity](/docs/configuration/cctray/team-city), [Buildkite](/docs/configuration/cctray/buildkite), and other [CCTray-compatible services](/docs/configuration/cctray).
