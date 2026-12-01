---
title: New Relic
description: "Connect a New Relic account to Barklarm for desktop status monitoring."
sidebar:
  order: 5
---

Open **Observers → New observer** and select **New Relic**. This integration monitors alert violations through the legacy REST v2 endpoint. In 4.1 it provides operational status only.

Choose the account’s New Relic site and enter a New Relic user API key (`NRAK-`) for an identity with access to the account’s alert data. Add an optional alias to recognize the observer in the Radiator. See New Relic’s guide to [API keys](https://docs.newrelic.com/docs/apis/intro-apis/new-relic-api-keys/).

If the source is unavailable, check the site region and confirm the key is active and has access to the account.
