---
title: Outlet payments
keywords: ["Additional Payment Option", "PAYARC Readers", "Edit Outlet", "Update Outlet"]
---

# Outlet payments

After [setting up the PAX terminal](./readers.md), give the cashier’s outlet access to **PAYARC Reader** and the device. The **Default payment** checkbox on the gateway only controls which method appears first.

## Open the cashier’s outlet

In WordPress, go to **Point of Sale → Outlets**. Find the outlet assigned to the cashier. In the example, this is **River Market**. Hover over its name and click **Edit**.

![Outlet List showing Edit under River Market and PAYARC Reader in Payment Methods](/images/payarc-reader/outlets.webp)

## Enable PAYARC Reader

Stay on the **General** tab. Under **Edit Outlet**, check that **Select Status** is **Active**. Click inside **Additional Payment Option** and select **PAYARC Reader**. Leave any other methods the outlet needs selected.

![Edit Outlet with PAYARC Reader highlighted in the Additional Payment Option list](/images/payarc-reader/payment-option.webp)

## Assign the PAX terminal

Open **PAYARC Readers (Sandbox)**. Select **Front counter**. Match the last digits to the serial number on the PAX terminal. If the outlet has a second device, you can select it here too. The example also assigns **Service desk**.

![Open PAYARC Readers list on the General tab of the River Market outlet](/images/payarc-reader/choose-reader.webp)

## Save and check the outlet

Check the green selections in both fields. Click **Update Outlet** at the bottom right. Reopen **Edit** to confirm the selections were saved, then reload POS and [check the device at the register](./register.md).

![PAYARC Reader and the assigned reader names selected above Update Outlet](/images/payarc-reader/outlet.webp)

If a reader is missing, check its status in [Manage readers](./readers.md) and the account selected in [Gateway and test mode](./gateway.md). When switching to production, repeat the assignment under **PAYARC Readers (Live)**.

## Move a reader to another outlet

Finish any payment in progress. Edit the original outlet, click the **×** beside the reader and choose **Update Outlet**. Edit the destination outlet, select **PAYARC Reader** and the reader, then save. Reload POS at both outlets.
