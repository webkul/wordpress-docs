---
title: Gateway and test mode
keywords: ["Merchant code", "Secret API key", "Sandbox", "Live", "credentials", "disconnect"]
---

# Gateway and test mode

## Get the test account details

Follow [Get credentials](./credentials.md) to choose a sandbox merchant, copy the merchant code and create a secret API key. Keep the Solo pairing code for [reader setup](./readers.md).

## Connect the Sandbox account

1. Open **WooCommerce → Settings → Payments**. Choose **SumUp Reader for POS** and open its settings.
2. Leave **Environment** set to **Sandbox** and select **Enable SumUp Reader** under **POS payments**.
3. Complete the Sandbox fields below. Leave the Live fields empty until you have production credentials.

![SumUp Reader for POS settings with Sandbox selected and account details masked](/images/sumup-reader/gateway-settings.webp)

| Setting | What to enter |
| --- | --- |
| Merchant code | Enter the code for the selected SumUp merchant. It starts with M and contains 4 to 32 letters and digits. |
| Secret API key | Use the secret key issued for that merchant and environment. The account needs access to its readers and transaction history. |
| Default payment | Check **Select SumUp first at assigned outlets** if this should be the first payment option for cashiers. |

Choose **Save changes** at the bottom of the page. Saving checks the merchant, environment, default currency, reader access and transaction history. If verification fails, check that the merchant code and key belong together and that the store currency matches.

## Receive payment updates

Allow incoming HTTPS requests to the WordPress event endpoint. With pretty permalinks, its path is `/wp-json/wkpossumup/v1/events`. A notification prompts the store to check the payment with SumUp. Scheduled checks also look for pending attempts.

See [SumUp Cloud API](https://developer.sumup.com/terminal-payments/cloud-api/) for account and device setup.

## Check the saved settings

Reopen the gateway. Confirm **POS payments** is checked and **Environment** still shows **Sandbox**. Saved secrets appear masked. Go to **Point of Sale → Settings → Payment** and find **SumUp Reader**. Follow [Manage readers](./readers.md) to open the device list for this account.

## Prepare for live payments

[Set up the reader](./readers.md), [assign it to an outlet](./outlets.md) and complete a test payment. Check a decline, cancellation and receipt as well. Resolve all open attempts before changing accounts.

Enter the production credentials under **Live**, choose **Live** as the environment and save. Check the live reader list, repeat the outlet assignment and reload the register. Live transactions can charge real cards.

## Pause or disconnect

- **Pause new sales** by disabling the method in WooCommerce Payments or **Point of Sale → Settings → Payment**. The two screens share the payment status.
- **Keep a saved secret** by leaving its masked field unchanged for the same account and environment. If the site’s WordPress security salts change, reenter the credentials.
- **Remove an account** only after resolving pending sales. Use **Disconnect** beside **Save changes** and confirm the selected account. This clears that environment’s saved connection and disables new payments. The other environment stays separate.
