---
title: "Why is a vendor unable to request a payout/withdrawal?"
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/billing-support/vendor-withdrawal-issues.html
---

# Why is a vendor unable to request a payout/withdrawal?

In the **[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)**, sellers request disbursements of their accumulated earnings through their vendor dashboard.

<a class="doc-image-link" href="./assets/vendor-withdrawal-dashboard.webp"><img src="./assets/vendor-withdrawal-dashboard.webp" alt="Seller Withdrawal Dashboard and Payout Request Management Overview" /></a>

If a vendor finds the **Request Withdrawal** button disabled or cannot submit a payout request, review the common causes below.

## Common Causes & Fixes

### 1. Minimum Withdrawal Threshold Not Met
- **The Cause:** The marketplace administrator sets a minimum withdrawal limit (e.g., `$50.00` or `$100.00`) under **Marketplace → Settings → Withdrawal**. If a vendor's available withdrawable balance is lower than this minimum threshold, the request button remains disabled.
- **The Fix:** The seller must accumulate additional completed sales until their net balance matches or exceeds the configured minimum limit. Admins can review or adjust this limit in the Withdrawal settings.

### 2. Orders Not in "Completed" Status
- **The Cause:** Funds from customer purchases are only transferred to a vendor's active, withdrawable balance once an order reaches the **Completed** status.
  - While an order is **Processing**, **On Hold**, or **Pending Payment**, the earnings appear in the transaction ledger as provisional or pending funds.
- **The Fix:** Once the customer receives their order and the vendor (or admin) marks the order status as **Completed**, the corresponding net earnings immediately unlock for withdrawal.

### 3. Existing Withdrawal Request Pending Approval
- **The Cause:** To maintain strict ledger reconciliation and prevent accidental duplicate disbursements, the marketplace permits only **one active pending withdrawal request** per vendor at a time.
- **The Fix:** If the vendor has already submitted a payout request that is awaiting admin review or banking transfer clearance, they cannot submit another request until the current one is either **Approved & Paid** or **Cancelled / Rejected** by the administrator.

### 4. Payout Gateway Account Not Configured
- **The Cause:** The vendor has not configured their payment disbursement credentials.
- **The Fix:** The seller must navigate to **Seller Dashboard → Settings → Payment**:
  - For **PayPal**: Enter a valid PayPal account email address.
  - For **Bank Transfer**: Provide Account Number, Bank Name, Routing/IFSC/SWIFT Code, and Account Holder Name.
  - For **UPI**: Enter a valid UPI Virtual Payment Address (VPA).

### 5. Maximum Withdrawal Limit Exceeded
If the admin configured a maximum withdrawal cap per request, the vendor cannot submit a request exceeding that amount in a single withdrawal. They should adjust the request amount to fit within the allowed range.

::: tip Admin Ledger Audit
Administrators can inspect any vendor's real-time financial ledger, pending balance, and payout history under **Marketplace → Transactions** and **Marketplace → Payouts**.
:::

**Related:** [Vendor Payout Management Guide](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-payout-management.html) · [Supported Payout Gateways](./supported-payout-gateways.html) · [Commission Basics](https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/vendors/commission-basics.html)
