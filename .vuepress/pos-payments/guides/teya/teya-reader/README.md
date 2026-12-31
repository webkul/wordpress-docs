---
title: Start here
keywords: ["Teya POSLink Reader", "card machine", "Webkul POS"]
---

# Teya POSLink Reader for WooCommerce POS

Use **WooCommerce POS Teya POSLink Reader** to send the card portion of a sale from the register to a Teya card machine. The customer pays on the machine. When Teya confirms the payment, the register updates the order and prepares the receipt.

::: tip Before you start
You need [Webkul WooCommerce Point of Sale](https://wpdoc.webkul.com/pos-for-woocommerce/), an active Teya plugin license and an internet connection. Teya POSLink appears only at the POS. Customers shopping on your website keep their usual checkout options.
:::

## Set up a store

| Step | What to check |
| --- | --- |
| [1. Install and activate](./installation.md) | The POS and Teya licenses are active. |
| [2. Get credentials](./credentials.md) | The partner administrator has registered your redirect URL. |
| [3. Set up the gateway](./gateway.md) | WooCommerce has your Teya application details. |
| [4. Connect the merchant account](./readers.md) | You have saved a store and a default card machine. |
| [5. Check outlet payments](./outlets.md) | Your cashier’s outlet offers Teya POSLink. |

## Start a shift

[Open your register](./register.md) and match the machine in the header to the one on your counter. If the customer owes **€30** and hands you **€10** in cash, send the remaining **€20** to Teya. [Try the checkout example](./checkout.md#split-the-sale-between-cash-and-card) to see how a tip changes the receipt.

If a sale stops before you see the result, [check the original payment](./recovery.md) before collecting any more money. For setup problems, see [Troubleshooting and FAQ](./troubleshooting.md).
