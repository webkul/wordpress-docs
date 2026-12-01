---
title: "How does split checkout work for multi-vendor carts?"
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/orders-fulfilment/split-checkout-multi-vendor.html
---

# How does split checkout work for multi-vendor carts?

In a multi-vendor marketplace, shoppers can browse products from dozens of independent merchants and add items from multiple sellers into a single, unified shopping basket.

<a class="doc-image-link" href="./assets/customer-cart-overview.webp"><img src="./assets/customer-cart-overview.webp" alt="WooCommerce Multi-Vendor Cart Overview with Grouped Seller Products" /></a>

## The Multi-Vendor Cart Experience

The marketplace engine coordinates items from different merchants into a seamless customer journey:

### 1. Vendor Attribution in Cart & Drawer
Whenever an item is added to the cart, the slide-over mini-cart drawer and the dedicated `/cart/` page display clear vendor attribution:
- Each product line item displays a prominent **"Sold by: [Vendor Name]"** label linking directly to the seller's storefront.
- Items are visually grouped by seller, giving the buyer immediate clarity on dispatch origin and expected fulfillment packages.

### 2. Transparent Multi-Vendor Shipping & Taxes
Because sellers may operate in different physical locations and configure their own shipping methods (Flat Rate, Free Shipping, Store Pickup):
- Shipping rates and taxes are calculated specifically per vendor package.
- The checkout page displays itemized shipping options for each vendor package, allowing buyers to select different shipping methods for different sellers if desired.

### 3. Unified Customer Payment
Rather than requiring the customer to complete separate payment transactions for each seller:
- The customer makes a **single payment transaction** covering the combined order total via any enabled payment gateway (Credit Card, Stripe, PayPal, Cash on Delivery).
- WooCommerce records the parent order under WooCommerce → Orders.

### 4. Automated Vendor Sub-Order Splitting
Immediately after the unified payment completes, the marketplace engine splits the parent transaction into independent **vendor sub-orders**:
- **Isolated Vendor Dashboards:** Each vendor sees only the products, line items, and shipping charges belonging to their shop under their **Seller Dashboard → Orders**.
- **Privacy Protection:** Vendors cannot view items purchased from rival sellers, nor can they access personal customer data unrelated to their fulfillment package.
- **Independent Fulfillment & Tracking:** Each vendor can print invoices, update fulfillment statuses, and add parcel tracking numbers independently without impacting other merchants in the order.

::: tip Extending to Dedicated Checkout
For marketplaces that prefer customers to purchase from only one seller at a time or require split cart payment gateways, explore Webkul's [WooCommerce Marketplace Split Cart](https://store.webkul.com/woocommerce-multi-vendor-split-cart.html) add-on.
:::

**Related:** [Multi-Vendor Cart Customer Guide](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/customer-multi-vendor-cart.html) · [Store Pickup Verification](./store-pickup-verification.html) · [Commission Basics](https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/vendors/commission-basics.html)
