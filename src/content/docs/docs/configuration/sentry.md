---
title: Sentry
description: "Monitor a Sentry project on your desktop and collect exception messages and stack frames for unresolved issues."
sidebar:
  order: 4
---

Open **Observers → New observer** and select **Sentry**. With diagnostics enabled, Barklarm can gather unresolved issue context, exception details and bounded stack frames from a matching event.

Enter the Sentry organization, project and an internal integration or personal token with **`event:read`** access to that project’s events. Add an optional alias to identify the observer in the Radiator.

If Barklarm reports the source as unavailable, check the organization and project names and confirm the token still has access. Event retention or missing exception data can limit the evidence. Synthetic and browser coverage is recorded. Live API validation remains open.

See [Diagnostics and agent handoff](/docs/diagnostics) to enable collection and use the evidence.
