---
title: "Which payout gateways are supported for seller disbursement?"
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/billing-support/supported-payout-gateways.html
---

# Which payout gateways are supported for seller disbursement?

The **[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)** provides built-in support for flexible payment disbursement methods, allowing administrators to pay sellers across different countries, currencies, and banking systems.

<a class="doc-image-link" href="./assets/withdrawal-settings.webp"><img src="./assets/withdrawal-settings.webp" alt="Admin Configuration - Supported Seller Withdrawal Payment Methods" /></a>

Marketplace administrators enable and configure approved payout gateways from **Marketplace → Settings → Withdrawal**.

## Supported Payout Methods

### 1. PayPal
- **How It Works:** Administrators disburse earnings directly to the vendor's registered PayPal account email.
- **Vendor Requirements:** The seller enters their verified PayPal email under **Seller Dashboard → Settings → Payment**.
- **Admin Processing:** Can be executed manually via PayPal mass payments/direct transfer or processed automatically when an integrated PayPal gateway extension is active.

### 2. Direct Bank Transfer (Wire / ACH / SEPA / NEFT)
- **How It Works:** Funds are transferred directly to the seller's commercial bank account.
- **Vendor Requirements:** The seller provides complete banking credentials:
  - **Account Holder Name**
  - **Bank Account Number / IBAN**
  - **Bank Name & Branch Address**
  - **Routing Number / Sort Code / IFSC / SWIFT / BIC**
- **Admin Processing:** Admins initiate the bank transfer through their institutional business banking portal, then record the transaction reference number in the marketplace ledger to mark the payout as **Paid**.

### 3. UPI (Unified Payments Interface)
- **How It Works:** Popular for marketplaces operating in India and Southeast Asian regions, enabling real-time mobile disbursements.
- **Vendor Requirements:** The seller enters their valid UPI Virtual Payment Address (e.g., `merchant@upi` or `seller@bank`).
- **Admin Processing:** Instant mobile or corporate banking transfer directly to the merchant's verified UPI ID.

## Payout Charges & Transaction Fees

Administrators can choose how banking and payment processing costs are distributed:
- **Admin Absorbed:** The marketplace pays all gateway fees; the vendor receives the exact requested withdrawal amount.
- **Vendor Deducted:** Admins can configure a fixed withdrawal charge (e.g., `$2.00` per withdrawal) or percentage fee (e.g., `1.5%`) under Withdrawal Settings to offset third-party bank wire or PayPal transaction fees.

::: tip Payout Request Statuses
Every withdrawal request advances through a transparent state lifecycle: **Pending** (submitted by vendor) → **Processing** (under review by admin) → **Paid** (disbursed with reference code) or **Rejected** (refunded to vendor balance with explanation).
:::

**Related:** [Withdrawal Settings Configuration](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/configuration-withdrawal.html) · [Why is a vendor unable to request a payout?](./vendor-withdrawal-issues.html) · [Vendor Payout Management](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-payout-management.html)
