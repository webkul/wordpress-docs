---
title: "What happens when vendor AI usage quotas or limits are reached?"
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/ai-automation/magic-ai-quota-limits.html
---

# What happens when vendor AI usage quotas or limits are reached?

To safeguard marketplace store owners against unexpected API billing surges and ensure equitable system resources across all sellers, **Magic AI** includes an automated usage quota governance engine.

<a class="doc-image-link" href="./assets/marketplace-admin-magic-ai-mp-limits-quotas.webp"><img src="./assets/marketplace-admin-magic-ai-mp-limits-quotas.webp" alt="Magic AI Vendor Usage Limits and Quota Governance Settings" /></a>

## How Usage Limits Work

Marketplace administrators establish a centralized quota under **Marketplace → Magic AI → Marketplace Features → Limits**:

- **Per Seller Limit:** The maximum number of successful AI generations allowed per vendor (e.g., `25` generations). Leaving this blank enables **unlimited** access.
- **Limit Period:** The rolling reset cycle—**Monthly** (default), **Weekly**, **Daily**, or **Lifetime**.

Each vendor receives their own independent allowance. One vendor consuming their quota does **not** reduce or impact the allowances of other sellers.

## What Happens When a Vendor Reaches the Limit?

When a seller reaches their allotted generation threshold for the current cycle, the marketplace enforces the following automatic safeguards:

1. **Generation Controls Disabled:** The "Create Product with AI" launcher button and inline field generation assistants in the seller panel are temporarily locked.
2. **Clear Warning Notice:** An informational notice displays to the vendor:
   > *"You have reached your AI generation limit for this period. Your quota will automatically reset at the start of the next cycle."*
3. **No Additional API Costs:** The system blocks further requests before dispatching them to external AI providers (OpenAI, Gemini, Grok), completely preventing accidental bill overruns.
4. **Manual Editing Unaffected:** Vendors can continue creating, editing, and publishing products manually without any restriction.

## How Quotas Are Reset or Adjusted

- **Automatic Reset:** Quotas reset automatically at the beginning of the configured **Limit Period** (e.g., on the 1st of each month for monthly cycles).
- **Admin Override / Increase:** Administrators can increase the global **Per Seller Limit** at any time under **Marketplace → Magic AI → Limits** to immediately restore generation capabilities for all vendors.

::: tip Non-Destructive Review Guarantee
Previewing generated drafts, unchecking specific fields, or closing the review modal does not consume generations. Usage is only deducted when AI content is generated.
:::

**Related:** [AI Usage Limits & Quotas Guide](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/usage-limits.html) · [Generative AI Overview](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/generative-ai-overview.html) · [Configure API Keys](./magic-ai-api-keys.html)
