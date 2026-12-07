---
title: Theme Compatibility
source: https://wpdoc.webkul.com/woocommerce-marketplace/knowledge-base/getting-started/theme-compatibility.html
---

# Theme Compatibility

**[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)** is engineered around standard WordPress and WooCommerce template hooks, endpoints, and shortcodes—so it adapts cleanly to themes that follow standard WooCommerce conventions without locking your storefront into a single design.

<a class="doc-image-link" href="./assets/kb-theme-compatibility-overview.webp"><img src="./assets/kb-theme-compatibility-overview.webp" alt="Webkul WooCommerce Multi-Vendor Marketplace Storefront and Vendor Profile Theme Integration Overview" /></a>

## How the Plugin Adapts to Your Storefront Theme

Rather than forcing one rigid template across every store, the plugin separates **customer-facing storefront rendering** from **vendor operations**:

| Marketplace Layer | How It Connects to Your Theme | What to Expect |
|---|---|---|
| **Shop (PLP), Product Pages (PDP), Cart & Checkout** | Uses standard WooCommerce hooks to display `"Sold by"` vendor links, **Seller List** filters, multi-vendor cart grouping, and Store Pickup options. | Your active theme controls the header, footer, typography, colors, and product grid styling wherever standard WooCommerce hooks are preserved. |
| **Vendor Public Storefronts (`/vendor/[slug]/`)** | Renders seller branding, product catalogs, store policies, badges, and location maps inside your site's active header and footer. | Vendors can switch between built-in **Storefront** and **Spotlight** layouts to align with the visual rhythm of your theme. |
| **Seller Operations Dashboard** | Provides both a **Theme-Integrated My Account** view (`/my-account/vendor-dashboard/`) and a standalone **Separate Seller Panel** (`/seller/`). | If a custom theme uses narrow account wrappers or heavy CSS overrides, switching vendors to the Separate Seller Panel keeps daily operations clean. |
| **Custom Landing & Directory Pages** | Includes built-in **Seller Central** configuration plus native shortcodes for **Elementor** and the **WordPress Block Editor**. | Drop vendor registration forms, seller attribution links, and searchable vendor directories directly into custom theme layouts. |

---

## Live Demo & Official Tested Marketplace Themes

