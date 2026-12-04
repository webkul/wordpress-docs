---
title: General Settings
source: https://wpdoc.webkul.com/medical-prescription/documentation/configuration-general.html
---

# General Settings

The **General** tab holds the master switch and the core rules for how prescriptions are collected. Configure it from:

<a class="doc-image-link" href="./assets/admin-config-general.webp"><img src="./assets/admin-config-general.webp" alt="WooCommerce Prescription General configuration settings screen" /></a>

**WooCommerce Prescription → Configuration → General**

::: info Master Switch
All storefront behaviour depends on the **Enable Medical Prescription Attachment** toggle below. If prescriptions aren't showing anywhere, check this first.
:::

---

## General Settings Summary

| Setting | Default | Purpose |
| --- | --- | --- |
| **Enable Medical Prescription Attachment** | Off | Master on/off switch for labels, upload boxes, and enforcement |
| **Allowed Categories** | Empty | Categories whose products automatically require a prescription |
| **Enable Multiple Files Upload** | Enabled | Allow more than one file per prescription |
| **Number of Files Allowed** | `1` | Maximum files per upload (`1–10`) when multiple files are enabled |
| **Allowed Prescription File Formats** | All selected | Accepted types (`.jpg`/`.jpeg`, `.png`, `.pdf`, `.doc`/`.docx`), max **10 MB** each |
| **Enable Attach Later (Logged‑in Customers)** | Off | Let logged‑in shoppers order now and upload later from My Account |
| **Enable Re‑Upload If Rejected** | Off | Let customers submit a new file after an admin rejection |
| **Enable Order Notes on Status Change** | Off | Log every prescription status change as a WooCommerce order note |

---

## Settings

### Enable Medical Prescription Attachment
The master on/off switch for the entire module. When off, no labels, upload boxes, or enforcement appear on the storefront.

- **Default:** Off — turn this on after installation.

---

### Allowed Categories
Select one or more product categories whose products should **automatically require a prescription**. The rule is applied when a product is saved.

::: warning Empty does *not* mean "all products"
Leaving this empty does **not** gate every product. With no categories selected, only products you've individually marked *Prescription required* are gated. See [Product & Category Setup](https://wpdoc.webkul.com/medical-prescription/documentation/product-setup.html).
:::

---

### Enable Multiple Files Upload
Allow customers to attach **more than one file** as a single prescription (for example, a multi‑page script).

- **Default:** Enabled.

### Number of Files Allowed
The maximum number of files a customer may upload when *Multiple Files Upload* is on. Accepts **1–10**.

- **Default:** `1`. Only applies when *Multiple Files Upload* is enabled.

---

### Allowed Prescription File Formats
Choose which file types customers may submit. Only the selected formats appear in the file picker, and they're validated both in the browser **and** on the server.

| Format group | Extensions |
| --- | --- |
| Image (JPG) | `.jpg`, `.jpeg` |
| Image (PNG) | `.png` |
| PDF | `.pdf` |
| Document | `.doc`, `.docx` |

::: info Format & File Size Rules
At least one format must stay selected. **Default:** all formats allowed. Maximum file size is **10 MB** per file.
:::

---

### Enable Attach Later (Logged‑in Customers)
Let **logged‑in** customers place a gated order *without* uploading first, then attach the prescription afterwards from **My Account**. The order is held with an *Attachment Pending* status until they do.

- **Default:** Off. See [Attach Later & Re‑Upload](https://wpdoc.webkul.com/medical-prescription/documentation/attach-later-reupload.html).

### Enable Re‑Upload If Rejected
When a prescription is rejected by an admin, allow the customer to submit a **new** file instead of being stuck.

- **Default:** Off.

---

### Enable Order Notes on Status Change
Add a WooCommerce **order note** every time a prescription's status changes (uploaded, approved, rejected). This gives you a full audit trail on the order.

::: tip Recommended for Compliance
**Default:** Off. Enable this for compliance and record‑keeping so every status transition is timestamped in the order activity panel.
:::

---

## Recommended starting point

For a typical pharmacy:

1. **Enable Medical Prescription Attachment** — On.
2. **Allowed Categories** — select your Rx categories (e.g. *Prescription Medicines*).
3. **Allowed File Formats** — keep JPG, PNG, PDF (drop DOC if you only want scans/photos).
4. **Enable Order Notes on Status Change** — On (audit trail).
5. **Attach Later** and **Re‑upload if rejected** — On, for a smoother customer experience.

Then set where things appear in [Labels & Display](https://wpdoc.webkul.com/medical-prescription/documentation/configuration-labels-display.html).
