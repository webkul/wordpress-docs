---
title: "How does Store Pickup verification work with pickup codes?"
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/orders-fulfilment/store-pickup-verification.html
---

# How does Store Pickup verification work with pickup codes?

The **Store Pickup** feature allows buyers to order products online from local sellers and pick them up directly at a physical store or warehouse location, bypassing delivery fees.

<a class="doc-image-link" href="./assets/vendor-store-pickup-verification-box.webp"><img src="./assets/vendor-store-pickup-verification-box.webp" alt="Vendor Store Pickup Verification Box with OTP Verification Code" /></a>

To prevent fraudulent order collections or accidental order completion, the marketplace includes a cryptographic **Pickup Verification Code** guardrail.

## How the 6-Digit Pickup Verification Flow Operates

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Customer / Buyer
    actor Staff as Store Staff / Vendor
    participant System as Marketplace Engine
    
    Customer->>System: Places Store Pickup order at checkout
    System-->>Customer: Order Confirmation Email
    Customer->>Staff: Arrives at retail desk to collect items
    Staff->>System: Clicks "Send Code" in Order Dashboard
    System-->>Customer: Dispatches 6-Digit Verification OTP via email
    Customer->>Staff: Shares 6-digit OTP code in person
    Staff->>System: Inputs OTP in Verification Box & clicks "Verify OTP"
    System-->>Staff: Order marked Verified (Audit trail recorded)
    Staff->>System: Updates order status to Completed
```

### 1. Order Placement with Store Pickup
During checkout, the buyer selects **Store Pickup** as their shipping method. The order is received and assigned to the respective vendor in the **Processing** status.

### 2. Physical Collection & Code Generation
When the buyer arrives at the retail store to collect their package:
1. The vendor or authorized store staff opens the order in their dashboard (**Seller Dashboard → Orders** or **Store Pickup Orders**).
2. The staff member clicks the **Send code** button inside the **Pickup Verification Box**.
3. The marketplace automatically dispatches an instant email to the customer containing a unique **6-digit alphanumeric OTP**.
4. A live countdown timer starts, based on the **Code Expiry** duration (e.g., 15 minutes) set by the administrator.

### 3. OTP Verification at the Desk
1. The customer reads the 6-digit code received on their mobile phone to the store cashier or clerk.
2. The staff member enters the code into the verification input field and clicks **Verify OTP**.
3. Once validated, the verification box displays a green confirmation status.

### 4. Completed Order Guardrail
The marketplace enforces a mandatory security check on order status changes:
- If a vendor or administrator attempts to change the order status to **Completed** before verifying the pickup code, the system blocks the action and displays an error: *"Verify the pickup code before completing this order."*
- Upon successful verification, the system records an immutable audit log in the order history: *"Store pickup verified by [Staff/Vendor Name] on [Date/Time]."*

::: tip Delegating Pickup Access to Staff
Vendors can allow cashiers and warehouse assistants to verify pickup orders without sharing master account passwords by creating staff accounts with the **Orders** permission.
:::

**Related:** [Admin Store Pickup Guide](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/admin-store-pickup.html) · [Vendor Staff Management](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/vendor-staff.html) · [Multi-Vendor Cart](./split-checkout-multi-vendor.html)
