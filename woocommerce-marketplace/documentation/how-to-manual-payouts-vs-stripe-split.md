---
title: Manual Vendor Payouts vs. Automated Stripe Split Payments
source: https://wpdoc.webkul.com/woocommerce-marketplace/documentation/how-to-manual-payouts-vs-stripe-split.html
---

# Manual Vendor Payouts vs. Automated Stripe Split Payments

Understand when vendor earnings are settled manually by the store admin in the core plugin versus split automatically at checkout using the Stripe add-on—and how commissions, withdrawal charges, and payment gateway fees are handled in each model.

<a class="doc-image-link" href="./assets/vendors-payout-management.webp"><img src="./assets/vendors-payout-management.webp" alt="Vendors Payout Management Ledger in WordPress Admin" /></a>

## Option 1: Core Vendor Payouts (Included in Core Plugin)

Out of the box, customer payments at checkout are captured in the **store admin's WooCommerce payment gateway** (such as Bank Transfer, Stripe, PayPal, or Cash on Delivery). Once an order is **Completed**, the vendor's net earnings (`(Product Total + Eligible Shipping + Eligible Tax) − Admin Commission`) move into their withdrawable balance.

1. Under **Marketplace → Settings → Withdrawal**, turn on **Enable Withdrawal**, set a minimum **Withdrawal Limit**, choose **Withdrawal Type** (`Manual` or `Automatic`), and enable **Bank Transfer**, **PayPal**, or **UPI**.
2. Vendors add their payout credentials in the seller dashboard and submit withdrawal requests (or automatic payouts queue on the last day of each month).
3. Under **Marketplace → Vendors Payout**, the admin sends the actual transfer externally via bank, PayPal, or UPI, then clicks **Pay Now** or bulk **Mark as Paid** to mark the request **Paid** in the marketplace ledger.

### How Fees Are Handled in Core Payouts

- **Marketplace Commission:** Set globally under **Marketplace → Settings → General → Default Commission** using a fixed amount (`$`), percentage (`%`), or combined (`$ + %`) rule (with optional per-vendor overrides under **Marketplace → Vendors**).
- **Withdrawal Charges (Optional Payout Fees):** Under **Marketplace → Settings → Withdrawal → Withdrawal Charges**, you can configure a **Fixed (`$`) + Percentage (`%`)** fee per payout method (for example, `$0.30 + 2.9%` on PayPal, `$0 + 2%` on Bank Transfer, or `$0 + 1%` on UPI) to offset transfer costs. When set, the fee is deducted from the vendor's payout and logged as a `wd-charge-` debit transaction; leave it at `$0 + 0%` if the admin absorbs payout costs.
- **Checkout Gateway Fees:** Standard payment processing fees for capturing the customer's order are charged by your WooCommerce checkout gateway to the **store admin's merchant account**.

## Option 2: Automated Stripe Split Payments (Paid Add-on Required)

Real-time split payments at checkout are **not** included in the core plugin alone—they require Webkul's **[Multi Vendor Stripe Plugin for WooCommerce](https://store.webkul.com/woocommerce-multi-vendor-stripe-payment.html)** add-on (**Stripe Connect**, supporting Standard Connect accounts, WooCommerce HPOS, and Cart/Checkout blocks).

### How the Stripe Connect Workflow Works

1. **Admin Configuration (`WooCommerce → Settings → Payments`):**
   - Enable **Credit Card (Stripe Connect)** and select **Test** or **Live** mode.
   - Enter your Stripe **Publishable Key**, **Secret Key**, and Stripe Connect **Client ID** (`Test client_id` or `Live client_id`) with your Stripe Connect redirect URL registered in the Stripe Dashboard.
   - Choose your **Sale Method** (*Authorize Only* or *Authorize & Capture*) and **Stripe Charge Type** (**Separate Transfer**, **Direct Charge**, or **Destination Charge**).
2. **Seller Onboarding (`Seller Profile → Payment Information`):**
   - Each vendor clicks **Connect With Stripe**, signs in, and clicks **Authorize Access To This Account** via Stripe OAuth.
   - Once authorized, the seller sees **Connected successfully** and can monitor real-time transactions, payout status, and refunds under **My Account → Stripe Dashboard**.
