---
title: How Mixed-Vendor Cart Shipping Works
source: https://wpdoc.webkul.com/woocommerce-marketplace/documentation/how-to-mixed-vendor-cart-shipping.html
---

# How Mixed-Vendor Cart Shipping Works

When a customer adds products from multiple sellers into a single cart, WooCommerce groups items into **separate shipping packages per vendor**, calculates each seller's eligible shipping options for the customer's address, and sums the selected rates in **Order summary → Delivery**.

<a class="doc-image-link" href="./assets/mixed-vendor-checkout-shipping.webp"><img src="./assets/mixed-vendor-checkout-shipping.webp" alt="Mixed-Vendor Checkout Displaying Per-Vendor Shipping Options and Combined Delivery Total" /></a>

## Are Additional Add-ons Required?

**No.** Per-vendor shipping calculations and mixed-vendor cart totals work out of the box in core **[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)** using native WooCommerce shipping zones and **Marketplace → Settings → General → Applicable Shipping Methods**:

- **Vendor Shipping Method:** Each vendor's own shipping zones and rates apply to their items at checkout. (If the cart mixes **Admin + Vendor** products, WooCommerce combines the Admin shipping rate and Vendor shipping rates automatically.)
- **Admin Shipping Method:** Global WooCommerce shipping rates configured by the store admin apply across all products.

## Can Vendors Offer Multiple Flat-Rate Shipping Options?

**Yes.** Inside any shipping zone under **Shippings → Edit Zone** (`/seller/vendor-shippings/{zone_id}/`), a vendor can click **Add shipping method** multiple times to add more than one **Flat rate** method alongside **Free shipping** and **Store Pickup** (for example, *Standard Flat Rate* at `$8.00` and *Express Flat Rate* at `$15.00`), as well as formula-based rates (`[qty]`, `[cost]`, `[fee]`) and shipping-class costs.

<a class="doc-image-link" href="./assets/vendor-multiple-flat-rate-shipping.webp"><img src="./assets/vendor-multiple-flat-rate-shipping.webp" alt="Vendor Shipping Zone Configured with Multiple Flat Rate Methods" /></a>

## Practical Checkout Calculation Examples

### Example 1: Two Vendors with Different Shipping Methods (Verified on Checkout)
Suppose a shopper in New York (`10001`, US) buys from two sellers in one cart:
- **Copperleaf Kitchen** (*Acacia Serving Board × 2* — `$88.00`): Offers **Free shipping** (`$0.00`).
- **Lumen Beauty** (*Jade Facial Roller × 1* — `$22.00`): Offers **Standard Flat Rate** (`$8.00`) and **Express Flat Rate** (`$15.00`).

If the customer selects **Free shipping** for *Copperleaf Kitchen* and **Express Flat Rate** for *Lumen Beauty*:
- **Subtotal:** `$88.00 + $22.00 = $110.00`
- **Combined Delivery:** `$0.00 + $15.00 = $15.00`
- **Order Total:** `$125.00`

### Example 2: Two Vendors Both Charging Flat Rates
If **Vendor A** charges `$8.00` flat rate and **Vendor B** charges `$12.00` flat rate for the buyer's zone:
- Checkout displays two shipping sections (**Shipping: Vendor A** at `$8.00` and **Shipping: Vendor B** at `$12.00`).
- **Combined Delivery:** `$8.00 + $12.00 = $20.00` added to the cart subtotal.

## How Shipping Appears in Vendor Orders & Earnings

After the customer completes the unified payment, WooCommerce splits the parent order into independent **vendor sub-orders**:

- **Vendor Order Details (`/seller/vendor-orders/{order_id}/`):** Each vendor sees only their own purchased items along with their package's **Shipping** line (for example, `Shipping: $15.00 via Express Flat Rate`).
- **Vendor Payout & Earnings (`Marketplace → Vendors Payout`):** **Shipping** is tracked in its own dedicated column (both in the payout table and CSV export) and factored into the seller's net payout formula:
  `Net Vendor Payout = (Product Total + Eligible Shipping + Eligible Tax) − Admin Commission`.

**Full Reference Guides:** [Vendor Shipping Zone Management](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-shipping-zone-management.html) · [Multi-Vendor Cart](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/customer-multi-vendor-cart.html) · [General Settings – Applicable Shipping Methods](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/configuration-general-settings.html#applicable-shipping-methods) · [Vendors Payout Management](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-payout-management.html)
