---
title: Cashier setup
keywords: ["POS login", "Opening Drawer Amount", "Select", "Disconnect", "Refresh", "Selected"]
---

# Cashier setup

Before a shift, check that the manager has [assigned Mercado Pago Point and the Point terminal to your outlet](./outlets.md). Reload the register if the manager just changed the settings.

## Sign in to the register

Open the store’s POS address, usually the store URL followed by **/pos/**. Your manager can check **Point of Sale → Settings → Endpoints → POS Endpoint** if the address is different. Enter your cashier username or email address and password, then select **Login**.

![Point of Sale System login screen with the cashier sign-in fields](/images/mercadopago-reader/login.webp)

## Open the cash drawer

When prompted, count the cash already in the drawer. Enter the amount in **Opening Drawer Amount**, add an **Opening Drawer Note** if needed and select **Okay**. The example starts with **ARS 100.00**. This is the opening balance, separate from the next sale.

![Opening drawer amount dialog over the Mercado Pago register with a starting balance of 100](/images/mercadopago-reader/drawer.webp)

## Find Mercado Pago on the Home screen

On **Home**, look in the top bar to the right of the product search box. Click **Mercado Pago** to view the readers for your outlet. When a device is already active, its name appears below **Mercado Pago**.

![Full POS Home screen with Mercado Pago and Front counter in the top bar](/images/mercadopago-reader/home.webp)

## Select the Point terminal

Confirm the environment in the top right of the reader window. In Sandbox, choose the virtual terminal. In Live, **Linked** means the terminal belongs to this seller and is in PDV mode. Check that the physical terminal has an internet connection too.

Find **Front counter**. If it already shows **Selected**, you can continue. Otherwise, click **Select** on that row.

![Mercado Pago readers window with the Select button for Front counter](/images/mercadopago-reader/connect.webp)

Wait for **Selected** beside the correct device, then click **Done**. Check that **Front counter** appears in the header before you [take a payment](./checkout.md).

![Front counter marked Selected in the Mercado Pago window with Done at the bottom right](/images/mercadopago-reader/reader-selected.webp)

## Switch readers or refresh the list

Finish any open payment first. Open **Mercado Pago** and use **Select** beside another available reader. **Disconnect** clears the choice in this browser tab. The manager’s reader registration and outlet assignment stay in place.

Choose **Refresh** to check availability again. If the reader is busy, wait for the current sale to finish. If the header or reader is missing, [check the outlet and gateway](./troubleshooting.md).
