---
title: Installation
keywords: ["requirements", "purchase code", "activation", "license"]
---

# Installation

Use a WordPress administrator account to install **WooCommerce POS Teya POSLink Reader**. Set up the base POS and its license first.

## Check compatibility

| Component | Minimum requirement |
| --- | --- |
| WordPress | 6.5 |
| WooCommerce | 9.1 |
| PHP | 7.4 with cURL |
| [Webkul WooCommerce Point of Sale](https://wpdoc.webkul.com/pos-for-woocommerce/woocommerce-pos/installation.html) | 5.2, installed and active |

These are the minimum versions listed for Teya POSLink Reader 1.0.0. Check the requirements of your installed WooCommerce and POS versions as well.

## Prepare the store and terminal

Use an HTTPS site and an internet-connected register. Have your Teya merchant sign-in ready and confirm that the merchant account includes the store and card machine you plan to use. Keep the machine nearby so you can check its serial number.

## Install the plugin

1. In WordPress, open **Plugins → Add Plugin → Upload Plugin**.
2. Choose the Teya POSLink Reader ZIP from your download and select **Install Now**.
3. Select **Activate Plugin**.
4. In **Plugins → Installed Plugins**, search for **Teya**. Check that **Settings** and **Deactivate** appear under the plugin name.

![Active WooCommerce POS Teya POSLink Reader with its Settings link in WordPress](/images/teya-reader/plugins.webp)

## Activate the Teya license

Go to **WooCommerce → Teya POSLink License**. In **Module License**, find **WooCommerce POS Teya POSLink Reader** and select **Activate** on that row. Enter the plugin purchase code when prompted and complete activation. Check the license status before continuing.

![Module License table with separate Activate buttons for WooCommerce Point of Sale and Teya POSLink Reader](/images/teya-reader/license.webp)

The base POS has its own row. If both are pending, complete both activations. Continue to [Get credentials](./credentials.md) before configuring the gateway.
