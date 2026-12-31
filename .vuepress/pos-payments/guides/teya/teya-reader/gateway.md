---
title: Gateway settings
keywords: ["Client ID", "Client Secret", "OAuth Scopes", "callback", "redirect URL", "Partner Portal", "Default Gateway"]
---

# Gateway settings

The Teya application identifies your integration. After saving the application settings, you will sign in separately to choose the merchant’s store and machine.

## Register the redirect URL

Follow [Get credentials](./credentials.md) to request partner access, select the correct portal and [register your WordPress redirect URL](./credentials.md#register-the-wordpress-redirect-url). Have the application administrator enter the matching Client ID and Client Secret below.

## Set up the Teya gateway

Go to **WooCommerce → Settings → Payments → Teya POSLink Gateway**. You can also use **Settings** under Teya in **Plugins → Installed Plugins**.

![Teya POSLink Gateway with Enable and Default Gateway unchecked and the default cashier title and description](/images/teya-reader/gateway.webp)

1. Select **Enable Teya POSLink Gateway**.
2. Select **Default Gateway** only if you want the POS to start with Teya selected.
3. Keep **Title** as **Teya POSLink** or enter the name your cashiers will recognize. Use **Description** for a short payment instruction.
4. Enter the application’s **Teya Client ID** and **Teya Client Secret**. Leave **OAuth Scopes (optional)** blank unless Teya assigned specific scopes. Separate multiple scopes with spaces.
5. Select **Save changes**. Return to **Teya Connection** at the bottom of the form.

![Application fields, optional OAuth scopes, Teya Connection status and Save changes in WooCommerce](/images/teya-reader/settings.webp)

**Not connected** is expected before merchant sign-in. Select **Manage Teya Stores/Card Machines** to [connect the account](./readers.md).

## Can I switch to test mode?

Version 1.0.0 has no test mode switch in the gateway. Ask your Teya integration contact for an approved test environment before practicing with a card. You can [try a split payment example](./checkout.md#split-the-sale-between-cash-and-card) here without sending a request.
