---
title: Datadog Monitors
description: "Set up desktop Datadog monitoring and learn which monitor, group and event evidence Barklarm 4.1 can collect."
sidebar:
  order: 3
---

Open **Observers → New observer** and select **Datadog Monitor**. Barklarm 4.1 implements operational diagnostics for monitor conditions, alerting groups and related events. The adapter has synthetic and browser coverage. Its detailed capability marker stays off pending live qualification.

Enter:

- **Site:** choose the Datadog site that hosts the account.
- **Monitor ID:** the ID shown in the monitor details.
- **API Key** and **Application Key:** provide both keys. The application key needs `monitors_read` for the monitor and its groups and `events_read` for related events. See Datadog’s guide to [API and application keys](https://docs.datadoghq.com/account_management/api-app-keys/).
- **Alias:** an optional name shown in the Radiator.

If the source is unavailable, confirm the selected site, monitor ID and key permissions. Diagnostic collection uses monitor and event data. Datadog log search is outside this adapter’s scope.

See [Diagnostics and agent handoff](/docs/diagnostics) to enable collection and use the evidence.
