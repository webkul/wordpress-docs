---
title: Get credentials
keywords: ["Teya Partner Portal", "Developer Portal", "Client ID", "Client Secret", "OAuth application", "redirect URL", "production", "staging"]
---

# Get Teya POSLink credentials

## What you need

The **Teya Client ID** and **Teya Client Secret** belong to the POSLink application. If a partner manages the application, have its authorized administrator [register your redirect URL](#register-the-wordpress-redirect-url) and enter the application details in WooCommerce. The merchant signs in later to choose a store and card machine.

## Request partner access

If your organization manages the integration and needs access, follow [Teya’s partner onboarding instructions](https://docs.teya.com/poslink/faq). Contact **partnersupport@teya.com** with your technical contact, company name, company ID, country and a short description of the in-person integration. Explain whether you are setting this up for your own business or for merchants you support.

Mention that WooCommerce POS Teya POSLink Reader uses browser sign-in with a WordPress redirect URL. Wait for Teya’s welcome email before proceeding.

![Teya developer FAQ showing the information needed to request access and the welcome email step](/images/teya-reader/partner-access.webp)

## Choose the correct portal

On [Teya’s POSLink overview](https://docs.teya.com/poslink/overview), open **Log in** at the top right. Choose the environment your organization has access to.

![Teya Developer Log in menu showing Production and Staging above the account setup instructions](/images/teya-reader/partner-environment.webp)

- **[Production](https://partner.teya.com/)** is for approved integrations. Use production application credentials with version 1.0.0 of the plugin.
- **[Staging](https://partner.teya.xyz/)** is for development. The plugin has no environment switch. If you have only staging access, ask your integration contact for a compatible test setup before continuing.

Enter the email associated with the partner account, complete the verification prompt and select **Continue**. Finish the sign-in steps Teya presents.

![Teya sign-in page with an empty email field, verification prompt and Continue button](/images/teya-reader/partner-sign-in.webp)

## Locate the Client ID and Client Secret

Open the OAuth application for your **in-person POSLink** integration. If your organization needs a new application, ask the partner administrator to create one that supports Teya’s [browser authorization code flow with PKCE](https://docs.teya.com/poslink/authenticate). If only pairing or device-code options appear, confirm the application type with Teya before proceeding.

Use the **Client ID** and **Client Secret** issued together for this application. If you cannot view the secret, ask the application administrator to complete the gateway setup. Keep the application secret out of emails, screenshots and cashier accounts.

## Register the WordPress redirect URL

In the application’s redirect URL settings, add the full HTTPS address for your WordPress installation. For a store installed at the domain root, use this format.

```text
https://shop.example.com/wp-admin/admin-post.php?action=wkposteya_oauth_callback
```

Replace the example domain and include any WordPress subdirectory before `/wp-admin/`. Save the URL exactly, including the query string. A mismatch can interrupt the return to WordPress after merchant sign-in.

## Enter the application details

| Teya application | WooCommerce gateway |
| --- | --- |
| Client ID | **Teya Client ID** |
| Client Secret | **Teya Client Secret** |
| Scopes specifically assigned by Teya | **OAuth Scopes (optional)**, separated by spaces. Otherwise leave this blank. |

[Save the gateway settings](./gateway.md#set-up-the-teya-gateway), then have the merchant [connect their Teya account](./readers.md#connect-your-teya-account). The machine’s serial number and the Webkul purchase code are separate from the application credentials.
