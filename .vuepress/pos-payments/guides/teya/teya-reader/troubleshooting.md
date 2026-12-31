---
title: Troubleshooting and FAQ
keywords: ["not connected", "no card machine", "missing", "activation", "redirect", "offline", "support"]
---

# Troubleshooting and FAQ

## Why is the payment method missing?

Check that both Webkul POS and Teya POSLink Reader are active and licensed. Verify **Enable Teya POSLink Gateway**, the connected merchant account, a saved store and a default machine. Check **Additional Payment Option** for the [cashier’s outlet](./outlets.md) and reload POS.

If you are checking the online store, the absence of Teya POSLink is expected. This integration serves the attended POS checkout.

## Why can’t I open the connection screen?

Open **WooCommerce → Teya POSLink License** as an administrator. Check the status of each required module. If WordPress reports a missing licensing module, obtain the complete installation ZIP from your provider before [activating the license](./installation.md#activate-the-teya-license).

## Why does Teya reject the sign-in?

Compare the [redirect URL](./gateway.md#register-the-redirect-url) registered for the application with your WordPress site address. Check HTTPS, the domain, any subdirectory and the full callback ending. Verify the application details, save the gateway settings and start a new sign-in from **Manage Teya Stores/Card Machines**.

## Why is the store or machine missing?

Check that the merchant email has access to the right Teya store. If the store appears but its device does not, confirm that Teya has assigned the device to that store. Choose **Refresh Card Machines**, match the serial number and **Save Selection**. Have the cashier reopen **Teya** and select the machine again.

## Why does the machine not respond?

Check power, internet access and [the integration setting](./readers.md#prepare-the-card-machine). Compare the serial number at the counter with the selection in the POS header. If you already sent a request, [check its status](./recovery.md#check-a-pending-payment) before switching machines or starting another payment.

## Why must the card amount be greater than zero?

Teya needs a positive card balance. Check **Pay By Cash** and enter only the outstanding amount in **Other Payments**. If the customer paid the full amount in cash, use **Cash Payment** for that sale.

## What should I send to support?

For a POS issue, give [Webkul Support](https://webkul.com/contacts/) the plugin and POS versions, order number, time, machine name and exact message. For a missing merchant store or a disputed payment result, ask the account owner to contact Teya with the payment reference. Remove personal information from screenshots and keep card details, PINs, secrets and purchase codes private.
