---
title: Troubleshooting and FAQ
keywords: ["support", "offline", "FAQ", "missing"]
---

# Troubleshooting and FAQ

## Is PAYARC Payment free?

Yes. The payment add-on is free and needs no separate license key. You still need [Webkul WooCommerce POS](https://wpdoc.webkul.com/pos-for-woocommerce/), a PAYARC account and suitable hardware for live payments. Confirm any terminal and processing costs with your provider.

## Why is the payment method missing?

- In WordPress, check that WooCommerce, Webkul POS and **PAYARC Payment for WooCommerce POS** are active. Check the [minimum versions](./installation.md).
- Save the [gateway settings](./gateway.md) for the correct environment. Check **POS payments** and the store currency.
- In the [outlet](./outlets.md), enable **PAYARC Reader** and assign an eligible reader. Reload the online register and open the drawer.

## Why does the PAX terminal show offline?

Check that the device has a network connection, the correct Connect app is open and its 10 digit serial is registered for the active merchant. Run **Check connection** before switching back to the till.

## Why does checkout ask for the exact amount?

Check the cart total, cash and card entries. The card entry must be positive for a PAYARC payment. The two entries must equal the total in the same currency. Reload the POS after a currency change.

## What if the register lost the result?

Follow [Recover a payment](./recovery.md). A missing receipt is not proof of a failed payment. Check the order before retrying.

## Contact support

If the issue continues, [contact Webkul support](https://webkul.com/contacts/) with the add-on and POS versions, environment, outlet, order number, time and displayed error. Keep account secrets and card details out of screenshots.
