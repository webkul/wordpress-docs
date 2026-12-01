---
title: How are commissions handled?
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/vendors/commission-basics.html
---

# How are commissions handled?

Marketplace commissions define how revenue from customer sales is split between the marketplace store owner (admin) and the vendor who supplied the product.

<a class="doc-image-link" href="./assets/seller-commission.webp"><img src="./assets/seller-commission.webp" alt="Marketplace Admin Commission Configuration Settings" /></a>

## Dual Commission Structure

The plugin features a versatile **Dual Commission Structure** that allows marketplace administrators to combine flat fees and percentage fees into a single formula:

$$\text{Admin Commission} = \text{Fixed Fee } (\$) + (\text{Product Price} \times \text{Percentage Rate } \%)$$

$$\text{Vendor Total} = \text{Product Price} - \text{Admin Commission}$$

### Commission Examples

- **Percentage Only (`$0 + 20%`)**:
  - Item Price: **$100**
  - Admin Commission: **$20**
  - Vendor Receives: **$80**
- **Fixed Fee + Percentage (`$2 + 10%`)**:
  - Item Price: **$100**
  - Admin Commission: **$12** ($2 flat + $10 percentage)
  - Vendor Receives: **$88**

Admins can set a global default rate under **Marketplace → Settings → General Settings → Default Commission** or configure individual per-vendor custom commission rates in the Vendor Management screen.

## Deduct Discount Options

When buyers apply coupons or promotional store discounts during checkout, the marketplace admin configures how that discount cost is distributed via **Deduct Discount From**:

1. **Both Vendor Total and Admin Commission:**
   - The discount is absorbed proportionately by both the vendor's earnings and the admin's commission based on their effective revenue split.
2. **Vendor Total Only:**
   - The full coupon or promotional discount is deducted exclusively from the vendor's earnings.
   - The admin commission remains completely untouched.
3. **Admin Commission Only:**
   - The entire discount amount is absorbed solely by the admin's commission share.
   - The vendor receives their standard unreduced product earnings.

## Order Status & Payout Eligibility

Commission entries are calculated upon order placement, but funds only become eligible for vendor disbursement once the order achieves the **Completed** status.

- **Pending / Processing Orders:** Commission and vendor earnings appear in the transaction ledger as provisional balances.
- **Completed Orders:** Earnings are credited to the vendor's active balance and become available for withdrawal requests once the minimum threshold is met.
- **Cancelled / Refunded Orders:** Commission records and pending vendor totals are automatically reversed or adjusted.

::: tip Extending Commission Rules
For advanced tier-based commissions, category-specific rates, or quantity volume pricing, explore the [Webkul WooCommerce Marketplace Advanced Commission](https://store.webkul.com/woocommerce-multi-vendor-commission.html) extension.
:::

**Related:** [Default Commission Configuration](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/configuration-general-settings.html#default-commission) · [Vendor Payouts](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-payout-management.html) · [How vendors register](./how-vendors-register.html)