If you want a storefront purpose-built for multi-vendor discovery—or want the exact layout shown in our official **[Live Marketplace Demo](https://wpdemo.webkul.com/woocommerce-marketplace/)**—you can pair the plugin with any of Webkul's dedicated WooCommerce marketplace themes, each tested directly with the plugin:

| Theme | Best Suited For | Highlighted Storefront Capabilities |
|---|---|---|
| [**WooCommerce Multivendor Marketplace Theme**](https://store.webkul.com/woocommerce-multivendor-marketplace-theme.html) | General multi-vendor marketplaces (**Live Demo Theme**) | Clean marketplace UI, native Seller Central & Vendor Lists navigation, dedicated seller storefront headers, and streamlined WooCommerce checkout |
| [**Shoplix — WooCommerce Marketplace Theme**](https://store.webkul.com/woocommerce-marketplace-theme.html) | Electronics, auto parts, grocery, wholesale & high-SKU stores | Attribute-based catalog filtering, product quick preview, slide-out mini cart, trust badges, and mobile-first navigation |
| [**WooCommerce Fashion Ethereal Theme**](https://store.webkul.com/woocommerce-fashion-ethereal-theme.html) | Fashion, apparel, handmade & creator-led marketplaces | Gutenberg block-builder support, AJAX size/color/brand shop filters, product image zoom, wishlist, and PWA readiness |

### 1. WooCommerce Multivendor Marketplace Theme (Live Demo Theme)

Our official **[Live Demo](https://wpdemo.webkul.com/woocommerce-marketplace/)** runs on the [**WooCommerce Multivendor Marketplace Theme**](https://store.webkul.com/woocommerce-multivendor-marketplace-theme.html). It provides a marketplace-ready storefront structure with dedicated **Shop**, **Seller Central**, and **Vendor Lists** navigation, seller attribution on product cards, and streamlined WooCommerce checkout flows.

<a class="doc-image-link" href="./assets/theme-multivendor-marketplace.webp"><img src="./assets/theme-multivendor-marketplace.webp" alt="WooCommerce Multivendor Marketplace Theme Storefront Showcase" /></a>

### 2. Shoplix — WooCommerce Marketplace Theme

Built for high-volume multi-category catalogs (such as electronics, spare parts, B2B wholesale, and neighborhood grocery), [**Shoplix**](https://store.webkul.com/woocommerce-marketplace-theme.html) pairs multi-vendor product grids with quick preview, attribute filtering, trust badges, and a slide-out mini cart.

<a class="doc-image-link" href="./assets/theme-shoplix-marketplace.webp"><img src="./assets/theme-shoplix-marketplace.webp" alt="Shoplix WooCommerce Marketplace Theme Storefront Showcase" /></a>

### 3. WooCommerce Fashion Ethereal Theme

Designed for apparel labels, handmade goods, and editorial brand catalogs, [**WooCommerce Fashion Ethereal Theme**](https://store.webkul.com/woocommerce-fashion-ethereal-theme.html) brings Gutenberg block-builder support, AJAX catalog filters, product image zoom, wishlists, and PWA-ready mobile shopping.

<a class="doc-image-link" href="./assets/theme-fashion-ethereal.webp"><img src="./assets/theme-fashion-ethereal.webp" alt="WooCommerce Fashion Ethereal Theme Storefront Showcase" /></a>

---

## Choosing a Vendor Dashboard Mode for Your Theme

One of the most common theme compatibility friction points in multi-vendor setups happens inside vendor dashboards—when a storefront theme wraps WooCommerce's **My Account** page in a narrow column or overrides form and table styles.

Webkul WooCommerce Multi-Vendor Marketplace addresses this by giving store administrators two dashboard modes under **Marketplace → Settings → General → New vendor dashboard**:

### Option A: Theme-Integrated Dashboard (`/my-account/vendor-dashboard/`)

Renders directly inside your store's standard WooCommerce **My Account** layout. It inherits your active theme's header, navigation bar, typography, and footer so sellers stay within your main storefront branding.

<a class="doc-image-link" href="./assets/kb-theme-compat-myaccount-dashboard.webp"><img src="./assets/kb-theme-compat-myaccount-dashboard.webp" alt="Vendor Dashboard Integrated Inside Active WordPress Theme WooCommerce My Account Layout" /></a>

### Option B: Separate Seller Panel (`/seller/vendor-dashboard/`)

Runs in a dedicated, full-screen merchant workspace isolated from storefront theme stylesheets and narrow container widths. Choose **Optional — each vendor chooses** or **Forced — every vendor uses the new dashboard** in **Marketplace → Settings → General** when using custom or heavily styled themes where you want consistent product forms, tables, and analytics charts.

<a class="doc-image-link" href="./assets/kb-theme-compat-separate-seller-panel.webp"><img src="./assets/kb-theme-compat-separate-seller-panel.webp" alt="Separate Theme-Independent Seller Panel Workspace at /seller/" /></a>

<a class="doc-image-link" href="./assets/marketplace-admin-general-settings-dashboard.webp"><img src="./assets/marketplace-admin-general-settings-dashboard.webp" alt="Marketplace General Settings Highlighting New Vendor Dashboard Mode and Seller Panel Page" /></a>

---

## Vendor Storefront Pages & Live Layout Preview

Every seller receives a public storefront at `/vendor/[shop-slug]/` that inherits your theme's header and footer while presenting the vendor's banner, logo, aggregate star rating, searchable product grid, **About this Vendor** card, store policies, badges, and interactive **Store Location** map.

<a class="doc-image-link" href="./assets/kb-theme-compat-vendor-storefront.webp"><img src="./assets/kb-theme-compat-vendor-storefront.webp" alt="Public Vendor Storefront Page Showing Banner, Product Grid, About Card, and Store Location Map" /></a>

Inside **Store Edit → Profile View**, sellers can switch between two built-in public page layouts and inspect how their shop renders inside your active theme using the embedded **Live Preview** frame before saving:

- **Storefront:** Structured store layout with a dedicated info sidebar (store hours, contact info, map location) beside the product catalog grid.
- **Spotlight:** Full-width hero banner placing product showcases front and center alongside an expanded **About this Vendor** story section.

<a class="doc-image-link" href="./assets/seller-store-edit-profile-view-card.webp"><img src="./assets/seller-store-edit-profile-view-card.webp" alt="Vendor Store Edit Profile View Selector Comparing Storefront and Spotlight Layouts with Live Preview" /></a>

---

## Elementor, Gutenberg & Shortcode Compatibility

If you design custom pages with **Elementor** or the **WordPress Block Editor**, you can place core marketplace blocks inside your theme layout using native shortcodes:

<a class="doc-image-link" href="./assets/elementor-compatibility.webp"><img src="./assets/elementor-compatibility.webp" alt="Elementor Compatibility Showing Marketplace Vendor Directory Built with Shortcodes" /></a>

| Shortcode | Where to Use It | What It Displays |
|---|---|---|
| `[marketplace]` | Any custom vendor portal page | Vendor registration form, vendor login form, and logged-in profile summary |
| `[wkmp_seller_profile_link]` | Custom Elementor Single Product templates | Clickable `"Sold by"` vendor name linked directly to the seller's storefront |
| `[wkmp-vendors-list show_search=yes show_heading=1 show_product_count=1]` | Marketplace directory or homepage sections | Searchable directory of registered vendors with live product counts |

For full widget setup steps and shortcode parameters, see [Elementor Compatibility & Shortcodes](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/elementor-shortcodes.html).

---

## Pre-Launch Theme Checklist & Quick Fixes

Before switching themes or launching a custom WooCommerce theme on production, run through these five checks on your staging domain (every single plugin license covers **1 Live + 1 Staging** domain):

1. **Meet WordPress & WooCommerce Baseline Versions:** Confirm your site runs **WordPress 6.7+**, **WooCommerce 10.0+**, **PHP 7.4+**, and at least **256 MB** memory limit so theme templates and marketplace scripts stay aligned. See [Requirements](./requirements.html).
2. **Flush Permalinks After Any Theme or Page Change:** Go to **Settings → Permalinks**, select **Post Name**, and click **Save Changes** so `/vendor/[slug]/`, `/seller/`, and `/sellercentral/` resolve properly without 404 errors. See [Update permalinks](./update-permalinks.html).
3. **Avoid Page & Slug Collisions:** Under **Marketplace → Settings → General**, verify that **Vendor Page**, **Seller Central Page**, and **Seller panel page** each point to unique pages whose slugs do not clash with existing theme pages.
4. **Verify `"Sold by"` Attribution Across Custom Templates:** If a theme overrides WooCommerce's product card or single-product templates, confirm **Display "Sold by" Vendor Info to Customers** is enabled under **Marketplace → Settings → Assets** and inspect your shop grid, PDP, cart, and checkout on staging.
5. **Switch to the Separate Seller Panel for Heavy Custom Themes:** If your theme styles WooCommerce **My Account** containers aggressively, set **New vendor dashboard** to **Forced** in **Marketplace → Settings → General** so sellers work inside a clean, dedicated workspace at `/seller/`.
