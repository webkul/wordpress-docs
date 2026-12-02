---
title: "How does Vacation Mode affect vendor products and cart checkout?"
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/vendors/vacation-mode-checkout.html
---

# How does Vacation Mode affect vendor products and cart checkout?

When sellers go on holiday, travel, or temporarily pause fulfillment operations, enabling **Vacation Mode** protects their shop reputation by notifying buyers and preventing unfulfillable orders.

<a class="doc-image-link" href="./assets/vendor-vacation-overview.webp"><img src="./assets/vendor-vacation-overview.webp" alt="Seller Vacation Mode Dashboard Overview" /></a>

## How Vendors Enable Vacation Mode

Sellers manage their vacation settings directly from the vendor panel under **Seller Dashboard → Vacation**:

1. **Vacation Type:** Choose **Instant Vacation** (store closes immediately) or schedule a future **Date Range** (from a specified start date to an end date).
2. **Custom Vacation Notice:** Enter a personalized message displayed to customers (e.g., *"We are closed for inventory restocking until Dec 10th. Orders placed prior to this date are being processed normally."*).
3. **Turn Off Vacation:** When returning early, the vendor can toggle the status back to **Closed** or click **Resume Store** to restore immediate purchasing.

## Impact on Storefront, Products & Checkout

Enabling Vacation Mode automatically triggers safeguards across the customer shopping journey:

### 1. Storefront Notice Banner
A prominent alert banner displays at the top of the vendor's profile page and public storefront, broadcasting the seller's custom holiday message and expected reopening date.

### 2. "Add to Cart" Controls Disabled
On all individual Product Detail Pages (PDPs) belonging to that seller:
- The standard **Add to Cart** button is disabled or replaced with an informational holiday notice.
- Shoppers can still browse product images, read specifications, and view reviews (maintaining valuable SEO search index rankings), but cannot initiate new purchases.

### 3. Cart Checkout Protection
If a customer added items to their shopping cart before the vendor enabled Vacation Mode:
- When the buyer opens their cart or proceeds to checkout, the marketplace detects that the vendor is currently on holiday.
- An alert notifies the customer that the vendor's items cannot be ordered currently, prompting them to remove the holiday item or purchase only from available active merchants.

### 4. Automatic Store Reopening
If the vendor configured a scheduled end date, the system automatically turns off Vacation Mode at `23:59:59` on the selected date. The alert banner vanishes, and "Add to Cart" buttons are instantly restored without requiring manual intervention.

::: tip Admin Global Overrides
Marketplace administrators can review all vendor vacation schedules, configure default holiday button labels, or turn off vacation mode on behalf of a vendor under **Marketplace → Vacation Settings**.
:::

**Related:** [Vacation Mode Vendor Guide](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-vacation.html) · [Admin Vacation Settings](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/admin-vacation-setting.html) · [Commission Basics](./commission-basics.html)
