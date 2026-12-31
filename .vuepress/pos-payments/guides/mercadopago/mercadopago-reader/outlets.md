---
title: Outlet payments
keywords: ["Additional Payment Option", "Mercado Pago Point readers", "Edit Outlet", "Update Outlet"]
---

# Outlet payments

After [setting up the Point terminal](./readers.md), give the cashier’s outlet access to **Mercado Pago Point** and the device. The **Default payment** checkbox on the gateway only controls which method appears first.

## Open the cashier’s outlet

In WordPress, go to **Point of Sale → Outlets**. Find the outlet assigned to the cashier. In the example, this is **River Market**. Hover over its name and click **Edit**.

![Outlet List showing Edit under River Market and Mercado Pago Point in Payment Methods](/images/mercadopago-reader/outlets.webp)

## Enable Mercado Pago Point

Stay on the **General** tab. Under **Edit Outlet**, check that **Select Status** is **Active**. Click inside **Additional Payment Option** and select **Mercado Pago Point**. Leave any other methods the outlet needs selected.

![Edit Outlet with Mercado Pago Point highlighted in the Additional Payment Option list](/images/mercadopago-reader/payment-option.webp)

## Assign the Point terminal

Open **Mercado Pago Point readers (Sandbox)**. Select **Front counter**. For the test sale, choose the virtual reader ending in **X0000001**. In Live, choose a Point terminal with PDV enabled.

![Open Mercado Pago Point readers list on the General tab of the River Market outlet](/images/mercadopago-reader/choose-reader.webp)

## Save and check the outlet

Check the green selections in both fields. Click **Update Outlet** at the bottom right. Reopen **Edit** to confirm the selections were saved, then reload POS and [check the device at the register](./register.md).

![Mercado Pago Point and the assigned reader names selected above Update Outlet](/images/mercadopago-reader/outlet.webp)

If a reader is missing, check its status in [Manage readers](./readers.md) and the account selected in [Gateway and test mode](./gateway.md). When switching to production, repeat the assignment under **Mercado Pago Point readers (Live)**.

## Move a reader to another outlet

Finish any payment in progress. Edit the original outlet, click the **×** beside the reader and choose **Update Outlet**. Edit the destination outlet, select **Mercado Pago Point** and the reader, then save. Reload POS at both outlets.
