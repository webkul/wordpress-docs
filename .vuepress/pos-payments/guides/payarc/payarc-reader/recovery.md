---
title: Recover a payment
keywords: ["unresolved payments", "retry", "pending order", "declined", "cancel", "trace ID"]
---

# Recover a payment

::: warning Check the original payment first
A timeout or closed payment window does not establish that a charge failed. Keep the original drawer open. Do not take a second payment while the result is unknown.
:::

## Reopen an interrupted payment

1. Restore the register’s connection. Open **PAYARC** in the POS header at the original outlet.
2. Match the pending order number, reader and card amount. Choose **Check status** or **Retry status check** if the previous check failed.
3. If the payment succeeded, check **Orders → Order History** and reprint the receipt if needed. If it is still pending, ask a manager to check the original reference.

## Cancel a request or an unpaid order

Choose **Cancel on reader** if available and follow the terminal instructions. An approval can arrive while a cancellation is in progress. Closing the window leaves the request in progress.

If the sale remains unpaid and the customer wants to leave, choose **Cancel order**. Return any cash already collected, check the amount in the prompt and select **Confirm cancellation**. Wait for **Order cancelled**.

## Retry a confirmed failure

After a confirmed decline or cancellation, check the device and choose an available reader. Choose **Retry payment** to reuse the unpaid order. For the example sale, keep the cash share at **USD 10.00** and retry only the **USD 20.00** card portion.

![PAYARC failed payment with Retry payment and Cancel order actions](/images/payarc-reader/payment-declined.webp)

## Review unresolved payments

In WordPress, open **Point of Sale → Settings → Payment**. Hover over **PAYARC Reader** and choose **Unresolved payments** when that action appears. Match the outlet, amount and reference to the order.

If the trace is missing, give PAYARC the displayed reference and ask for its trace ID. Enter the matching **PAYARC trace ID** and choose **Check again**. A trace starts verification. Wait for the confirmed result.

**Check again** requests verification without submitting another sale. Keep the account and environment unchanged until you have resolved the payment.
