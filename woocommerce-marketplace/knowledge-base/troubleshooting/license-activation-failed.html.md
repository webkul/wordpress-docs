---
title: License activation fails
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/troubleshooting/license-activation-failed.html
---

# License activation fails

When submitting your license key under **Webkul WC Addons → Marketplace**, validation may fail due to an invalid key format, domain registration limits, or server network restrictions.

<a class="doc-image-link" href="./assets/license-domain-configuration.webp"><img src="./assets/license-domain-configuration.webp" alt="License Validator Domain Configuration and Unlink Inactive Domain" /></a>

## Common Causes & Fixes

### 1. Key Type Mismatch: Cryptographic Key vs Raw Purchase Code
- **The Issue:** Entering the raw 36-character Envato Purchase Code (`xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`) or raw Webkul Order ID directly into WordPress will cause activation to fail.
- **The Fix:** You must generate a cryptographic license key:
  1. Go to the [Webkul License Validator Portal](https://license.aureuserp.com/).
  2. Register or sign in using your Order ID or Envato credentials.
  3. Generate the cryptographic key string specifically for your domain.
  4. Paste the generated key into **Webkul WC Addons → Marketplace**.

### 2. Domain Limit Exceeded (Max 2 Domains)
- **The Issue:** A single license covers a maximum of **2 domains** (1 Live Production site + 1 Staging/Dev site). Attempting to activate on a third domain triggers a domain limit rejection.
- **The Fix:**
  1. Sign in to the [License Validator Portal](https://license.aureuserp.com/).
  2. Open the **Licenses** tab and locate your active purchase record.
  3. Review the currently linked domains.
  4. Click **Unlink** on the inactive or old development domain.
  5. Return to your WordPress admin and retry license activation.

### 3. Server Firewall or Outbound Port 443 Blocked
- **The Issue:** Your WordPress server must communicate via secure HTTPS with `license.aureuserp.com` to verify the key. If your hosting provider or local firewall blocks outbound port 443 requests, the activation request times out with a cURL error (e.g., `cURL error 28: Operation timed out`).
- **The Fix:**
  - Verify your server can reach Webkul's license server via terminal: `curl -I https://license.aureuserp.com`.
  - Whitelist the domain `license.aureuserp.com` and ensure outbound TCP port **443** is permitted in your server firewall (UFW, iptables, AWS Security Groups).

### 4. Whitespace or Incomplete Copy
Ensure no accidental leading or trailing space characters were copied along with your key string. Click directly inside the field, select all (`Ctrl+A` or `Cmd+A`), and paste the clean key.

::: tip Submitting a Support Ticket
If validation still fails after verifying these 4 points, [open a ticket](https://webkul.uvdesk.com/) with our technical support team. Include your purchase code, the exact error code or message displayed, and your site domain.
:::

**Related:** [Install & activate](../getting-started/install-and-activate.html) · [Marketplace menu missing](./marketplace-menu-missing.html) · [License Management & Activation Guide](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/admin-license.html)
