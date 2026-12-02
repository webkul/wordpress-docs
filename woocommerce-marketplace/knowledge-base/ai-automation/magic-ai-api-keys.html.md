---
title: "How to configure Magic AI API keys (OpenAI, Gemini, Grok)?"
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/ai-automation/magic-ai-api-keys.html
---

# How to configure Magic AI API keys (OpenAI, Gemini, Grok)?

**Magic AI** integrates with leading AI language and multimodal vision models to generate search-optimized product descriptions, extract attributes, and enhance product photography across your multi-vendor marketplace.

<a class="doc-image-link" href="./assets/marketplace-admin-setting-gen-ai-provider.webp"><img src="./assets/marketplace-admin-setting-gen-ai-provider.webp" alt="Magic AI Provider API Keys Configuration Matrix" /></a>

## Supported AI Providers

Marketplace administrators can configure keys for multiple providers simultaneously:

- **OpenAI:** GPT-4o, GPT-4o-mini, GPT-4 Turbo, and DALL-E 3 image generation.
- **Google Gemini:** Gemini 1.5 Pro and Gemini 1.5 Flash (high speed and generous token context).
- **xAI (Grok):** Grok-2 and Grok vision models.
- **Groq:** Ultra-low latency inference using open weights (Llama 3, Mixtral).
- **Anthropic Claude:** Claude 3.5 Sonnet and Claude 3 Haiku for high-precision copywriting.

## Step-by-Step Configuration

### 1. Access Provider Settings
1. Log in to your WordPress Admin dashboard as an **Administrator**.
2. Navigate to **Marketplace → Magic AI**.
3. Select the **Provider Settings** or **API Keys** configuration tab.

### 2. Enter Provider API Keys
1. Obtain an active API key from the provider's developer console (e.g., [platform.openai.com](https://platform.openai.com/) or [aistudio.google.com](https://aistudio.google.com/)).
2. Paste the private secret key into the respective provider input field (e.g., **OpenAI API Key**, **Gemini API Key**, or **xAI Grok API Key**).
3. The system securely encrypts and stores the keys in the WordPress options table.

### 3. Select Default Models & Test Connection
1. Select your preferred default model for **Text Generation** and **Vision / Image Analysis**.
2. Click the **Test Connection** button next to the configured provider.
3. A successful response verifies that your API credentials have active billing and can communicate with the provider endpoint.
4. Click **Save Changes** at the bottom of the section.

::: tip Fallback Provider Routing
You can configure multiple provider keys. If your primary provider experiences downtime or reaches rate limits, Magic AI can fall back to secondary providers to ensure uninterrupted seller operations.
:::

**Related:** [Generative AI Overview](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/generative-ai-overview.html) · [Usage Limits & Quotas](./magic-ai-quota-limits.html) · [Magic AI Admin Settings](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/magic-ai-admin-settings.html)
