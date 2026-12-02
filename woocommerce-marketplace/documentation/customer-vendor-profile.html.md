---
title: Vendor Profile Page – Customer Guide | WooCommerce Multi-Vendor Marketplace
source: https://wpdoc.webkul.com/woocommerce-marketplace/documentation/customer-vendor-profile.html
---

# Vendor Profile Page (Storefront)

The **Frontend Vendor Profile Page** (accessible at `/vendor/[store-slug]/`) serves as each seller's dedicated public storefront inside **[Webkul WooCommerce Multi-Vendor Marketplace](https://store.webkul.com/woocommerce-multivendor-marketplace.html)**. It brings together the merchant's branding, contact details, full product catalog, store story, policies, physical location map, earned trust badges, and verified buyer reviews in one unified shopping experience.

<a class="doc-image-link" href="./assets/customer-vendor-profile-overview.webp"><img src="./assets/customer-vendor-profile-overview.webp" alt="Frontend Vendor Profile Page Overview" /></a>

---

## How Customers Reach a Vendor Profile Page

Shoppers can navigate to any merchant's storefront from several discovery touchpoints across the marketplace:

- **Header Vendor Lists Menu**: Open the top **Vendor Lists** dropdown in the storefront navigation and click any merchant name.
- **Shop & Category Pages ([PLP](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/customer-plp.html))**: Click the `Vendor: [Vendor Name]` attribution link on any product card.
- **Product Detail Page ([PDP](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/customer-pdp.html))**: Click the seller link directly below the product title.
- **Favorite Vendors**: Open a saved merchant directly from **My Account → Favorite Vendors**.

---

## 1. Vendor Header Bar & Storefront Banner

At the top of the storefront, a dedicated header bar and full-width banner establish the merchant's brand identity and give buyers instant access to ratings and contact channels.

<a class="doc-image-link" href="./assets/customer-vendor-profile-header-banner.webp"><img src="./assets/customer-vendor-profile-header-banner.webp" alt="Vendor Profile Header Bar, Store Banner, and Breadcrumb" /></a>

- **Shop Logo & Store Name**: Displays the vendor's uploaded square brand logo alongside their public store title (for example, *Lumen Beauty*).
- **Aggregate Star Rating & Quick Review Link**: Shows the seller's average star score (e.g., `4.78 Stars`) next to a direct **Write a Review** link for logged-in buyers.
- **Direct Contact Details**: Displays the merchant's customer service telephone number and contact email address inside clean icon cards on the right.
- **Wide Storefront Banner**: Renders the vendor's custom widescreen store banner directly beneath the header bar (when enabled by the vendor in **Store Edit**).
- **Breadcrumb Trail**: Sits below the banner (`Home > Vendor`) for one-click navigation back to the main marketplace homepage.

---

## 2. All Products Catalog, Sorting & Grid Controls

The left main column presents the vendor's active catalog under the **All Products** heading, giving shoppers dedicated tools to browse, sort, and add items from that specific merchant.

<a class="doc-image-link" href="./assets/customer-vendor-profile-catalog-grid.webp"><img src="./assets/customer-vendor-profile-catalog-grid.webp" alt="Vendor Profile All Products Catalog Grid" /></a>

- **Product Cards & Badges**: Each card displays the product thumbnail, discount percentage pill (such as `-21%` or `-24%`), out-of-stock label when applicable, product title, regular/sale price or variable price range, and quick-action compare, wishlist, quick view, and cart buttons.
- **Direct Cart & Option Selection**: Simple in-stock products can be added directly to the cart via the circular cart icon, while variable products link shoppers to select options on the Product Detail Page.
- **Catalog Pagination**: Multi-page vendor catalogs display numbered pagination controls (`1`, `2`, `>`) below the grid.

### Sorting & Column Layout Switcher

Shoppers can reorder the vendor's catalog or switch between a **3-column** and **4-column** product grid using the controls in the top-right corner of the **All Products** header.

<a class="doc-image-link" href="./assets/customer-vendor-profile-catalog-sort.webp"><img src="./assets/customer-vendor-profile-catalog-sort.webp" alt="Vendor Profile Product Sorting Dropdown and 4-Column Grid View" /></a>

Available **Sort By** options include:
- **Default sorting**
- **Sort by popularity**
- **Sort by average rating**
- **Sort by latest**
- **Sort by price: low to high**
- **Sort by price: high to low**

---

## 3. About This Vendor Sidebar Card

In the right-hand sidebar, the collapsible **About this Vendor** card gives shoppers transparency into the seller's background, product categories, social presence, tax compliance, and store policies.

<a class="doc-image-link" href="./assets/customer-vendor-profile-about-card.webp"><img src="./assets/customer-vendor-profile-about-card.webp" alt="About this Vendor Sidebar Card" /></a>

- **Store Story & Bio (`View More` / `View Less`)**: Displays the seller's **About Shop** summary. Long descriptions truncate cleanly with an interactive **View More** toggle that expands the full brand story inline.
- **Deals in Categories**: Clickable category pills (such as *Beauty & Wellness*, *Accessories*, or *Electronics*) showing every catalog department the vendor sells in.
- **View Store Policies Link**: Opens the interactive **Store Policies** modal containing the vendor's official return, shipping, and privacy policies.
- **Social Media Links**: Displays linked icons for the vendor's social channels (Facebook, Instagram, X, LinkedIn, and YouTube) when configured.
- **Tax Identification (`GSTIN` / `EIN` / `VAT`)**: Displays the seller's registered tax ID for commercial transparency and buyer confidence.
- **Report Vendor Trigger**: Provides a `Report Vendor` flag link at the bottom of the card so shoppers can alert marketplace administrators to store-level issues.

