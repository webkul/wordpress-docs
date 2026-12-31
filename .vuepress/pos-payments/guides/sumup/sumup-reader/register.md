---
title: Cashier setup
keywords: ["POS login", "Opening Drawer Amount", "Connect", "Disconnect", "Refresh", "Connected"]
---

# Cashier setup

Before a shift, check that the manager has [assigned SumUp Reader and the Solo to your outlet](./outlets.md). Reload the register if the manager just changed the settings.

## Sign in to the register

Open the store’s POS address, usually the store URL followed by **/pos/**. Your manager can check **Point of Sale → Settings → Endpoints → POS Endpoint** if the address is different. Enter your cashier username or email address and password, then select **Login**.

![Point of Sale System login screen with the cashier sign-in fields](/images/sumup-reader/login.webp)

## Open the cash drawer

When prompted, count the cash already in the drawer. Enter the amount in **Opening Drawer Amount**, add an **Opening Drawer Note** if needed and select **Okay**. The example starts with **EUR 100.00**. This is the opening balance, separate from the next sale.

![Opening drawer amount dialog over the SumUp register with a starting balance of 100](/images/sumup-reader/drawer.webp)

## Find SumUp on the Home screen

On **Home**, look in the top bar to the right of the product search box. Click **SumUp** to view the readers for your outlet. When a device is already active, its name appears below **SumUp**.

![Full POS Home screen with SumUp and Front counter in the top bar](/images/sumup-reader/home.webp)

## Connect the Solo

Confirm the environment in the top right of the reader window. POS checks the first available Solo automatically. Compare the reader ID with the one shown on the SumUp reader list. **Online** identifies a reader you can connect to.

Find **Front counter**. If it already shows **Connected**, you can continue. Otherwise, click **Connect** on that row.

![SumUp readers window with the Connect button for Front counter](/images/sumup-reader/connect.webp)

Wait for **Connected** beside the correct device, then click **Done**. Check that **Front counter** appears in the header before you [take a payment](./checkout.md).

![Front counter marked Connected in the SumUp window with Done at the bottom right](/images/sumup-reader/reader-selected.webp)

## Switch readers or refresh the list

Finish any open payment first. Open **SumUp** and use **Connect** beside another available reader. **Disconnect** clears the choice in this browser tab. The manager’s reader registration and outlet assignment stay in place.

Choose **Refresh** to check availability again. If the reader is busy, wait for the current sale to finish. If the header or reader is missing, [check the outlet and gateway](./troubleshooting.md).
