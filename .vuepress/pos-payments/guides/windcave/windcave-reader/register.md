---
title: Cashier setup
keywords: ["POS login", "Opening Drawer Amount", "Select", "Deselect", "Refresh", "Selected"]
---

# Cashier setup

Before a shift, check that the manager has [assigned Windcave Reader and the HIT station to your outlet](./outlets.md). Reload the register if the manager just changed the settings.

## Sign in to the register

Open the store’s POS address, usually the store URL followed by **/pos/**. Your manager can check **Point of Sale → Settings → Endpoints → POS Endpoint** if the address is different. Enter your cashier username or email address and password, then select **Login**.

![Point of Sale System login screen with the cashier sign-in fields](/images/windcave-reader/login.webp)

## Open the cash drawer

When prompted, count the cash already in the drawer. Enter the amount in **Opening Drawer Amount**, add an **Opening Drawer Note** if needed and select **Okay**. The example starts with **NZD 100.00**. This is the opening balance, separate from the next sale.

![Opening drawer amount dialog over the Windcave register with a starting balance of 100](/images/windcave-reader/drawer.webp)

## Find Windcave on the Home screen

On **Home**, look in the top bar to the right of the product search box. Click **Windcave** to view the readers for your outlet. When a device is already active, its name appears below **Windcave**.

![Full POS Home screen with Windcave and Front counter in the top bar](/images/windcave-reader/home.webp)

## Select the HIT station

Confirm the environment in the top right of the reader window. POS selects the first free station automatically. Match the station ID to your lane. **Assigned** means the station is available to select. Check the terminal separately because POS does not test the connection while the station is idle.

Find **Front counter**. If it already shows **Selected**, you can continue. Otherwise, click **Select** on that row.

![Windcave readers window with the Select button for Front counter](/images/windcave-reader/connect.webp)

Wait for **Selected** beside the correct device, then click **Done**. Check that **Front counter** appears in the header before you [take a payment](./checkout.md).

![Front counter marked Selected in the Windcave window with Done at the bottom right](/images/windcave-reader/reader-selected.webp)

## Switch readers or refresh the list

Finish any open payment first. Open **Windcave** and use **Select** beside another available reader. **Deselect** clears the choice in this browser tab. The manager’s reader registration and outlet assignment stay in place.

Choose **Refresh** to check availability again. If the reader is busy, wait for the current sale to finish. If the header or reader is missing, [check the outlet and gateway](./troubleshooting.md).
