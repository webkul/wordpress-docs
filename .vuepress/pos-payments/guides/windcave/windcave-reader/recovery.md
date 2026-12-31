---
title: Recover a payment
keywords: ["unresolved payments", "retry", "pending order", "declined", "cancel", "reference"]
---

# Recover a payment

::: warning Check the original payment first
A timeout or closed payment window does not establish that a charge failed. Keep the original drawer open. Do not take a second payment while the result is unknown.
:::

## Reopen an interrupted payment

1. Restore the register’s connection. Open **Windcave** in the POS header at the original outlet.
2. Match the pending order number, reader and card amount. Choose **Check status** or **Retry status check** if the previous check failed.
3. If the payment succeeded, check **Orders → Order History** and reprint the receipt if needed. If it is still pending, ask a manager to check the original reference.

## Cancel a request or an unpaid order

**Cancel on reader** is available only when the HIT prompt allows cancellation. If it is absent, follow the active terminal prompt and check status. A cancellation request can cross an approval. Closing the window leaves the request in progress.

If the sale remains unpaid and the customer wants to leave, choose **Cancel order**. Return any cash already collected, check the amount in the prompt and select **Confirm cancellation**. Wait for **Order cancelled**.

## Retry a confirmed failure

After a confirmed decline or cancellation, check the device and choose an available reader. Choose **Retry payment** to reuse the unpaid order. For the example sale, keep the cash share at **NZD 10.00** and retry only the **NZD 20.00** card portion.

![Windcave declined sale showing Retry payment and Cancel order in the register](/images/windcave-reader/payment-declined.webp)

## Review unresolved payments

In WordPress, open **Point of Sale → Settings → Payment**. Hover over **Windcave Reader** and choose **Unresolved payments** when that action appears. Match the outlet, amount and reference to the order.

Keep the original mode and credentials. Select **Check again** and compare the reference, amount and station with Windcave. Escalate any unmatched result to Windcave before taking another payment.

**Check again** requests verification without submitting another sale. Keep the account and environment unchanged until you have resolved the payment.
