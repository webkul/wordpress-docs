---
title: Get credentials
keywords: ["SumUp Dashboard", "Merchant code", "Sandbox merchant", "API Keys", "Secret API key", "Toolkit"]
---

# Get SumUp credentials

## What you need

You need the **Merchant code** and a **Secret API key** from the same SumUp business. Start in the [SumUp Dashboard](https://me.sumup.com/). If you manage several businesses, check the active account before copying either value.

## Choose a sandbox merchant

1. Open [Developer Settings → Sandboxes](https://me.sumup.com/settings/developer?tab=sandboxes). Create a sandbox merchant if you do not have one. New developers can also [sign up for a developer account](https://me.sumup.com/signup?signup_intent=developer).
2. Open the account selector at the top of the dashboard and choose the test business. In the example, it is called **Test Account**.
3. Check for the test account warning before continuing. [SumUp’s sandbox guide](https://developer.sumup.com/online-payments/#getting-a-sandbox-merchant-account) shows how to switch back.

![SumUp account selector with Test Account highlighted](/images/sumup-reader/choose-test-account.webp)

## Copy the merchant code

Open your profile menu and select **Settings**. In **Business settings**, look below the business name. Use the copy icon beside the code beginning with **M**. Paste it into **Sandbox → Merchant code** in WooCommerce.

The example below shows both the code location on the left and **For developers** on the right. The short pairing code on your Solo belongs in [Manage readers](./readers.md).

![SumUp Business settings with the merchant code hidden beside its copy icon and For developers highlighted](/images/sumup-reader/merchant-code.webp)

## Create a secret API key

1. In **Settings**, open **For developers**. Select **API Keys** under **Toolkit** or **Authentication**, depending on your dashboard layout.

![SumUp Developer Settings with API Keys highlighted under Authentication](/images/sumup-reader/developer-settings.webp)

2. Scroll past **Public API key** to the **API keys** list. Click **Create**. Give the key a name you will recognize, such as **River Market POS Sandbox**, then confirm with **Create**.

![Create button below the SumUp API keys list](/images/sumup-reader/create-api-key.webp)

3. In **Copy your API Key now**, use the copy icon before clicking **Next**. Save the key securely and paste it into **Sandbox → Secret API key**. SumUp shows the complete secret only at creation.

![SumUp key confirmation with the secret hidden and the copy, Download and Next controls visible](/images/sumup-reader/copy-api-key.webp)

If you close the window without saving the secret, [create a replacement key](https://developer.sumup.com/resources/authorization/api-keys/). The public key cannot authorize POS requests. Avoid deleting keys used by another integration.

## Use the live business

First [save and verify the Sandbox account](./gateway.md#connect-the-sandbox-account). For live sales, switch to the real business in SumUp, check its merchant code and create a separate key there. Enter that pair under [Live](./gateway.md#prepare-for-live-payments).

*The account selector is from [SumUp](https://developer.sumup.com/online-payments/). The dashboard examples are from [Orderry’s SumUp walkthrough](https://help.orderry.com/en/articles/13180157-how-to-set-up-sumup-integration-in-orderry), with account details and keys hidden.*
