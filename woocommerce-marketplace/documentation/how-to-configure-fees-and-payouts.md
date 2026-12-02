---
title: How to Configure Marketplace Commissions & Vendor Payouts
source: https://wpdoc.webkul.com/woocommerce-marketplace/documentation/how-to-configure-fees-and-payouts.html
---

# How to Configure Marketplace Commissions & Vendor Payouts

Set up how the marketplace collects its commission share on vendor sales and how sellers withdraw their earnings.

<a class="doc-image-link" href="./assets/seller-commission.webp"><img src="./assets/seller-commission.webp" alt="Marketplace Commission and Payout Settings" /></a>

## 1. Set Default Commission Rules

1. Go to **Marketplace → Settings → General** in WordPress Admin.
2. Under **Default Commission**, enter your global rate using a fixed amount (`$`), a percentage (`%`), or both (`$ + %`).
3. Under **Deduct Discount From**, choose whether customer coupons deduct from **Both Vendor Total Amount and Admin Commission Amount**, **Vendor Total Amount**, or **Admin Commission Amount**.
4. Save your changes. To override the rate for an individual seller, see [Vendor Management & Product Assignment](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-management-and-product-assignment.html).

## 2. Configure Vendor Withdrawal Rules

1. Go to **Marketplace → Settings → Withdrawal**.
2. Turn on **Enable Withdrawal** and set the **Withdrawal Limit (Minimum In $)** (for example, `50`).
3. Select the **Withdrawal Type** (`Manual` or automatic) and enable the **Withdrawal Methods** sellers can use (Bank Transfer, PayPal, UPI).
4. Optionally configure fixed or percentage **Withdrawal Charges** per method and save.

## 3. Process Vendor Payouts

1. Open **Marketplace → Vendors Payout** in WordPress Admin to view payable withdrawals, unpaid balances, and **Total Commission Earned**.
2. Filter pending requests by vendor, status, or withdrawal ID.
3. Select one or more pending requests and run **Mark as Paid** (or export records to CSV).

**Full Reference Guides:** [General Settings](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/configuration-general-settings.html) · [Withdrawal Settings](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/configuration-withdrawal.html) · [Vendors Payout Management](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-payout-management.html)
