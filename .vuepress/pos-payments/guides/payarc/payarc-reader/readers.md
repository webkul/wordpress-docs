---
title: Register a PAX terminal
keywords: ["PAYARC Connect V3 PAX terminal", "Add New Reader", "device", "Register a PAX Terminal"]
---

# Register a PAX terminal

## Open the reader list

Open **Point of Sale → Settings → Payment**. Hover over **PAYARC Reader** and choose **Manage PAYARC readers**. Check the environment before you add a device. If prompted to connect an account, complete [gateway setup](./gateway.md) first.

![Point of Sale payment methods with Manage PAYARC readers under PAYARC Reader](/images/payarc-reader/methods.webp)

On **PAYARC Readers**, check the account and **Sandbox** or **Live** label above the table. Hover over a reader name to see its actions. Use **Add New Reader** on this screen to open the device form.

![PAYARC reader list showing the Front counter device, its identifier and available actions](/images/payarc-reader/readers.webp)

## Add the terminal by serial number

1. Confirm that PAYARC has registered the terminal for this merchant and environment. Open the Connect Test app for Sandbox.
2. Select **Add New Reader** and enter a **Reader Name** such as *Front counter*.
3. Copy the **10 digits** of the **PAX Serial Number** from the terminal. Keep any leading zeros. This number identifies the hardware and differs from the merchant ID.
4. Select **Create Reader**. If the serial is already registered, find the existing row and confirm its assignment.

![Create Reader screen with Front counter and a ten-digit PAX serial number](/images/payarc-reader/add-reader.webp)

## Check the connection

Hover over the reader and select **Check connection**. Review **Connection** and **Last checked**. If the result is offline or unconfirmed, check the PAX network and the Connect app before trying again.

**Remove from POS** clears the local registration only. For a move between counters, change the [outlet assignment](./outlets.md) and keep the registration.

## Edit a reader

On the reader list, hover over **Front counter** and choose **Edit**. Check the identifier and update **Reader Name**. Use a name the cashier will recognize at the counter. Select **Save Changes**. Check the updated row, then reload the register to see the new name.

![Edit Reader screen showing the PAX terminal details and Save Changes](/images/payarc-reader/edit-reader.webp)

Once the device is ready, [enable it at an outlet](./outlets.md).
