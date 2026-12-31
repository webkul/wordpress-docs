---
title: Store and card machine
keywords: ["Connect Teya Account", "Cloud communication", "Integrated mode", "Refresh Card Machines", "Save Selection", "serial number"]
---

# Store and card machine

After [saving the gateway settings](./gateway.md), connect the merchant account. Choose one Teya store for this site and one default card machine. Cashiers can select other machines from that store.

## Prepare the card machine

Connect the machine to the internet and check that it belongs to the merchant’s store. Have the manager enable the setting that lets the register send amounts directly to the machine.

- If the machine shows **Menu → POS integrations**, enter the manager PIN when prompted and turn on **Integrated mode**. See [Teya’s card machine instructions](https://docs.teya.com/poslink/develop/connect-terminal).
- On machines with **Settings → POS integrations → External ePOS integrations**, turn on **Cloud communication** for pay-at-counter use.

In this mode, start the sale at the register. Entering the amount separately on the machine can leave the POS without a record of the payment.

## Open the reader list

Go to **Point of Sale → Settings → Payment**. Find **Teya POSLink** and select **Manage Teya Stores/Card Machines**. You can also follow the same link under **Teya Connection** in the gateway settings.

If WordPress asks you to activate the license, [complete activation](./installation.md#activate-the-teya-license) and reopen the page.

## Connect your Teya account

1. Under **Connection**, check **Status**. For a new setup, it shows **Not connected**.
2. Select **Connect Teya Account**. On Teya’s sign-in page, use the merchant email that has access to the store and approve the connection.
3. When you return to WordPress, look for **Connected** and the **Store & Card Machine** section.

## Pair a store and card machine

1. Open **Store** and select the location that owns the machines used here.
2. Open **Card Machine**. Match the name and serial number to the machine at your main counter. If the machine was just added, select **Refresh Card Machines**.
3. Select **Save Selection** and wait for **Teya selection saved.** Reopen the page and confirm both fields still show your choices.

For example, River Market uses **Front counter** as its default. A second cashier can [choose Service desk](./register.md#select-the-card-machine-at-the-register) without changing that default. Next, [check outlet payments](./outlets.md).

## Reconnect or disconnect

If Teya asks you to sign in again, select **Reconnect Teya Account** and verify the store and machine after you return.

To change merchants, finish all current payments first. Select **Disconnect Teya** and confirm. This clears the account connection, store and default machine. Connect the new account, save both selections and have each cashier recheck the machine at their register.
