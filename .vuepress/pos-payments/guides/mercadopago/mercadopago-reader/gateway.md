---
title: Gateway and test mode
keywords: ["Seller ID", "Access token", "Webhook secret", "Sandbox", "Live", "credentials", "disconnect"]
---

# Gateway and test mode

## Get the test account details

Follow [Get credentials](./credentials.md) to find your test seller ID, copy the access token and generate the webhook secret. You will need the HTTPS notification URL shown on this gateway page.

## Connect the Sandbox account

1. Open **WooCommerce → Settings → Payments**. Choose **Mercado Pago Point for POS** and open its settings.
2. Leave **Environment** set to **Sandbox** and select **Enable Mercado Pago Point** under **POS payments**.
3. Complete the Sandbox fields below. Leave the Live fields empty until you have production credentials.

![Mercado Pago Point for POS settings with Sandbox selected and account details masked](/images/mercadopago-reader/gateway-settings.webp)

| Setting | What to enter |
| --- | --- |
| Seller ID | Enter the numeric ID of the test seller for Sandbox or your production seller for Live. |
| Access token | Use the token for that seller and application. Check which environment issued it because the prefix alone cannot identify the mode. |
| Webhook secret | Enter the signing secret for Order notifications from the same application and environment. See the setup below. |
| Default payment | Check **Select Mercado Pago first at assigned outlets** if this should be the first payment option for cashiers. |

Choose **Save changes** at the bottom of the page. Saving checks the active seller and currency. If the seller cannot be verified, check that the ID and token belong to the same seller and environment.

## Configure Order notifications

1. Copy the **exact HTTPS URL** shown on the gateway settings page. Its usual ending is `/wp-json/wkposmercadopago/v1/events`.
2. In Mercado Pago Developers, [open Webhooks](./credentials.md#generate-the-webhook-secret) for the same application and environment. Paste the URL and subscribe to **Order** notifications.
3. Copy the signing secret into the corresponding **Webhook secret** field in WooCommerce and save.
4. Ask your host to keep the server clock synchronized and preserve the query string and the `x-request-id` and `x-signature` headers.

The register and scheduled checks also request the order status. See [Mercado Pago Point notifications](https://www.mercadopago.com.ar/developers/en/docs/mp-point/notifications).

## Check the saved settings

Reopen the gateway. Confirm **POS payments** is checked and **Environment** still shows **Sandbox**. Saved secrets appear masked. Go to **Point of Sale → Settings → Payment** and find **Mercado Pago Point**. Follow [Manage readers](./readers.md) to open the device list for this account.

## Prepare for live payments

[Set up the reader](./readers.md), [assign it to an outlet](./outlets.md) and complete a test payment. Check a decline, cancellation and receipt as well. Resolve all open attempts before changing accounts.

Enter the production credentials under **Live**, choose **Live** as the environment and save. Check the live reader list, repeat the outlet assignment and reload the register. Live transactions can charge real cards.

## Pause or disconnect

- **Pause new sales** by disabling the method in WooCommerce Payments or **Point of Sale → Settings → Payment**. The two screens share the payment status.
- **Keep a saved secret** by leaving its masked field unchanged for the same account and environment. If the site’s WordPress security salts change, reenter the credentials.
- **Remove an account** only after resolving pending sales. Use **Disconnect** beside **Save changes** and confirm the selected account. This clears that environment’s saved connection and disables new payments. The other environment stays separate.
