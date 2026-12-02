---
title: How to Fulfill Store Pickup with OTP
source: https://wpdoc.webkul.com/woocommerce-marketplace/documentation/how-to-verify-store-pickup-otp.html
---

# How to Fulfill Store Pickup with OTP

Allow customers to collect orders at a vendor's physical store and verify handover with a 6-digit one-time password (OTP).

<a class="doc-image-link" href="./assets/vendor-store-pickup-verification-box.webp"><img src="./assets/vendor-store-pickup-verification-box.webp" alt="Vendor Store Pickup OTP Verification Box" /></a>

## 1. Enable Store Pickup (Admin)

1. Go to **Marketplace → Settings → Store Pickup** and enable Store Pickup globally, along with OTP verification and code expiry rules.
2. Add the **Store Pickup** (`wkmp_store_pickup`) shipping method to your WooCommerce shipping zones.
3. Ensure vendors have their physical street address saved under **Store Edit** (`/seller/vendor-profile/`), as that address is shown as the collection point.

## 2. Verify Customer OTP at Handover (Vendor / Staff)

1. In the Seller Dashboard, go to **Store Pickup → Store Pickup Orders** (`/seller/store-pickup/`) and click **View** on a **Processing** order.
2. Scroll to the **Pickup verification** panel under **Order Status** and click **Send code** to email a 6-digit PIN to the buyer's billing email.
3. Ask the customer for the 6-digit PIN from their email, enter it into the verification box, and click **Verify code**.
4. Once the pickup status switches to **Picked up**, change the order **Status** to **Completed** and click **Save**.

::: tip Completion Guardrail
Unverified Store Pickup orders cannot be saved as **Completed** until the customer's OTP code is verified.
:::

**Full Reference Guides:** [Admin Store Pickup Settings](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/store-pickup-settings.html) · [Vendor Store Pickup Management](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-store-pickup.html)
