---
title: Set up Point terminals
keywords: ["Mercado Pago Point terminal", "Add New Reader", "device", "Link Point Terminals"]
---

# Set up Point terminals

## Open the reader list

Open **Point of Sale → Settings → Payment**. Hover over **Mercado Pago Point** and choose **Manage Mercado Pago readers**. Check the environment before you add a device. If prompted to connect an account, complete [gateway setup](./gateway.md) first.

![Point of Sale payment methods with Manage Mercado Pago readers under Mercado Pago Point](/images/mercadopago-reader/methods.webp)

On **Mercado Pago Point Readers**, check the account and **Sandbox** or **Live** label above the table. Hover over a reader name to see its actions. Use **Add New Reader** on this screen to open the device form.

![Mercado Pago reader list showing the Front counter device, its identifier and available actions](/images/mercadopago-reader/readers.webp)

## Use the virtual terminal

Sandbox lists the virtual Point terminal **NEWLAND_N950__SBX0000001** automatically. Look for **Virtual terminal** in the **Point mode** column. The virtual reader needs no physical pairing code. Assign it to a test outlet and use the [Sandbox payment controls](./checkout.md) to try an approval, decline or expiry.

## Link a live Point terminal

1. In Mercado Pago, set up the store and a distinct point of sale for each physical terminal. Link the hardware to the correct seller.
2. With **Live** selected in WooCommerce, choose **Refresh readers** to import the seller’s terminals.
3. Find the device by **Reader ID**. If the row shows **PDV required**, choose **Enable PDV**.
4. Restart the terminal, then choose **Check mode**. Confirm **PDV enabled** before assigning it to the outlet.

## Restore a missing terminal

**Remove** hides the reader locally. To restore it, select **Add New Reader**, enter a **Reader Name** and its complete **Point terminal ID**, then choose **Add Reader**. If the row says **Missing from seller account**, check the seller and device link before refreshing.

![Create Reader form showing the complete virtual Point terminal ID and Add Reader button](/images/mercadopago-reader/add-reader.webp)

See [Mercado Pago terminal configuration](https://www.mercadopago.com.ar/developers/en/docs/mp-point/configure-terminal) for the provider steps.

## Edit a reader

On the reader list, hover over **Front counter** and choose **Edit**. Check the identifier and update **Reader Name**. Use a name the cashier will recognize at the counter. Select **Save Changes**. Check the updated row, then reload the register to see the new name.

![Edit Reader screen showing the Point terminal details and Save Changes](/images/mercadopago-reader/edit-reader.webp)

Once the device is ready, [enable it at an outlet](./outlets.md).
