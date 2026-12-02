---
title: "How can vendors write effective Magic AI prompts?"
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/ai-automation/magic-ai-vendor-prompts.html
---

# How can vendors write effective Magic AI prompts?

Writing clear, specific prompts helps **Magic AI** generate accurate titles, descriptions, dimensions, and polished product images on the first try without extra manual edits.

<a class="doc-image-link" href="./assets/kb-vendor-prompts-overview.webp"><img src="./assets/kb-vendor-prompts-overview.webp" alt="Seller Dashboard Create Product with AI Modal Showing a Structured Vendor Prompt" /></a>

## The 4-Part Vendor Prompt Formula

Include these four details in your product brief (up to 2,000 characters in **Create Product with AI** or **Generate content**):

| Element | What to Include | Example |
|---|---|---|
| **1. Core Product** | Product type, model, and form factor | *"Solaris Pro rechargeable LED camping lantern"* |
| **2. Specs & Materials** | Output, capacity, dimensions, or finish | *"1000 lumens adjustable warm-to-daylight dial, 10,000mAh USB-C power bank, IPX6 aluminum cage"* |
| **3. Buyer & Use Case** | Who it is for and where it is used | *"Weekend campers, emergency home kits, and van-life travelers"* |
| **4. Tone & Target Price** | Desired brand voice and target retail price | *"Clean outdoor gear tone. Target price: $58"* |

---

## Copy-Ready Vendor Prompt Examples

### 1. Beauty & Skincare (Variable Product in "Create Product with AI")

When creating a **Variable product** with size or formula options, list active ingredient percentages, packaging specs, skin compatibility, and per-variant pricing upfront:

```prompt
Botanical Vitamin C Brightening Serum (15% L-Ascorbic Acid + 0.5% Ferulic Acid + Vitamin E). Packaged in UV-protective amber glass dropper bottles available in 30ml and 50ml sizes. Fragrance-free, vegan, dermatologist-tested for dull or uneven skin tones. Morning routine usage before SPF. Target price: $44 (30ml) / $64 (50ml).
```

<a class="doc-image-link" href="./assets/kb-vendor-prompt-skincare.webp"><img src="./assets/kb-vendor-prompt-skincare.webp" alt="Create Product with AI Modal Configured for Variable Skincare Serum Prompt" /></a>

- **What this achieves:** Drafts clinical, benefit-led copy covering usage timing, skin suitability, and both size price points without generic filler claims.

---

### 2. Workspace & Furniture (Physical Product in "Generate content")

Inside the Add/Edit Product form, click **Generate content** and select which fields to populate (including **Weight**, **Length**, **Width**, **Height**, **Brand**, and **Tags**) alongside exact physical measurements:

```prompt
Solid American walnut monitor riser stand, 44 x 9.5 x 4.2 inches, supports dual displays up to 60 lbs. Built-in under-shelf keyboard slot, rear cable routing channel, hand-rubbed matte beeswax finish, non-slip cork feet. Ideal for minimalist home offices and creative studios. Target price: $118.
```

<a class="doc-image-link" href="./assets/kb-vendor-prompt-workspace.webp"><img src="./assets/kb-vendor-prompt-workspace.webp" alt="Product Form Generate Content Modal with Solid Walnut Monitor Riser Prompt and Selected Fields" /></a>

- **What this achieves:** Populates both descriptive copy and shipping/dimension fields (`Length`, `Width`, `Height`) in a single pass.

---

### 3. Digital Templates & Creator Assets (Downloadable Listing)

For non-physical products, replace physical dimensions with file inclusions, software compatibility, and license terms:

```prompt
Freelance Studio Client Portal & Project Tracker template for Notion (digital download). Includes 14 linked databases for proposals, milestone billing, asset handoffs, and meeting notes, plus PDF setup guide and 4 video walkthrough links. Compatible with free and paid Notion plans. Single-seat commercial license. Target price: $39.
```

<a class="doc-image-link" href="./assets/kb-vendor-prompt-digital.webp"><img src="./assets/kb-vendor-prompt-digital.webp" alt="Create Product with AI Modal with Digital Notion Template Prompt" /></a>

- **What this achieves:** Clearly answers pre-purchase buyer questions about included files, plan compatibility, and commercial licensing.

---

### 4. Photo-Based Listing (Multimodal Vision Prompt)

When attaching reference photos (JPG, PNG, or WebP up to 2 MB each), tell Magic AI which visual details to emphasize and supply technical facts that are not readable in the photo:

```prompt
Use the attached 2 photos of our Aurora Post-Workout Eucalyptus Cleanser. Highlight the frosted sage-green pump bottle, minimalist clinical label, and travel-lock pump head shown in photo 1. Note the sulfate-free pH 5.5 formula with cooling menthol and aloe vera (300ml) not readable in the thumbnail. Target price: $22.
```

<a class="doc-image-link" href="./assets/kb-vendor-prompt-vision.webp"><img src="./assets/kb-vendor-prompt-vision.webp" alt="Create Product with AI Modal with Uploaded Reference Photos and Multimodal Prompt" /></a>

- **Tip:** Check **Use these images as the product images** if you want the uploaded reference photos automatically attached to the new product listing.

---

### 5. Single-Field Refinement (Inline "Generate Content" Button)

If your listing is mostly complete and you only want to tighten or reformat one field (such as **Product Name**, **About Product**, or **Long Description**), click the inline **Generate Content** button beside that field and give a focused editing instruction:

```prompt
Rewrite into 3 punchy bullet points emphasizing cooling eucalyptus extract, pH 5.5 gentle cleansing after heavy training, and recyclable aluminum-free pump packaging.
```

<a class="doc-image-link" href="./assets/kb-vendor-prompt-inline.webp"><img src="./assets/kb-vendor-prompt-inline.webp" alt="Inline Long Description Generate Content Modal with Formatting Prompt" /></a>

- **What this achieves:** Updates only the targeted field without touching your existing product title, price, or inventory settings.

---

### 6. Product Thumbnail Upgrade ("Enhance image with AI")

Below your product thumbnail on the Edit Product screen, click **Enhance image with AI** to place an existing studio cutout into a realistic lifestyle scene while preserving the product itself:

```prompt
Keep the cleanser bottle and label completely unchanged. Place it on a warm travertine stone vanity surface beside a folded white waffle gym towel, with soft natural morning window light and crisp shadows.
```

<a class="doc-image-link" href="./assets/kb-vendor-prompt-image-enhancer.webp"><img src="./assets/kb-vendor-prompt-image-enhancer.webp" alt="Enhance Your Product Image Modal Highlighting Custom Enhancement Instructions" /></a>

- **Tip:** Always start with *"Keep the [product] completely unchanged"* when swapping backgrounds so labels, logos, and product proportions remain faithful to what the buyer receives.

---

## Quick Do's & Don'ts

- **Do** include exact numbers (dimensions, capacity, percentages, weights, target price) and compatibility or care notes.
- **Do** review generated prices, dimensions, and attributes before clicking **Create Product**, **Apply fields**, or **Insert**.
- **Don't** submit vague one-word prompts (like *"lantern"* or *"serum"*) or contradictory style instructions (like *"budget luxury"*).
- **Note on quotas:** Opening a modal or adjusting field pills does not consume your vendor AI quota—usage is counted only when you click **Generate**.
