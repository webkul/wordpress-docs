---
title: Troubleshooting and FAQ
keywords: ["support", "offline", "FAQ", "missing"]
---

# Troubleshooting and FAQ

## Is SumUp Payment free?

Yes. The payment add-on is free and needs no separate license key. You still need [Webkul WooCommerce POS](https://wpdoc.webkul.com/pos-for-woocommerce/), a SumUp account and suitable hardware for live payments. Confirm any terminal and processing costs with your provider.

## Why is the payment method missing?

- In WordPress, check that WooCommerce, Webkul POS and **SumUp Payment for WooCommerce POS** are active. Check the [minimum versions](./installation.md).
- Save the [gateway settings](./gateway.md) for the correct environment. Check **POS payments** and the store currency.
- In the [outlet](./outlets.md), enable **SumUp Reader** and assign an eligible reader. Reload the online register and open the drawer.

## Why is my Solo paired but offline?

Pairing links the device to the merchant. Check that the Solo is online and its firmware is current. Choose **Check connection** in the reader list and **Refresh** at the register.

## Why does checkout ask for the exact amount?

Check the cart total, cash and card entries. The card entry must be positive for a SumUp payment. The two entries must equal the total in the same currency. Reload the POS after a currency change.

## What if the register lost the result?

Follow [Recover a payment](./recovery.md). A missing receipt is not proof of a failed payment. Check the order before retrying.

## Contact support

If the issue continues, [contact Webkul support](https://webkul.com/contacts/) with the add-on and POS versions, environment, outlet, order number, time and displayed error. Keep account secrets and card details out of screenshots.
