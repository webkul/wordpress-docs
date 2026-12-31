---
title: Gateway and test mode
keywords: ["HIT username", "HIT key", "HIT POS name", "HIT vendor ID", "Sandbox", "Live", "credentials", "disconnect"]
---

# Gateway and test mode

## Get the test account details

Follow [Get credentials](./credentials.md) to request Pay at Counter HIT access and confirm the UAT account details. Keep each lane’s Station ID and Device ID for [reader registration](./readers.md).

## Connect the Sandbox account

1. Open **WooCommerce → Settings → Payments**. Choose **Windcave Reader for POS** and open its settings.
2. Leave **Environment** set to **Sandbox** and select **Enable Windcave Reader** under **POS payments**.
3. Complete the Sandbox fields below. Leave the Live fields empty until you have production credentials.

![Windcave Reader for POS settings with Sandbox selected and account details masked](/images/windcave-reader/gateway-settings.webp)

| Setting | What to enter |
| --- | --- |
| HIT username | Use the UAT username for Sandbox. Enter up to 32 letters and digits. |
| HIT key | Enter the matching key, up to 64 letters and digits. A new username needs its matching key. |
| HIT POS name | Use the agreed name, up to 32 letters, digits and spaces. |
| HIT vendor ID | Use the agreed vendor ID, up to 64 letters, digits and spaces. |
| Default payment | Check **Select Windcave first at assigned outlets** if this should be the first payment option for cashiers. |

Choose **Save changes** at the bottom of the page. Saving checks the format of the settings. Windcave verifies the credentials when the terminal receives a request. Complete a UAT payment before relying on the connection.

## Confirm the terminal setup

Check the **HIT POS name** and **HIT vendor ID** when you change environments. Purchases include a notification URL automatically on standard HTTPS. No manual webhook registration is needed.

Complete the [Windcave HIT](https://www.windcave.com/merchant-attended-developer-hit) test and approval process, including merchant slip printing, before going live.

## Check the saved settings

Reopen the gateway. Confirm **POS payments** is checked and **Environment** still shows **Sandbox**. Saved secrets appear masked. Go to **Point of Sale → Settings → Payment** and find **Windcave Reader**. Follow [Manage readers](./readers.md) to open the device list for this account.

## Prepare for live payments

[Set up the reader](./readers.md), [assign it to an outlet](./outlets.md) and complete a test payment. Check a decline, cancellation and receipt as well. Resolve all open attempts before changing accounts.

Enter the production credentials under **Live**, choose **Live** as the environment and save. Check the live reader list, repeat the outlet assignment and reload the register. Live transactions can charge real cards.

## Pause or disconnect

- **Pause new sales** by disabling the method in WooCommerce Payments or **Point of Sale → Settings → Payment**. The two screens share the payment status.
- **Keep a saved secret** by leaving its masked field unchanged for the same account and environment. If the site’s WordPress security salts change, reenter the credentials.
- **Remove an account** only after resolving pending sales. Use **Disconnect** beside **Save changes** and confirm the selected account. This clears that environment’s saved connection and disables new payments. The other environment stays separate.