---

## 4. Store Policies Modal

Clicking **View Store Policies** inside the *About this Vendor* card opens a centered modal dialog organizing the seller's legal and fulfillment terms into clean, expandable accordions.

<a class="doc-image-link" href="./assets/customer-vendor-profile-store-policies-modal.webp"><img src="./assets/customer-vendor-profile-store-policies-modal.webp" alt="Vendor Store Policies Modal with Return, Shipping, and Privacy Accordions" /></a>

- **Return Policy**: Outlines return windows, item condition requirements, and refund procedures.
- **Shipping Policy**: Details handling times, carrier methods, shipping fees, and free-shipping thresholds.
- **Privacy Policy**: Explains how the vendor handles customer order and contact information.

---

## 5. Store Location Map & Trust Badges

Directly below *About this Vendor*, two dedicated sidebar cards highlight where the merchant operates and which marketplace trust credentials they have earned.

<a class="doc-image-link" href="./assets/customer-vendor-profile-location-badges.webp"><img src="./assets/customer-vendor-profile-location-badges.webp" alt="Store Location Google Map Card and Vendor Trust Badges Card" /></a>

### Store Location Card
- **Interactive Embedded Map**: Renders a Google Maps pin based on the store's configured latitude and longitude coordinates.
- **Physical Address**: Displays the vendor's full street address, city, state, and postal code underneath the map.
- **Show in Google Maps**: Opens the store location directly in Google Maps for directions or distance checks.

### Badges Card
- **Earned Marketplace Credentials**: Showcases visual trust badges assigned by the marketplace administrator (such as *Verified Maker*, *On-Time Delivery*, or *Top Rated Vendor*), helping buyers verify seller reliability at a glance.

---

## 6. Report Vendor Modal

If a buyer encounters policy violations, unresponsive communication, repeated late dispatches, or misleading store information, they can click **Report Vendor** to open the confidential flag modal.

<a class="doc-image-link" href="./assets/customer-vendor-profile-report-modal.webp"><img src="./assets/customer-vendor-profile-report-modal.webp" alt="Report Vendor Flag Reason Modal" /></a>

- **Predefined & Custom Reasons**: Shoppers choose from admin-configured flag reasons (such as *Poor communication or unanswered messages*, *Repeated late dispatch*, *Item not as described*, *Unclear return or refund policy*, *Repeated order cancellations*, *Suspected counterfeit or resold goods*, or *Other*) and click **Report** to send the complaint directly to the marketplace moderation queue.
- For the full moderation workflow, see [Report / Flag a Vendor](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/customer-flag-report.html).

---

## 7. Customer Reviews & Ratings Section

At the bottom of the storefront, the **Reviews** section summarizes verified buyer feedback and separates store-level satisfaction across three distinct criteria: **Price**, **Value**, and **Quality**.

<a class="doc-image-link" href="./assets/customer-vendor-profile-reviews-section.webp"><img src="./assets/customer-vendor-profile-reviews-section.webp" alt="Vendor Profile Customer Reviews and Rating Breakdown Section" /></a>

- **Rating Summary Box**: Displays the overall numeric rating (e.g., `5.0`), visual stars, total review count (`Based on 3 Reviews`), a **Write a Review** button, and a 5-star to 1-star percentage progress breakdown.
- **Individual Store Reviews**: Each review card displays the reviewer's headline, separate star scores for **Price**, **Value**, and **Quality**, written comments, reviewer name, and review date.
- **View All Reviews**: Expands or navigates to the complete archive of seller reviews when a store has more entries than the initial preview.

### Writing a Vendor Store Review

Clicking **Write a Review** (either in the top vendor header or inside the **Reviews** summary box) opens the store review modal.

<a class="doc-image-link" href="./assets/customer-vendor-profile-write-review-modal.webp"><img src="./assets/customer-vendor-profile-write-review-modal.webp" alt="Write a Review Modal with Price, Value, and Quality Ratings" /></a>

1. Select 1 to 5 stars for **Price**, **Value**, and **Quality**.
2. Enter a short review **Title**.
3. Write your feedback in the **Review** text area and click **Submit Review**.

For detailed instructions on both store-level and product-level feedback, see [Customer Reviews & Ratings](https://wpdoc.webkul.com/woocommerce-marketplace/documentation/customer-review-rating.html).

---

## 8. Responsive Mobile View

On smartphones, the Vendor Profile Page adapts automatically into a single-column layout so shoppers can verify seller info, contact the store, and browse products comfortably.

<a class="doc-image-link" href="./assets/customer-vendor-profile-mobile.webp"><img src="./assets/customer-vendor-profile-mobile.webp" alt="Frontend Vendor Profile Page Mobile View" /></a>

- **Compact Mobile Header & Vendor Card**: Features a top back navigation bar (`Vendor`, Search, Cart, Account), followed by a compact vendor card with the store logo, phone/email icon buttons, star rating, and banner.
- **Accordion Sidebar Sections**: *About this Vendor*, *Store Location*, and *Badges* convert into full-width expandable accordions above the product grid so key store details remain easy to access without cluttering the screen.
- **Persistent Mobile Navigation**: Keeps quick access to **Home**, **Menu**, **Wishlist**, and **Profile** anchored at the bottom of the screen.
