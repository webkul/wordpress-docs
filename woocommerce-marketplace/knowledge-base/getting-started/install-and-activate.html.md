---
title: How do I install and activate the plugin?
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/getting-started/install-and-activate.html
---

# How do I install and activate the plugin?

Installing and activating the **[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)** requires uploading the plugin archive, generating your cryptographic license key, and validating it within your WordPress dashboard.

<a class="doc-image-link" href="./assets/license-wizard.webp"><img src="./assets/license-wizard.webp" alt="Webkul Marketplace License Activation Wizard" /></a>

## Step 1: Install the Plugin Archive

1. In WordPress Admin, navigate to **Plugins → Add New Plugin**.
2. Click **Upload Plugin** at the top of the page.
3. Click **Browse / Choose File**, select the plugin `.zip` archive downloaded from your Webkul or CodeCanyon account, and click **Install Now**.
4. Once the upload finishes, click **Activate Plugin**.

## Step 2: Generate & Activate Your License Key

Webkul utilizes a secure, cryptographic licensing system that requires generating a site-specific license key:

1. **Generate Cryptographic Key:** Sign in to the official [Webkul License Validator Portal](https://license.aureuserp.com/) using your Webkul Order ID or Envato Purchase Code. Register your site domain and copy your generated cryptographic license key.
2. **Access Activation Menu:** In your WordPress Admin sidebar, navigate to **Webkul WC Addons → Marketplace**.
3. **Validate License:** Paste your generated cryptographic license key into the **License Key** field and click **Validate / Save Changes**.

Once validated, the status updates to **Active** and unlocks the complete Marketplace administration menu.

## Step 3: Flush WordPress Permalinks (Required)

Immediately following activation, configure WordPress permalinks to ensure seller storefronts and vendor dashboard routes resolve cleanly:

1. Navigate to **Settings → Permalinks** in WordPress Admin.
2. Under **Common Settings**, select **Post name**.
3. Click **Save Changes** at the bottom of the page.

::: tip Troubleshooting Activation
If your key does not validate or you encounter an error, consult our [License activation failed guide](../troubleshooting/license-activation-failed.html) or review the comprehensive [License Management & Activation Guide](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/admin-license.html).
:::

**Related:** [Requirements](./requirements.html) · [Find your purchase code](./find-your-purchase-code.html) · [Update permalinks](./update-permalinks.html) · [License Management & Activation](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/admin-license.html)
