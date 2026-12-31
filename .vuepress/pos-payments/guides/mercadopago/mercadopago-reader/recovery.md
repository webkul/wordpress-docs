---
title: Recover a payment
keywords: ["unresolved payments", "retry", "pending order", "declined", "cancel", "reference"]
---

# Recover a payment

::: warning Check the original payment first
A timeout or closed payment window does not establish that a charge failed. Keep the original drawer open. Do not take a second payment while the result is unknown.
:::

## Reopen an interrupted payment

1. Restore the register’s connection. Open **Mercado Pago** in the POS header at the original outlet.
2. Match the pending order number, reader and card amount. Choose **Check status** or **Retry status check** if the previous check failed.
3. If the payment succeeded, check **Orders → Order History** and reprint the receipt if needed. If it is still pending, ask a manager to check the original reference.

## Cancel a request or an unpaid order

Choose **Cancel on reader** if available. Otherwise check whether the physical terminal offers cancellation. Wait for the verified result in POS. Closing the window leaves the request in progress.

If the sale remains unpaid and the customer wants to leave, choose **Cancel order**. Return any cash already collected, check the amount in the prompt and select **Confirm cancellation**. Wait for **Order cancelled**.

## Retry a confirmed failure

After a confirmed decline or cancellation, check the device and choose an available reader. Choose **Retry payment** to reuse the unpaid order. For the example sale, keep the cash share at **ARS 10.00** and retry only the **ARS 20.00** card portion.

![Mercado Pago declined sale showing Retry payment and Cancel order in the register](/images/mercadopago-reader/payment-declined.webp)

## Review unresolved payments

In WordPress, open **Point of Sale → Settings → Payment**. Hover over **Mercado Pago Point** and choose **Unresolved payments** when that action appears. Match the outlet, amount and reference to the order.

Locate the Mercado Pago order that matches the displayed reference. Enter its **Mercado Pago order ID** if requested and choose **Check again**. The WooCommerce order number and the provider order ID serve different purposes. Ask Mercado Pago support to match the reference if you cannot identify the order.

**Check again** requests verification without submitting another sale. Keep the account and environment unchanged until you have resolved the payment.
