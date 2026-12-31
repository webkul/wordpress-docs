---
title: Outlet payments
keywords: ["Additional Payment Option", "Update Outlet", "outlet access"]
---

# Outlet payments

The outlet controls whether the cashier can take **Teya POSLink** payments. The [Teya store](./readers.md) controls which machines the cashier can choose.

## Open the cashier’s outlet

When the plugin first adds Teya POSLink to the POS payment list, it also adds the method to existing outlets. Review each outlet before taking payments, especially if you created an outlet after installation.

Go to **Point of Sale → Outlets**. Find the outlet assigned to your cashier and choose **Edit**. If you still need to create an outlet, follow the [POS outlet and user guide](https://wpdoc.webkul.com/pos-for-woocommerce/woocommerce-pos/outlets-users.html).

## Enable Teya POSLink at an outlet

1. On **General**, check that **Select Status** is **Active**.
2. Open **Additional Payment Option**. If **Teya POSLink** is missing from the current selections, choose it. Keep the other methods you need.
3. Select **Update Outlet**. Reopen the outlet to confirm that the selection was saved.
4. Ask the cashier to reload POS, [check the card machine](./register.md) and confirm Teya appears under **Other Payments** on the pay screen.

## Choose where to take payments

| To change… | Use this setting |
| --- | --- |
| Whether an outlet offers Teya | **Additional Payment Option** in the outlet |
| Which method starts selected on the pay screen | **Default Gateway** in [Gateway settings](./gateway.md) |
| The default card machine | **Card Machine** under [Store & Card Machine](./readers.md#pair-a-store-and-card-machine) |
| The machine for a single register | **Teya** in the [POS header](./register.md) |

To stop offering Teya at one outlet, finish any open payment, remove **Teya POSLink** from that outlet’s **Additional Payment Option** and select **Update Outlet**. Reload the affected registers.
