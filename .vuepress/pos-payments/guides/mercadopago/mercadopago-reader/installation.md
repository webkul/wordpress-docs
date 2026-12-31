---
title: Installation
keywords: ["requirements", "PHP", "currency", "activate", "free"]
---

# Installation

Set up the base POS first. Installing **Mercado Pago Payment for WooCommerce POS** by itself will not create a register.

## Check compatibility

| Component | Minimum requirement |
| --- | --- |
| WordPress | 7.0 |
| PHP | 7.4 with Sodium |
| WooCommerce | 9.1 |
| [Webkul WooCommerce Point of Sale](https://wpdoc.webkul.com/pos-for-woocommerce/woocommerce-pos/installation.html) | 7.4.2, installed and active |

Use a public HTTPS site with a working WordPress REST API. Keep WooCommerce scheduled actions and WordPress cron running so the store can check unfinished payments. The register needs an internet connection and an open cash drawer.

## Prepare the store and terminal

Create a Point application in **Mercado Pago Developers** for your own seller account. Use a test seller and its test credentials for Sandbox. A virtual Point terminal is available in Sandbox. Live sales require a connected physical Point terminal in **PDV** mode.

Under **WooCommerce → Settings → General**, check the store currency. Use the same currency in POS.

Use the currency of the seller’s country. Supported combinations are Argentina (ARS), Brazil (BRL), Chile (CLP) and Mexico (MXN). Enter whole amounts for CLP. The plugin does not convert currencies.

## Install the free add-on

1. Activate WooCommerce and Webkul POS. Complete the base POS setup, including its license activation, and [assign a cashier to an outlet](https://wpdoc.webkul.com/pos-for-woocommerce/woocommerce-pos/outlets-users.html).
2. In WordPress, go to **Plugins → Add Plugin → Upload Plugin**.
3. Choose `mercadopago-payment-for-woocommerce-pos.zip` and select **Install Now**.
4. Select **Activate Plugin**. The installed plugin is listed as **MercadoPago Payment for WooCommerce POS**. Look for **Mercado Pago Point for POS** in **WooCommerce → Settings → Payments**.

In **Plugins → Installed Plugins**, search for **MercadoPago**. The **Settings** and **Deactivate** links below the plugin name show that it is active. Choose **Settings** to open the gateway.

![WordPress Installed Plugins showing the active Mercado Pago add-on and its Settings link](/images/mercadopago-reader/plugins.webp)

The add-on has no separate license key or purchase step. Keep your base POS installation active. The gateway starts disabled. Continue to [Get credentials](./credentials.md) before configuring the gateway.
