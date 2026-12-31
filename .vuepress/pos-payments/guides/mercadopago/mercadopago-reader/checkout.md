---
title: Take a payment
keywords: ["Cash", "split payment", "invoice", "receipt", "card", "tendered"]
---

# Take a payment

Start with an open drawer and [check the Point terminal in the header](./register.md). These examples show the same **ARS 30.00** sale paid in two different ways. The screenshots use simulated payment responses.

## Add the product and choose Pay

On **Home**, search for a product or click its tile. In this example, select one **T-Shirt**. Check the customer, quantity and **Grand Total** in the cart on the right. Select **Pay** at the bottom.

![Mercado Pago register showing the T-Shirt in the cart with a grand total of ARS 30.00 and the Pay button](/images/mercadopago-reader/cart.webp)

## Pay the full amount by card

Open **Other Payments** on the right. Select **Mercado Pago Point** below the totals on the left and enter **30.00** on the keypad. Check **Pay By Cash** is zero and **Pay By Other** matches the full **Payable Amount**. Continue to [Complete the payment](#complete-the-payment).

![Mercado Pago Point selected for the full ARS 30.00 with no cash tendered](/images/mercadopago-reader/card.webp)

## Split the sale between cash and card

For a split sale, start on **Cash Payment**. Collect **ARS 10.00** and enter **10.00** on the keypad. Check **Pay By Cash** on the left. The amount tendered is still below the total.

![Cash Payment tab with ARS 10.00 entered toward the ARS 30.00 sale](/images/mercadopago-reader/cash.webp)

Switch to **Other Payments**. Select the **Mercado Pago Point** tile below the totals and enter the remaining **20.00**. Before confirming, check the four amounts on the left.

| Register field | Expected amount |
| --- | ---: |
| Pay By Cash | ARS 10.00 |
| Pay By Other | ARS 20.00 |
| Tendered | ARS 30.00 |
| Change | ARS 0.00 |

![Other Payments tab showing Mercado Pago Point with the balance of ARS 20.00 and zero change](/images/mercadopago-reader/split.webp)

## Complete the payment

1. Select **Confirm Payment & Generate Invoice** once, or **Confirm Payment** if invoicing is disabled.
2. POS creates a pending order and sends only the card portion. Check for **ARS 30.00** on a card-only sale. For the split sale shown below, check for **ARS 20.00**.
3. In **Sandbox**, choose **Simulate approval**, **Simulate decline** or **Simulate expiry** in the payment window. In **Live**, ask the customer to check the amount and follow the Point prompts. If the order is missing, refresh the terminal and check the original payment.

![Mercado Pago payment window for the ARS 20.00 card portion](/images/mercadopago-reader/payment-request.webp)

## Check the result and receipt

Keep the payment window open. If the result is delayed, choose **Check status** on the same order. Wait for **Payment successful**. The register updates the order and drawer after verification. Compare the payment reference with the sale in **Orders → Order History**.

![Mercado Pago confirmation with the payment reference and Print receipt button](/images/mercadopago-reader/payment-approved.webp)

Choose **Close** to return to POS after the payment succeeds.

With **Point of Sale → Settings → General → POS Invoice Option** enabled, POS sends the receipt to the configured printer. Use **Print receipt** for another copy. Disabling this setting skips automatic printing and hides the reprint button in this window.

If printing fails after approval, use **Order History** to print the invoice. If the payment result is unclear, [check the existing payment](./recovery.md) before collecting anything else.
