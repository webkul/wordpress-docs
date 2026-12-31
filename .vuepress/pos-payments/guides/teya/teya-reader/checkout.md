---
title: Take a payment
keywords: ["Other Payments", "cash", "split payment", "Pay By Other", "PIN", "Order Tip", "receipt"]
---

<script setup>
import TeyaExample from '@source/TeyaExample.vue'
</script>

# Take a payment

[Check the machine in the POS header](./register.md) before starting a sale. In this example, the customer buys one item for **€30.00**. Choose either a full card payment or a split payment.

## Add the product and choose Pay

On **Home**, search for the item or select its tile. Check the customer, quantity and **Grand Total** in the cart. Select **Pay**.

## Pay the full amount by card

Choose **Other Payments**, select **Teya POSLink** and enter **30.00**. Confirm that **Pay By Cash** is zero and **Pay By Other** matches the **Payable Amount**. Continue to [Complete the payment](#complete-the-payment).

## Split the sale between cash and card

1. Under **Cash Payment**, enter the cash you received, for example **10.00**.
2. Open **Other Payments** and choose **Teya POSLink**. Enter the remaining **20.00**.
3. Check **Pay By Cash** (€10.00), **Pay By Other** (€20.00), **Tendered** (€30.00) and **Change** (€0.00). The machine should request **€20.00** before any tip.

<TeyaExample checkout />

## Complete the payment

Select **Confirm Payment & Generate Invoice** once, or **Confirm Payment** if that is the button shown. Keep the register open. Ask the customer to verify the amount and follow the prompts on the machine.

| POS message | What to do |
| --- | --- |
| **Waiting for card…** | Ask the customer to present their card. If prompted, insert it. |
| **Choose tip on card machine** | Let the customer choose on the machine. |
| **Enter PIN on card machine** | Give the customer privacy to enter the PIN. |
| **Select application on card machine** or **Choose currency on card machine** | Ask the customer to make the selection on the device. |
| **Processing card…** or **Remove card** | Follow the device prompt and wait for the final payment result. |

If you see **Reconnecting to payment status...**, leave the order open and [check the original request](./recovery.md). A card removal prompt alone does not confirm payment.

## Where does the tip appear?

If the customer adds a tip on the machine, WooCommerce records it as an order fee. Look for **Order Tip** on the POS receipt. A €2.00 tip on the split sale raises the card charge to **€22.00** and the final total to **€32.00**. The cash stays at €10.00. Enter the tip only once, on the machine.

## Check the result and receipt

Wait for **Hooray! Payment Received Successfully**. POS updates the drawer and completes the WooCommerce order. Check the invoice and give the customer their receipt.

If printing fails, resync the order and print the existing invoice from [Orders → Order History](https://wpdoc.webkul.com/pos-for-woocommerce/woocommerce-pos/orders-drawers.html). A printer problem does not require another payment.
