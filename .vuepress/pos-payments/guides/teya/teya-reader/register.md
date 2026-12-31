---
title: Cashier setup
keywords: ["POS login", "Opening Drawer Amount", "register", "switch reader", "serial number"]
---

<script setup>
import TeyaExample from '@source/TeyaExample.vue'
</script>

# Cashier setup

At the start of each shift, check that you are signed in at the correct outlet and that your register points to the machine beside you.

## Sign in to the register

Open your store’s POS address, usually the store URL followed by **/pos/**. Enter your cashier username or email and password, then select **Login**. Your manager can find the store’s address under **Point of Sale → Settings → Endpoints → POS Endpoint**.

![POS login page with username or email address, password and Login button](/images/teya-reader/login.webp)

## Open the cash drawer

If the opening drawer window appears, count the cash already in the drawer. Enter it in **Opening Drawer Amount**, add an **Opening Drawer Note** if needed and select **Okay**. Keep this opening balance separate from the first customer’s payment.

## Select the card machine at the register

1. On **Home**, look for **Teya** followed by a machine name in the header. A browser with no saved selection starts with the manager’s default.
2. Click **Teya**. Compare the serial number under each machine name with the number on the device at your counter.
3. Select the matching row. The list closes and the header shows your selection. Check the name before you [take a payment](./checkout.md).

<TeyaExample />

## Switch readers or refresh the list

Finish the current payment before changing machines. Open **Teya** and select another row. Your browser remembers the choice for this register. Other registers keep their own selections.

If the machine is missing, ask a manager to select **Refresh Card Machines** in [Store & Card Machine](./readers.md#pair-a-store-and-card-machine) and verify the chosen store. Reopen the list at the register. If the entire payment option is missing, [check outlet access](./outlets.md).
