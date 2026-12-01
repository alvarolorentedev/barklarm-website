---
title: Grafana
description: "Monitor Grafana alert-rule execution errors from your desktop and configure runtime rule evidence in Barklarm."
---

Open **Observers → New observer** and select **Grafana**. Enter the instance base **URL** and a service account token in **Authorization Token**.

For Grafana-managed rules, the token needs `alert.rules:read` and `folders:read` on the relevant folders. For data-source-managed rules, grant `alert.rules.external:read` on the relevant data sources where applicable. Status covers the rules visible to that token.

Barklarm monitors alert-rule execution errors. The runtime route checks non-paused rules for `health=error`. Firing alert instances and no-data states are outside this monitoring scope. When the runtime route returns 404 or 405, Barklarm falls back to the legacy provisioning route for monitoring. That route needs permission to read provisioned alert rules, such as the more specific `alert.rules.provisioning:read` where supported by your Grafana version. Authorization failures and invalid runtime responses show as unavailable.

Optional diagnostics use runtime rule health and its error details. The provisioning fallback supplies status only. The integration is alpha, and the diagnostic marker stays off pending live qualification.

See [Diagnostics and agent handoff](/docs/diagnostics) to enable collection and use the evidence.
