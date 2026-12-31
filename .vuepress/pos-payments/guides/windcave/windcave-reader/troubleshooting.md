---
title: Troubleshooting and FAQ
keywords: ["support", "offline", "FAQ", "missing"]
---

# Troubleshooting and FAQ

## Is Windcave Payment free?

Yes. The payment add-on is free and needs no separate license key. You still need [Webkul WooCommerce POS](https://wpdoc.webkul.com/pos-for-woocommerce/), a Windcave account and suitable hardware for live payments. Confirm any terminal and processing costs with your provider.

## Why is the payment method missing?

- In WordPress, check that WooCommerce, Webkul POS and **Windcave Payment for WooCommerce POS** are active. Check the [minimum versions](./installation.md).
- Save the [gateway settings](./gateway.md) for the correct environment. Check **POS payments** and the store currency.
- In the [outlet](./outlets.md), enable **Windcave Reader** and assign an eligible reader. Reload the online register and open the drawer.

## Why did saving work but the terminal did not respond?

Saving checks the format. Confirm the UAT or Live credentials, station, device ID, terminal and controller with Windcave. Check any existing transaction before making a new test.

## Why does checkout ask for the exact amount?

Check the cart total, cash and card entries. The card entry must be positive for a Windcave payment. The two entries must equal the total in the same currency. Reload the POS after a currency change.

## What if the register lost the result?

Follow [Recover a payment](./recovery.md). A missing receipt is not proof of a failed payment. Check the order before retrying.

## Contact support

If the issue continues, [contact Webkul support](https://webkul.com/contacts/) with the add-on and POS versions, environment, outlet, order number, time and displayed error. Keep account secrets and card details out of screenshots.
