---
title: Marketplace menu is missing after activation
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/troubleshooting/marketplace-menu-missing.html
---

# Marketplace menu is missing after activation

If you have activated the plugin but do not see the primary **Marketplace** menu item in your WordPress admin sidebar, the software is awaiting cryptographic license validation or requires a dependency verification.

<a class="doc-image-link" href="./assets/marketplace-license-approved.webp"><img src="./assets/marketplace-license-approved.webp" alt="Approved Marketplace License and Unlocked Marketplace Admin Menu" /></a>

## Step-by-Step Resolution

### 1. Confirm Plugin & WooCommerce Dependencies
1. In WordPress Admin, navigate to **Plugins → Installed Plugins**.
2. Confirm that **WooCommerce** is installed and actively running.
3. Confirm that **[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)** is active.

### 2. Complete License Validation Under Webkul WC Addons
The standalone **Marketplace** sidebar menu is deliberately withheld until license verification succeeds:
1. Look for the top-level **Webkul WC Addons** menu in your WordPress admin sidebar.
2. Click **Webkul WC Addons → Marketplace**.
3. Enter your cryptographic license key generated from the [License Validator Portal](https://license.aureuserp.com/) and click **Validate / Save Changes**.
4. Once the green **Active** badge is displayed, refresh your browser. The primary **Marketplace** menu will now appear in the admin navigation bar.

### 3. Clear Admin & Object Caching
If the menu remains hidden after activation:
- Clear your local browser cache or perform a hard refresh (`Ctrl + Shift + R` or `Cmd + Shift + R`).
- If using persistent object cache (Redis, Memcached) or server-level caching plugins, flush the object cache.
- Deactivate and immediately reactivate the **[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)** plugin.

### 4. Verify User Role Permissions
Ensure you are logged in with an account having the **Administrator** role. Custom admin roles may lack the `manage_woocommerce` or `manage_options` capabilities required to register and display the marketplace menus.

::: tip Still Encountering Issues?
If license validation fails or returns an error message, see our [License activation failed guide](./license-activation-failed.html) or [submit a support ticket](https://webkul.uvdesk.com/).
:::

**Related:** [License activation failed](./license-activation-failed.html) · [Install & activate](../getting-started/install-and-activate.html) · [License Management & Activation Guide](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/admin-license.html)
