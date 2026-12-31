---
title: Take a payment
keywords: ["Cash", "split payment", "invoice", "receipt", "card", "tendered", "signature", "merchant copy"]
---

# Take a payment

Start with an open drawer and [check the HIT station in the header](./register.md). These examples show the same **NZD 30.00** sale paid in two different ways. The screenshots use simulated payment responses.

## Add the product and choose Pay

On **Home**, search for a product or click its tile. In this example, select one **T-Shirt**. Check the customer, quantity and **Grand Total** in the cart on the right. Select **Pay** at the bottom.

![Windcave register showing the T-Shirt in the cart with a grand total of NZD 30.00 and the Pay button](/images/windcave-reader/cart.webp)

## Pay the full amount by card

Open **Other Payments** on the right. Select **Windcave Reader** below the totals on the left and enter **30.00** on the keypad. Check **Pay By Cash** is zero and **Pay By Other** matches the full **Payable Amount**. Continue to [Complete the payment](#complete-the-payment).

![Windcave Reader selected for the full NZD 30.00 with no cash tendered](/images/windcave-reader/card.webp)

## Split the sale between cash and card

For a split sale, start on **Cash Payment**. Collect **NZD 10.00** and enter **10.00** on the keypad. Check **Pay By Cash** on the left. The amount tendered is still below the total.

![Cash Payment tab with NZD 10.00 entered toward the NZD 30.00 sale](/images/windcave-reader/cash.webp)

Switch to **Other Payments**. Select the **Windcave Reader** tile below the totals and enter the remaining **20.00**. Before confirming, check the four amounts on the left.

| Register field | Expected amount |
| --- | ---: |
| Pay By Cash | NZD 10.00 |
| Pay By Other | NZD 20.00 |
| Tendered | NZD 30.00 |
| Change | NZD 0.00 |

![Other Payments tab showing Windcave Reader with the balance of NZD 20.00 and zero change](/images/windcave-reader/split.webp)

## Complete the payment

1. Select **Confirm Payment & Generate Invoice** once, or **Confirm Payment** if invoicing is disabled.
2. POS creates a pending order and sends only the card portion. Check for **NZD 30.00** on a card-only sale. For the split sale shown below, check for **NZD 20.00**.
3. Ask the customer to check the amount and follow the terminal instructions. Watch the register for prompts that need a cashier response.

![Windcave payment window for the NZD 20.00 card portion](/images/windcave-reader/payment-request.webp)

## Respond to a signature request

If Windcave requests a signature, choose **Print merchant copy**. Collect the customer’s signature and compare it as required by your store. Choose **Yes, signature matches** only after verification. Choose **No, reject signature** if it does not match. If the slip is missing, stop and check the printer before approving anything.

![Windcave signature request with Print merchant copy and signature decision buttons](/images/windcave-reader/signature.webp)

## Check the result and receipt

Keep the payment window open. If the result is delayed, choose **Check status** on the same order. Wait for **Payment successful**. The register updates the order and drawer after verification. Compare the payment reference with the sale in **Orders → Order History**.

![Windcave confirmation with the payment reference and Print receipt button](/images/windcave-reader/payment-approved.webp)

Choose **Close** to return to POS after the payment succeeds.

With **Point of Sale → Settings → General → POS Invoice Option** enabled, POS sends the receipt to the configured printer. Use **Print receipt** for another copy. Disabling this setting skips automatic printing and hides the reprint button in this window. Use **Print terminal receipt** separately for the Windcave slip when it is available.

If printing fails after approval, use **Order History** to print the invoice. If the payment result is unclear, [check the existing payment](./recovery.md) before collecting anything else.
