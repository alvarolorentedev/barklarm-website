---
title: Graylog
description: "Monitor Graylog 4.x legacy alerts in Barklarm and configure HTTPS, stream access and optional diagnostic evidence."
---

Open **Observers → New observer** and select **Graylog**.

- **URL** is the Graylog base URL. Use HTTPS for non-loopback deployments. Plain HTTP is accepted only on explicit loopback hosts such as `localhost`, `127.0.0.1` or `::1`. Leave credentials, query strings and fragments out of the URL.
- **Stream ID** can be blank to monitor the global legacy alerts route. Detailed diagnostics require a valid 24-character hexadecimal Graylog stream ID.
- **Username** and **Password** accept Graylog Basic authentication. For an API token, enter the token as the username and the literal word `token` as the password.
- The identity needs `streams:read` on the selected stream to retrieve its legacy alerts. Bounded message search also needs `searches:absolute` and access to the searched stream.

With diagnostics enabled, the 4.x legacy adapter can show alert context, conditions and bounded log excerpts when available. Graylog 5.x and later event diagnostics are deferred. Synthetic and browser coverage is recorded for the legacy adapter. Live API validation remains open.

See [Diagnostics and agent handoff](/docs/diagnostics) to enable collection and use the evidence.
