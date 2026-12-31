---
title: Register a Windcave station
keywords: ["Windcave HIT terminal", "Add New Reader", "device", "Register a Station"]
---

# Register a Windcave station

## Open the reader list

Open **Point of Sale → Settings → Payment**. Hover over **Windcave Reader** and choose **Manage Windcave readers**. Check the environment before you add a device. If prompted to connect an account, complete [gateway setup](./gateway.md) first.

![Point of Sale payment methods with Manage Windcave readers under Windcave Reader](/images/windcave-reader/methods.webp)

On **Windcave Readers**, check the account and **Sandbox** or **Live** label above the table. Hover over a reader name to see its actions. Use **Add New Reader** on this screen to open the device form.

![Windcave reader list showing the Front counter device, its identifier and available actions](/images/windcave-reader/readers.webp)

## Match the station to the lane

Windcave provisions the hardware. Register the corresponding station and lane in WordPress so cashiers can find the right counter.

1. Choose **Add New Reader**.
2. Enter a **Reader Name** such as *Front counter*.
3. Enter the **HIT Station ID** supplied for the selected environment.
4. Enter the **HIT Device ID** for the POS lane at this station. Each ID accepts up to 32 letters and digits.
5. Select **Create Reader**. Compare the saved station and device IDs to the Windcave setup.

![Create Reader form mapping Front counter to the HIT station and device IDs](/images/windcave-reader/add-reader.webp)

## Check a saved station

A station can only be registered once for this account. **Remove from POS** clears the local registration. To move an existing station, update the [outlet assignment](./outlets.md).

The POS does not poll idle stations for connectivity. Confirm that the terminal and any required controller are online with a UAT transaction.

## Edit a reader

On the reader list, hover over **Front counter** and choose **Edit**. Check the identifier and update **Reader Name**. Check the **HIT Device ID** against the lane before saving any changes. Select **Save Changes**. Check the updated row, then reload the register to see the new name.

![Edit Reader screen showing the HIT station details and Save Changes](/images/windcave-reader/edit-reader.webp)

Once the device is ready, [enable it at an outlet](./outlets.md).
