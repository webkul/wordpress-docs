---
title: Get credentials
keywords: ["Mercado Pago Developers", "Point", "Your integrations", "Test account", "User ID", "Seller ID", "Access token", "Webhook secret", "Order"]
---

# Get Mercado Pago Point credentials

## What you need

For Sandbox, you need the test seller’s **User ID**, the application’s test **Access Token** and the **secret** for Order webhooks. Use the same Point application throughout. The examples below show Mercado Pago’s shared developer screens. Menu names and language vary by country.

## Open or create a Point application

Sign in to **Mercado Pago Developers** for the seller’s country and open [Your integrations](https://www.mercadopago.com.ar/developers/panel/app). Select the store’s Point application. If you need to [create an application](https://www.mercadopago.com.ar/developers/en/docs/mp-point/create-application), follow the manual setup.

1. Select **Create application**, complete any identity checks and give the application a name.
2. Choose **In-person payments**, then **Mercado Pago Point**.
3. Review the selections, accept the required terms and confirm. Open the new application.

## Copy the test access token

Open **Credentials** and select **Test**. In the older layout, open **Tests → Test credentials**. If the page shows **Activate credentials**, select it to enable testing for this application.

![Mercado Pago Test credentials page with Activate credentials highlighted](/images/mercadopago-reader/activate-test-credentials.webp)

Use the copy icon on the **Access Token** row and paste the value into **Sandbox → Access token**. The **Public key** serves a different purpose. Check the environment displayed by the dashboard because a token prefix alone cannot confirm the mode.

![Mercado Pago test credential rows with the Access Token copy icon and all values hidden](/images/mercadopago-reader/test-access-token.webp)

## Locate the seller ID

On the same **Test** credentials page, look for **Test account** or **Test credentials data**. Copy the numeric **User ID** for the seller into **Sandbox → Seller ID**. If you open the test accounts list, match the seller (**Vendedor**) linked to this application. The buyer, username and application ID will not pass the seller check.

![Mercado Pago seller test account with the User ID field highlighted and account values hidden](/images/mercadopago-reader/seller-user-id.webp)

Follow [Mercado Pago’s test account instructions](https://www.mercadopago.com.ar/developers/en/docs/mp-point/resources/test-accounts) if your account details are collapsed.

## Generate the webhook secret

1. In WordPress, open **WooCommerce → Settings → Payments → Mercado Pago Point for POS**. Copy the full HTTPS notification URL shown there.
2. Return to the same application in Mercado Pago Developers. Choose **Webhooks → Configure notifications** (**Configurar notificaciones**).

![Mercado Pago Webhooks page with Configure notifications at the top right](/images/mercadopago-reader/configure-webhooks.webp)

3. For Sandbox, use the **Test mode** URL field. Paste the URL exactly as WooCommerce displays it.
4. Select **Order (Mercado Pago)**. The event list also contains other options, including **Integraciones Point**. This plugin expects the **Order** event.
5. Click **Save configuration** (**Guardar configuración**). Copy the generated **Secret key** (**Clave secreta**) into **Sandbox → Webhook secret**. The signature sent with each notification changes. Keep the saved configuration key in WooCommerce.

![Order selected in Mercado Pago with the secret key field and Save configuration button below it](/images/mercadopago-reader/order-event.webp)

Return to [Gateway and test mode](./gateway.md#connect-the-sandbox-account) to save the three values together. If verification fails, check the seller and access token against the same application and environment.

## Activate production credentials

For your own store, select **Production** and open **Production credentials**. Complete the industry and business information, accept the terms and activate the credentials. Use the **real seller’s User ID**, production **Access Token** and the secret from the **Production mode** webhook configuration. Confirm the production URL and **Order** event before [switching to Live](./gateway.md#prepare-for-live-payments).

*Dashboard examples come from Mercado Pago’s [credentials](https://www.mercadopago.com.ar/developers/en/docs/mp-point/resources/credentials), [application](https://www.mercadopago.com.ar/developers/en/docs/mp-point/create-application), [seller account](https://www.mercadopago.com.ar/developers/en/docs/checkout-api-orders/resources/split-payments-1-n) and [Order notification](https://www.mercadopago.com.ar/developers/en/docs/mp-point/notifications) guides. See the [production checklist](https://www.mercadopago.com.ar/developers/en/docs/mp-point/go-to-production) for live access.*
