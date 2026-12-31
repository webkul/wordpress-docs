---
title: Take a payment
keywords: ["Cash", "split payment", "invoice", "receipt", "card", "tendered"]
---

# Take a payment

Start with an open drawer and [check the PAX terminal in the header](./register.md). These examples show the same **USD 30.00** sale paid in two different ways. The screenshots use simulated payment responses.

## Add the product and choose Pay

On **Home**, search for a product or click its tile. In this example, select one **T-Shirt**. Check the customer, quantity and **Grand Total** in the cart on the right. Select **Pay** at the bottom.

![PAYARC register showing the T-Shirt in the cart with a grand total of USD 30.00 and the Pay button](/images/payarc-reader/cart.webp)

## Pay the full amount by card

Open **Other Payments** on the right. Select **PAYARC Reader** below the totals on the left and enter **30.00** on the keypad. Check **Pay By Cash** is zero and **Pay By Other** matches the full **Payable Amount**. Continue to [Complete the payment](#complete-the-payment).

![PAYARC Reader selected for the full USD 30.00 with no cash tendered](/images/payarc-reader/card.webp)

## Split the sale between cash and card

For a split sale, start on **Cash Payment**. Collect **USD 10.00** and enter **10.00** on the keypad. Check **Pay By Cash** on the left. The amount tendered is still below the total.

![Cash Payment tab with USD 10.00 entered toward the USD 30.00 sale](/images/payarc-reader/cash.webp)

Switch to **Other Payments**. Select the **PAYARC Reader** tile below the totals and enter the remaining **20.00**. Before confirming, check the four amounts on the left.

| Register field | Expected amount |
| --- | ---: |
| Pay By Cash | USD 10.00 |
| Pay By Other | USD 20.00 |
| Tendered | USD 30.00 |
| Change | USD 0.00 |

![Other Payments tab showing PAYARC Reader with the balance of USD 20.00 and zero change](/images/payarc-reader/split.webp)

## Complete the payment

1. Select **Confirm Payment & Generate Invoice** once, or **Confirm Payment** if invoicing is disabled.
2. POS creates a pending order and sends only the card portion. Check for **USD 30.00** on a card-only sale. For the split sale shown below, check for **USD 20.00**.
3. Ask the customer to check the credit amount on the PAX terminal and follow its prompts. Keep the Connect app open while POS checks the result.

![PAYARC payment window for the USD 20.00 card portion](/images/payarc-reader/payment-request.webp)

## Check the result and receipt

Keep the payment window open. If the result is delayed, choose **Check status** on the same order. Wait for **Payment successful**. The register updates the order and drawer after verification. Compare the payment reference with the sale in **Orders → Order History**.

![PAYARC confirmation with the payment reference and Print receipt button](/images/payarc-reader/payment-approved.webp)

Choose **Close** to return to POS after the payment succeeds.

With **Point of Sale → Settings → General → POS Invoice Option** enabled, POS sends the receipt to the configured printer. Use **Print receipt** for another copy. Disabling this setting skips automatic printing and hides the reprint button in this window.

If printing fails after approval, use **Order History** to print the invoice. If the payment result is unclear, [check the existing payment](./recovery.md) before collecting anything else.