3. **Automatic Split at Checkout:**
   - Shoppers pay securely by card (Visa, Mastercard, American Express, Discover) using tokenized card details and 3D Secure support—no raw card data is stored on the server.
   - Stripe automatically splits the payment between the marketplace admin's commission and each seller's connected Stripe account, eliminating manual withdrawal queues.
4. **Auto Refunds & Transfer Reversals:**
   - Admins can issue automated refunds via **WooCommerce → Orders → Refund via Stripe Connect** or reverse transfers under **Marketplace → Sellers → Transaction → Reverse Stripe Transfer**, and sellers can trigger refunds from **Order History**.

### How Fees Are Handled in Stripe Split Payments

- **Marketplace Commission (Platform / Application Fee):** Uses your configured marketplace commission rules (global **Default Commission** or per-vendor overrides). At checkout, Stripe Connect automatically deducts the admin's commission as the platform/application fee before or when routing funds to the seller.
- **No Core Withdrawal Charges:** Because seller earnings are disbursed automatically through Stripe Connect rather than queued through **Marketplace → Vendors Payout**, core **Withdrawal Charges** (`wd-charge-` fees for Bank, PayPal, or UPI) do **not** apply.
- **Stripe Processing Fees (Depends on Charge Type):** Standard Stripe card processing fees apply per Stripe's regional pricing, and which account pays them depends on your selected **Stripe Charge Type**:
  - **Separate Transfer:** The customer payment is captured on the **platform (admin) Stripe account** first (supporting multi-vendor carts), so Stripe processing fees are charged to the platform account before transfers are sent to connected sellers.
  - **Destination Charge:** The charge is created on the **platform Stripe account**, and Stripe automatically transfers the seller's share minus the admin's application fee (commission); Stripe processing fees are borne by the platform account.
  - **Direct Charge:** The charge is created directly on the **connected seller's Stripe account** (the seller acts as the merchant of record and bears Stripe processing fees), while Stripe collects the marketplace admin's commission as an application fee.

::: tip Regional Requirement for Separate Charges & Transfers
When using **Separate Transfer** (which supports 3D Secure), Stripe requires the platform account and connected seller accounts to follow Stripe's same-region rules (supported regions include the US, Europe, Australia, Brazil, Canada, Japan, Malaysia, New Zealand, and Singapore).
:::

## Quick Comparison

| Feature | Core Vendor Payouts (`Vendors Payout`) | Automated Stripe Split Payments |
| :--- | :--- | :--- |
| **Plugin Requirement** | Included in core **[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)** | Requires **[Multi Vendor Stripe Plugin](https://store.webkul.com/woocommerce-multi-vendor-stripe-payment.html)** add-on |
| **Checkout Payment Capture** | Full order total goes to Admin's WooCommerce gateway | Split automatically at checkout via Stripe Connect (Standard Connect) |
| **Marketplace Commission** | Calculated on order completion (`Default Commission` / vendor override) | Deducted automatically at checkout as Stripe platform/application fee |
| **Withdrawal / Payout Charges** | Optional fixed (`$`) + percentage (`%`) fee per method (`wd-charge-`), or `$0` if admin absorbs | Not applicable (no manual/scheduled withdrawal queue) |
| **Gateway Processing Fees** | Charged by checkout gateway to Admin's merchant account | Charged by Stripe per regional rates (platform bears fees on **Separate Transfer** / **Destination Charge**; seller bears fees on **Direct Charge**) |
| **Supported Disbursement Channels** | Bank Transfer, PayPal, UPI (executed externally, settled in ledger) | Connected Vendor Stripe accounts |
| **Refunds & Reversals** | Manual ledger tracking and refunds | Automated **Refund via Stripe Connect** and **Reverse Stripe Transfer** |
| **Admin Action Required** | Review withdrawal requests and click **Pay Now** / **Mark as Paid** | Configure Stripe API/Connect keys and charge type; payouts split automatically |

**Full Reference Guides:** [How to Configure Marketplace Commissions & Payouts](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/how-to-configure-fees-and-payouts.html) · [Withdrawal Settings](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/configuration-withdrawal.html) · [Vendors Payout Management](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-payout-management.html) · [Supported Payout Gateways](https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/billing-support/supported-payout-gateways.html) · [WooCommerce Marketplace Stripe Connect Guide](https://webkul.com/blog/wordpress-woocommerce-marketplace-stripe-connect/)
