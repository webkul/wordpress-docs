---
title: Get credentials
keywords: ["Windcave integration requirements", "Pay at Counter", "HIT username", "HIT key", "POS name", "Vendor ID", "Station ID", "Device ID", "UAT"]
---

# Get Windcave HIT credentials

## What you need

Windcave supplies the **HIT username** and **HIT key** for Pay at Counter. If you already work with Windcave, ask your account contact for the HIT details for your merchant and lanes. If you need development access, use the request form below. Your Payline password and online checkout credentials serve different purposes.

## Open the development account request

Open [Windcave’s Host Initiated Transactions page](https://www.windcave.com/merchant-attended-developer-hit). In **Introduction**, follow the **here** link in the development account paragraph to open [Windcave Integration Requirements](https://zfrmz.com/o8MviIfpme5mwQ1fmQWF).

![Windcave HIT introduction with the development account request link above the transaction diagram](/images/windcave-reader/hit-development-account.webp)

## Describe your POS setup

1. Under **Platform Details**, enter your business name, website and industry. For **Platform or Application Name**, identify **Webkul WooCommerce POS**.
2. In **Technical Platform Information**, explain how the register sends payments to the terminal. For example, “We use Webkul WooCommerce POS with the Windcave Reader add-on at staffed counters. We need Pay at Counter HIT testing for two lanes.” Include your actual lane count and store currency.
3. Choose **Next** and complete **Contact Details** with the commercial and technical contacts for your business.

![Windcave Integration Requirements form showing Platform Details and the technical information field](/images/windcave-reader/platform-details.webp)

## Choose Attended POS and HIT

On **Integration Details**, select **Attended POS** for a cashier-operated register and choose **Next**.

![Windcave Integration Details with Attended POS selected](/images/windcave-reader/attended-pos.webp)

Under **Connection Type**, select **Online Cloud API (HIT)**. This is the connection used by the plugin. Continue through the remaining questions, review your information and submit the request to Windcave.

![Windcave Connection Type with Online Cloud API (HIT) selected](/images/windcave-reader/cloud-api.webp)

## Match Windcave’s reply to WooCommerce

Ask for a **user acceptance testing (UAT)** account, a test terminal and confirmation of these six values. Keep the credentials in a secure place.

| Detail to confirm | Where it goes |
| --- | --- |
| HIT username and matching HIT key | **Sandbox → HIT username** and **HIT key** |
| POS name agreed with Windcave | **Sandbox → HIT POS name** |
| Vendor identifier agreed for your integration | **Sandbox → HIT vendor ID** |
| Station ID and Device ID for each lane | **Add New Reader → HIT Station ID** and **HIT Device ID** |

If you received only a username and key, confirm the POS name, vendor ID and lane assignments with Windcave before proceeding. [Save the Sandbox settings](./gateway.md#connect-the-sandbox-account), then [register the test terminal](./readers.md).

## Request live access

Complete Windcave’s testing and approval process. Saving the gateway checks field formats. A UAT payment checks the connection to the terminal. After approval, confirm the production account and each lane’s identifiers with Windcave before [switching to Live](./gateway.md#prepare-for-live-payments).
