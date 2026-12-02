---
title: How to Find Your Purchase Code
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/getting-started/find-your-purchase-code.html
---

# How to Find Your Purchase Code

Locate your **Envato / CodeCanyon Purchase Code** or **Webkul Store Order ID** so you can register your purchase of **[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)** on the License Validator Portal and activate the plugin.

<a class="doc-image-link" href="./assets/license-account-envato-details.webp"><img src="./assets/license-account-envato-details.webp" alt="License Portal Verification Using Envato Username and Purchase Code" /></a>

## 1. Purchased on Envato / CodeCanyon

1. Sign in to your **CodeCanyon** account and open **Downloads**.
2. Find **WooCommerce Multi-Vendor Marketplace** and click **Download → License certificate & purchase code** (PDF or `.txt` file).
3. Copy your **36-character Item Purchase Code** (formatted like `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`) along with your **Envato Username**.

## 2. Purchased on the Webkul Store

1. Check your Webkul Store order confirmation email, or sign in at **store.webkul.com → My Account → My Orders**.
2. Copy your **Order ID** (for example, `#123456`) and note the **email address** used at checkout.

<a class="doc-image-link" href="./assets/license-account-webkul-details.webp"><img src="./assets/license-account-webkul-details.webp" alt="License Portal Verification Using Webkul Store Order ID and Email" /></a>

## 3. Generate Your WordPress License Key

1. Open [license.aureuserp.com/register](https://license.aureuserp.com/register) and choose **Envato** or **Webkul Store**.
2. Enter your purchase details, verify your email with the OTP, and assign your domain (`Production` or `Development / Staging`).
3. Copy the generated cryptographic **License Key** and paste it under **Webkul WC Addons → Marketplace** (or **Marketplace → Settings**) in WordPress Admin.

::: warning Do Not Paste the Raw Envato Purchase Code in WordPress
WordPress Admin requires the **cryptographic License Key** generated on `license.aureuserp.com`. Pasting the raw 36-character Envato purchase code directly in WP Admin triggers an *"Invalid License Key"* error.
:::

**Related:** [Install & activate](./install-and-activate.html) · [License activation fails](../troubleshooting/license-activation-failed.html) · [License Management & Activation](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/admin-license.html)
