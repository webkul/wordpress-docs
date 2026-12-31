---
title: Get credentials
keywords: ["PAYARC Connect V3", "Merchant Profile", "MID", "Client secret", "Secret key", "API/Bearer Token", "Callback bearer token"]
---

# Get PAYARC Connect credentials

## What you need

Ask PAYARC to enable **Connect V3** for your test merchant, provision the PAX terminal and set up payment callbacks. You will need the merchant ID, portal email, two values from the dashboard’s **API** section and a separate callback token.

Use the [PAYARC test dashboard](https://testdashboard.payarc.net/home) with **PAYARC Connect Test** on the PAX terminal. The [Connect setup guide](https://docs.payarc.net/reference/getting-started-1) explains the separate testing environment.

## Locate the merchant ID and login email

Sign in to the test dashboard with the merchant’s portal account. Open **Merchant Profile** and copy the full numeric **Merchant ID (MID)**, including any leading zeros. Enter the same email in **Login email**. The API token row also has an ID, but only the Merchant Profile value identifies the merchant for [Connect login](https://docs.payarc.net/reference/login).

## Reveal the client secret and API bearer token

Choose **API** from the left menu in the Merchant Dashboard.

![PAYARC Merchant Dashboard with API highlighted in the left menu](/images/payarc-reader/api-menu.webp)

On the **API** tab, identify the active row for this integration and check its expiry date. Under **Actions**, select the eye icon (**View**). If you need a new token and have permission to issue one, use **Add Token**. Check with your account administrator before changing an existing token.

![PAYARC API tab showing Add Token and the eye icon in the Actions column](/images/payarc-reader/api-actions.webp)

In **API KEYS**, copy the two values from the same entry. Keep the values private.

![PAYARC API KEYS dialog with Client secret and API/Bearer Token values hidden](/images/payarc-reader/api-keys.webp)

| PAYARC dashboard | WooCommerce Sandbox field |
| --- | --- |
| **Client secret** | **Client secret** |
| **API/Bearer Token** | **Secret key** |

The plugin uses the API bearer token to sign in to Connect. It handles the temporary access token returned by PAYARC. Leave the **Client ID** out of these fields.

## Obtain the callback bearer token

PAYARC provides a separate token when it sets up the account or [transaction callbacks](https://docs.payarc.net/reference/transaction-callback-v3). If you have only the dashboard values, ask your PAYARC contact for the **Connect V3 callback bearer token** for this MID and environment. Request secure delivery.

Paste the token alone into **Callback bearer token**. Omit the word `Bearer` and any space before the token. The plugin supplies the callback URL automatically.

## Check the environment

[Save the Sandbox settings](./gateway.md#connect-the-sandbox-account) and check the login result. For production, open the [live Merchant Dashboard](https://dashboard.payarc.net/signin), repeat the steps for the live MID and confirm the live callback token with PAYARC. Keep the PAX serial number for [reader registration](./readers.md).

*Dashboard examples come from [PAYARC API Authentication](https://docs.payarc.net/docs/api-authentication) with account details and tokens hidden. See also [PAYARC’s token guide](https://support.payarc.com/hc/en-us/articles/32886770484887-Payarc-Gateway-API-Tokens).*
