---
title: Opsgenie
description: "Monitor an Opsgenie alert in Barklarm using its alert ID and a read-only API key, with limited optional evidence."
---

Open **Observers → New observer** and select **Opsgenie**.

- **Host** is `opsgenie.com` for US accounts or `eu.opsgenie.com` for EU accounts. Barklarm adds the `api.` prefix.
- **Identifier** is the alert ID (UUID).
- **API Key** is a key with **Read** access. For account-wide monitoring, create a global read-only key with **Configuration Access** cleared. A team key can access only that team’s alerts.

The observer maps documented `open` and `closed` statuses. An acknowledged alert can remain open. An unfamiliar status shows as unavailable. Opt-in diagnostics can provide limited alert details such as priority, occurrence count and timing. Thresholds and observed metric values are outside this adapter’s scope. The diagnostic marker stays off pending live qualification.

Atlassian lists April 5, 2027 as the [end of Opsgenie support](https://docs.opsgenie.com/docs/api-overview). See [Diagnostics and agent handoff](/docs/diagnostics) to use the available evidence.
