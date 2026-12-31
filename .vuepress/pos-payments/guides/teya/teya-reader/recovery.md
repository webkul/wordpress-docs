---
title: Cancellations and retries
keywords: ["Cancel Payment", "Pay again", "payment failed", "pending", "declined", "lost connection"]
---

# Cancellations and retries

Keep the original order open while you check the outcome. A delay or a cancellation request can still end in a successful payment.

## Cancel a payment

Select **Cancel Payment** in the payment window. While **Cancellation requested, waiting for the card machine...** is visible, wait for a final result. The customer might have completed the payment before the cancellation reached the machine.

| Final result | Cashier action |
| --- | --- |
| **Payment Received Successfully** | Finish the sale and check the receipt. Do not collect again. |
| **Payment cancelled!** | The attempt is unpaid. Ask whether the customer wants to try again. |
| **Payment failed** | Read any reason shown. Check the original order before retrying. |

## Check a pending payment

If **Reconnecting to payment status...** appears, restore the register’s connection and wait. POS tries to reconnect automatically. A retry prompt can also appear after a connection problem.

1. Note the order number, amount, time and machine.
2. Check **Orders → Order History**. Ask a manager to open the same order under **WooCommerce → Orders** and review its notes.
3. Compare the order with the payment recorded by Teya. If Teya shows a charge and WooCommerce still shows an unpaid order, stop and ask the manager to reconcile the sale.

If the result is unclear, leave the original order in place. Wait for confirmation before taking another payment by any method.

## Retry a confirmed failure

After confirming that Teya declined or cancelled the payment, check the amount and machine. Choose **Pay again** in the retry window to use the original order. For a split sale, keep the cash already received in the calculation.

If the customer wants to stop, close the retry window. Check the order and account for any cash already collected before leaving the sale.

## Review the order notes

In **WooCommerce → Orders**, open the order and look for the Teya payment note. Successful payments complete the order. Confirmed failures and cancellations can both appear as **Failed** in WooCommerce. The note distinguishes the outcome and includes the reason and request reference when available. The register may show **Pending** until it refreshes.
