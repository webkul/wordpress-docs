---
title: Gateway and test mode
keywords: ["Merchant ID (MID)", "Login email", "Client secret", "Secret key", "Callback bearer token", "Sandbox", "Live", "credentials", "disconnect"]
---

# Gateway and test mode

## Get the test account details

Follow [Get credentials](./credentials.md) to find your MID, login email and API keys, then request the separate Connect V3 callback token. Use **PAYARC Connect Test** on the terminal. Keep its serial number for [reader setup](./readers.md).

## Connect the Sandbox account

1. Open **WooCommerce → Settings → Payments**. Choose **PAYARC Reader for POS** and open its settings.
2. Leave **Environment** set to **Sandbox** and select **Enable PAYARC Reader** under **POS payments**.
3. Complete the Sandbox fields below. Leave the Live fields empty until you have production credentials.

![PAYARC Reader for POS settings with Sandbox selected and account details masked](/images/payarc-reader/gateway-settings.webp)

| Setting | What to enter |
| --- | --- |
| Merchant ID (MID) | Enter all 12 to 16 digits from PAYARC. The last 12 identify your Connect V3 account. |
| Login email | Enter the email used for your PAYARC portal login. |
| Client secret | Use the client secret for this Connect account. |
| Secret key | Use the API/Bearer Token from the same dashboard entry as the client secret. |
| Callback bearer token | Paste only the token supplied by PAYARC. Omit the Bearer prefix. |
| Default payment | Check **Select PAYARC first at assigned outlets** if this should be the first payment option for cashiers. |

Choose **Save changes** at the bottom of the page. Saving verifies the login for the selected environment. If the login fails, check the MID, editable portal email and both secrets. Replace the callback token if PAYARC has issued a new one.

## Check payment callbacks

The plugin supplies the callback URL to PAYARC automatically. Have your hosting team confirm that inbound requests can reach the public HTTPS site and that the server forwards the Authorization header to WordPress. Use the callback token for the same environment as the terminal.

See [PAYARC Connect callbacks](https://docs.payarc.net/reference/transaction-callback-v3) for provider setup.

## Check the saved settings

Reopen the gateway. Confirm **POS payments** is checked and **Environment** still shows **Sandbox**. Saved secrets appear masked. Go to **Point of Sale → Settings → Payment** and find **PAYARC Reader**. Follow [Manage readers](./readers.md) to open the device list for this account.

## Prepare for live payments

[Set up the reader](./readers.md), [assign it to an outlet](./outlets.md) and complete a test payment. Check a decline, cancellation and receipt as well. Resolve all open attempts before changing accounts.

Enter the production credentials under **Live**, choose **Live** as the environment and save. Check the live reader list, repeat the outlet assignment and reload the register. Live transactions can charge real cards.

## Pause or disconnect

- **Pause new sales** by disabling the method in WooCommerce Payments or **Point of Sale → Settings → Payment**. The two screens share the payment status.
- **Keep a saved secret** by leaving its masked field unchanged for the same account and environment. If the site’s WordPress security salts change, reenter the credentials.
- **Remove an account** only after resolving pending sales. Use **Disconnect** beside **Save changes** and confirm the selected account. This clears that environment’s saved connection and disables new payments. The other environment stays separate.
