---
title: "How do vendors manage staff members and permissions?"
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/vendors/vendor-staff-permissions.html
---

# How do vendors manage staff members and permissions?

As vendor operations expand, business owners need to delegate daily store tasks—such as inventory updating, order dispatch, or customer communication—without sharing their master login password.

<a class="doc-image-link" href="./assets/vendor-staff-overview.webp"><img src="./assets/vendor-staff-overview.webp" alt="Vendor Staff Management Dashboard Overview" /></a>

The **Vendor Staff** feature allows sellers to create dedicated sub-user accounts with individualized permissions tailored to each team member's role.

## Adding a Staff Member

Vendors can invite team assistants directly from their seller panel:

1. Log in to the **Seller Dashboard**.
2. Navigate to the **Vendor Staff** menu.
3. Click **Add Staff** to open the staff creation form.
4. Fill in the team member's details:
   - **First Name & Last Name**
   - **Username** (used for system login)
   - **Email Address** (where login invitations and verification notifications are dispatched)
   - **Password** (or generate a secure temporary password)

## Assigning Granular Permissions

Below the profile details, vendors configure specific permission toggles for that assistant:

| Section | Granular Actions Available |
|---|---|
| **Products** | View Products, Add New Products, Edit Existing Products, Delete Products |
| **Orders** | View Orders, Update Order Status, Verify Store Pickup Codes |
| **Inventory** | View Stock Balances, Update Product Quantities |
| **Communication / Queries** | View Customer Messages, Reply to Inquiry Threads |
| **Store Profile** | View Store Settings, Edit Shop Banners and Bio |

Staff members only see menu options in their seller dashboard that match their assigned permissions. For instance, a warehouse fulfillment assistant granted only **Orders** cannot modify product pricing or access financial payout reports.

## Admin Master Whitelist Governance

To prevent vendors from delegating sensitive marketplace capabilities (such as altering financial payout accounts or modifying commission structures):

- The marketplace administrator configures a **Master Capability Whitelist** under **Marketplace → Settings → Staffs**.
- If the administrator disables a capability globally (e.g., *Delete Products*), no vendor can delegate that capability to any staff member, even if the vendor attempts to enable it.
- Administrators can also set a **Maximum Staff Limit** per vendor to prevent database bloat.

::: tip Independent Audit Trail
When a staff member performs an action—such as verifying a store pickup code or updating parcel shipping information—the system logs the staff member's individual name in the order history for accountability.
:::

**Related:** [Vendor Staff Seller Guide](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-staff.html) · [Admin Staff Settings](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/admin-staff-setting.html) · [Store Pickup Verification](https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/orders-fulfilment/store-pickup-verification.html)
