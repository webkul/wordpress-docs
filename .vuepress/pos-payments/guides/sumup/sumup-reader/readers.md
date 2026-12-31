---
title: Pair a SumUp Solo
keywords: ["SumUp Solo", "Add New Reader", "device", "Pair a Solo"]
---

# Pair a SumUp Solo

## Open the reader list

Open **Point of Sale → Settings → Payment**. Hover over **SumUp Reader** and choose **Manage SumUp readers**. Check the environment before you add a device. If prompted to connect an account, complete [gateway setup](./gateway.md) first.

![Point of Sale payment methods with Manage SumUp readers under SumUp Reader](/images/sumup-reader/methods.webp)

On **SumUp Readers**, check the account and **Sandbox** or **Live** label above the table. Hover over a reader name to see its actions. Use **Add New Reader** on this screen to open the device form.

![SumUp reader list showing the Front counter device, its identifier and available actions](/images/sumup-reader/readers.webp)

## Use a reader you already paired

Choose **Refresh readers**. Match the **Reader ID** to the device at the counter. If it is already **Paired**, check its connection before assigning it to an outlet.

## Pair a new Solo

1. With the Solo connected to the internet and signed out, open **Connections → API → Connect**. Keep the temporary code on screen.
2. In WordPress, select **Add New Reader**. Enter a **Reader Name** such as *Front counter*.
3. Enter the **Pairing Code** from the Solo. It contains 6 to 16 letters and digits. Select **Pair Reader**.
4. Choose **Refresh readers** until the status changes from **Pairing** to **Paired**. If it shows **Expired**, request a fresh code on the device and repeat the pairing.

![Create Reader screen with the Solo name and Pairing Code field](/images/sumup-reader/add-reader.webp)

## Check the connection

Hover over the device and choose **Check connection**. Review **Connection** and **Last checked**. If the reader is offline, check its network and firmware, then check again.

**Unpair from SumUp** removes the pairing across the merchant account and affects other registers that use it. To change the device’s location, update the outlet assignment instead.

## Edit a reader

On the reader list, hover over **Front counter** and choose **Edit**. Check the identifier and update **Reader Name**. Use a name the cashier will recognize at the counter. Select **Save Changes**. Check the updated row, then reload the register to see the new name.

![Edit Reader screen showing the Solo details and Save Changes](/images/sumup-reader/edit-reader.webp)

Once the device is ready, [enable it at an outlet](./outlets.md).
