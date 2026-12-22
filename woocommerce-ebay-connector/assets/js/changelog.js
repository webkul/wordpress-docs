import { n as element } from "./app.DFSPCvKa.js";

export const _pageData = {
  path: "/documentation/changelog.html",
  title: "Changelog & Version History",
  lang: "en-US",
  frontmatter: {
    title: "Changelog & Version History",
    description: "Explore WooCommerce eBay Connector release notes by version, including new features, improvements, performance changes and bug fixes.",
    sidebarDepth: 1,
    lastUpdated: false
  },
  git: {contributors: [], changelog: []}
};

// Version, release date when known, and notes grouped by change type.
const releases = [
  ["5.1.1", "2026-12-22", [
    ["fixed","Product imports now continue when eBay rejects a request for shipping services from a business policy. The connector uses shipping details from the listing when available.","product-listing.html#_2-importing-products-from-ebay"]
  ]],
  ["5.1.0", "2026-12-17", [
    ["added","Seller OAuth sign-in, permission checks and API usage reports for each eBay account.","ebay-account-setup.html#seller-authorization"],
    ["added","Marketplace Account Deletion setup for Production apps. The panel shows the last verified notification. Verified requests anonymize matching orders while preserving totals and WordPress accounts.","ebay-account-setup.html#marketplace-account-deletion"],
    ["added","A seller dashboard and Sync Monitor with queue controls, product details, log retention and separate retries for fetching and importing records.","configuration.html#sync-monitor"],
    ["added","Automatic export of eligible WooCommerce products on first publication.","export-product.html#first-publication"],
    ["added","Controls for the product fields to sync and the item specifics to show under Additional information.","configuration.html#_5-real-time-sync-settings"],
    ["added","Background category imports, bulk export and updates for StoreFront categories, and export status filters by seller.","category-mapping.html#storefront-export"],
    ["added","An eBay panel on WooCommerce orders to refresh details, review actions and check their history.","order-management.html#order-actions"],
    ["added","Shipment tracking, seller cancellations, responses to buyer cancellation requests and full or partial refunds for eligible orders.","order-management.html#shipment"],
    ["added","Signing key creation and rotation for refunds and cancellations that require a digital signature."],
    ["added","A breakdown of the original sale, including taxes, discounts, shipping and fees. You can compare historical WooCommerce orders with eBay.","order-management.html#original-sale"],
    ["added","An option to complete Processing orders once eBay confirms shipment of all items."],
    ["added","Order import schedules for each seller, notification setup alerts and recovery of missed listing updates.","order-management.html#automated-scheduled-import"],
    ["added","WP-CLI commands for comparing API results, monitoring seller migrations and recovering interrupted sync operations.","faqs.html#diagnostics"],
    ["improved","New order imports require Fulfillment permission through Seller OAuth. Reconnect the original seller if imports are paused.","ebay-account-setup.html#seller-authorization"],
    ["improved","Supported listing, order, store category and notification operations now use eBay’s GraphQL and REST APIs."],
    ["improved","Order imports link buyers to existing WordPress accounts by email. Orders without a matching account are recorded as guest orders."],
    ["improved","Category checks use eBay’s Taxonomy API to determine whether a listing requires an EAN."],
    ["improved","Product imports reuse or create global WooCommerce attributes. Refreshes retain saved return policies when eBay omits them."],
    ["improved","Duplicate prevention can link an existing listing by SKU and fill in missing attributes, package weight and dimensions."],
    ["improved","Order imports protect original sale amounts from accidental edits and resume after missing products are mapped."],
    ["improved","Scheduled imports recover missed paid orders. Reconnecting a seller resumes paused imports and retries notification setup."],
    ["improved","Stock updates respect independent eBay quantities and stock allocated from WooCommerce.","export-product.html#general-settings"],
    ["improved","New seller accounts keep WooCommerce products when eBay listings end. Existing settings stay unchanged."],
    ["optimized","Database upgrades retry unfinished steps and preserve pending work and legacy variation IDs. Upgrades from 5.0.0 skip the legacy product scan."],
    ["fixed","Stock changes from the WooCommerce CSV importer now reach linked eBay listings, including variations on their parent listing.","configuration.html#csv-stock-updates"],
    ["fixed","Interrupted automatic exports resume for sellers still waiting for the product."],
    ["fixed","Imports reuse matching variable products and variations to avoid duplicates."],
    ["fixed","Single-SKU updates target the mapped listing. Conflicting mappings cannot update the same seller listing."],
    ["fixed","Imports verify stock changes before completing. Simultaneous order and listing updates no longer deduct stock twice."],
    ["optimized","Repeated pending revisions for the same seller and listing now share one update."],
    ["fixed","Corrected seller reconnection errors, notification version handling and shipping policy queries across GraphQL field names."],
    ["fixed","Corrected validation of stock, international shipping costs, listing duration, return periods and sync report email addresses."],
    ["fixed","Failed account edits and invalid default template changes now preserve previous settings."],
    ["fixed","Resolved a startup error when the Webkul Plugin Updates module is missing."],
    ["fixed","Restored missing order management scripts and styles in the release ZIP."]
  ]],
  ["5.0.0", "2026-10-14", [
    ["added","A visual listing template builder with reusable designs, starter layouts, previews and responsive styling.","listing-templates.html#_2-starter-layout-selection"],
    ["added","Account defaults and product-specific templates, including designs for a single product."],
    ["added","Listing description checks, HTML cleanup and mobile summaries."],
    ["added","An Edit eBay Listing workspace for titles, subtitles, SKUs, duration, condition, prices, stock, shipping, returns, payments and templates.","export-product.html#_3-the-edit-ebay-listing-workspace"],
    ["added","A per-listing choice to send or retain shipping details when updating eBay, with an account default."],
    ["added","Background product export, update and import queues with progress, failure details, retry and cancel controls."],
    ["added","Background order imports by date or order ID, with progress and duplicate checks."],
    ["added","Real-time imports after eBay confirms payment."],
    ["added","Variation-specific SKUs, pricing, stock, item specifics and photos by option value.","export-product.html#listing-variations"],
    ["added","An interactive category mapper with eBay category browsing and required item specifics."],
    ["added","Credential checks during setup. Editing an account preserves saved secrets."],
    ["added","Export All for the selected seller, with confirmation and automatic exclusion of ineligible products."],
    ["improved","Imports pause at API limits and resume when calls become available. The queue shows remaining calls, reset times, errors and a Resume Now control."],
    ["optimized","Refresh Products runs in the background with live progress and prevents overlapping runs."],
    ["improved","Admin actions verify requests and category mappings stay separate for each seller."],
    ["improved","Updates from eBay now sync variation details and photos and create newly listed variations in WooCommerce."],
    ["fixed","Updates from eBay preserve free shipping services."]
  ]],
  ["4.1.1", "2026-09-15", [
    ["fixed","Corrected calculated shipping settings and package details on export."],
    ["fixed","Kept Local Pickup available for products using eBay shipping."],
    ["fixed","Corrected custom category creation and category mapping."]
  ]],
  ["4.1.0", "2026-08-10", [
    ["added","Seller-specific exclusions for products and eBay items during import, export and updates.","configuration.html#_7-exclude-product-sync"],
    ["added","A product image column in Export Products."],
    ["added","Support for API calls and incoming real-time updates on servers without PHP SOAP."],
    ["added","A setting to prevent duplicate products when a matching SKU exists."],
    ["optimized","Background tasks and automatic order imports use Action Scheduler when available, with WP-Cron as a fallback. Existing schedules migrate on upgrade."],
    ["fixed","Corrected the Order Source column and order edit links under HPOS."],
    ["fixed","Resolved stock sync errors when the related order could not load."],
    ["fixed","Corrected translation of the background schedule label."],
    ["fixed","Restored WooCommerce shipping rates when eBay per-product shipping is disabled."]
  ]],
  ["4.0.0", "2026-07-16", [
    ["added","An interactive setup wizard for credentials and initial settings.","ebay-account-setup.html#option-a-the-interactive-setup-wizard"],
    ["improved","Updated the admin screens, activity logs, default settings, automatic sync and bundled modules."],
    ["fixed","Resolved category mapping timeouts and multi-account mapping and product refresh issues."],
    ["fixed","Corrected fixed-price listing creation and status messages during imports and updates."]
  ]],
  ["3.6.1", "2026-06-08", [
    ["added","Skip Zero Quantity Products can exclude out-of-stock eBay listings from import."],
    ["added","Imported item condition descriptions appear in the product editor."],
    ["improved","Compatibility with WordPress 7.0 and WooCommerce 10.8."],
    ["fixed","Corrected eBay category imports."]
  ]],
  ["3.6.0", "2026-06-02", [
    ["added","The eBay Notifications tab shows whether real-time sync events are active."],
    ["added","Product and order imports accept eBay IDs separated by your chosen delimiter."],
    ["added","Auto Create Missing Order Products creates missing catalog items during order imports."],
    ["added","Item condition descriptions are available on imported products."]
  ]],
  ["3.5.1", "2026-05-04", [
    ["fixed","Resolved SOAP parsing failures caused by outdated or unreachable eBay WSDL addresses."],
    ["improved","The connector can load the latest available eBay service description."],
    ["fixed","Per-product shipping now respects its enable or disable setting."],
    ["fixed","Products without eBay shipping data fall back to WooCommerce methods. Corrected misleading shipping availability messages."]
  ]],
  ["3.5.0", "2026-04-16", [
    ["added","Imported shipping details and eBay condition descriptions appear in the product editor."],
    ["added","A setting to enable or disable product shipping imports."],
    ["improved","Updated the plugin tabs and compatibility with WooCommerce 10.7 and WordPress 7.0."],
    ["fixed","Prevented duplicate product images."]
  ]],
  ["3.4.1", "2026-01-14", [
    ["improved","Compatibility with WooCommerce 10.4 and WordPress 6.9."],
    ["fixed","Resolved minor issues."]
  ]],
  ["3.4.0", "2025-12-10", [
    ["added","Product images in the Manage Products tab."],
    ["improved","Shipping costs refresh when a WooCommerce product changes."],
    ["improved","Compatibility with WooCommerce 10.3 and WordPress 6.9."],
    ["fixed","Corrected variation images and custom order statuses."]
  ]],
  ["3.3.0", "2025-08-07", [
    ["added","Optional deletion of a WooCommerce product when its eBay listing ends."],
    ["added","An option to end an eBay listing when its WooCommerce product is deleted."],
    ["improved","Compatibility with WooCommerce 10.0 and WordPress 6.8."],
    ["fixed","Restored automatic order imports, two-way syncing and manual imports of orders with variations."]
  ]],
  ["3.2.0", "2025-03-13", [
    ["added","Automatic order imports and bulk actions in Manage Orders."],
    ["improved","Compatibility with WooCommerce 9.8 and WordPress 6.7."],
    ["optimized","Reduced script and stylesheet loading time."]
  ]],
  ["3.1.2", "2025-01-20", [
    ["added","Custom condition IDs, live product counts during refresh and module licensing."],
    ["improved","Support for WooCommerce cart and checkout blocks, WooCommerce 9.5 and WordPress 6.7."],
    ["optimized","Improved loading times for scripts and styles."],
    ["fixed","Corrected product image exports."]
  ]],
  ["3.1.1", "2024-12-30", [
    ["added","A Refresh Products button for background updates from eBay."],
    ["added","A setting to control sync from WooCommerce to eBay."],
    ["improved","Clarified which settings apply to outgoing changes and updated real-time sync controls."]
  ]],
  ["3.1.0", "2024-08-29", [
    ["added","Separate logs for real-time sync events, pending action counts and controls to stop or resume background work."],
    ["improved","Individual removal of imported products, categories, category mappings and exported order entries."],
    ["improved","All default categories appear in General settings."],
    ["fixed","Resolved stalled background jobs and attached variation images to the correct options."],
    ["fixed","Corrected search results and counts for categories and products."],
    ["fixed","Corrected price rule placement and validation of minimum and maximum shipping times."]
  ]],
  ["3.0.1", "2024-07-09", [
    ["fixed","Resolved a database upgrade problem on stores running an older schema."]
  ]],
  ["3.0.0", "2024-06-28", [
    ["added","Sale price exports and status messages for real-time product updates."],
    ["added","Mapping from one WooCommerce category to both a store and a primary category, and from multiple WooCommerce categories to one eBay category."],
    ["added","Sorting and bulk enable or disable controls for price rules."],
    ["added","Support for WooCommerce High-Performance Order Storage (HPOS)."],
    ["added","A category column for exports, a source column and links to both product pages in Manage Products."],
    ["added","Controls for product update fields, marketplace site restrictions and image import timing."],
    ["added","Product creation locks to prevent duplicates, a Back button during account setup and progress indicators."],
    ["added","Mapping details in the product editor and store categories in category mapping actions."],
    ["optimized","Background processing for automatic sync and image imports, with faster loading of the account list."],
    ["improved","Updated tab feedback, import messages, settings defaults and the automatic sync workflow."],
    ["improved","Product exports now require saved general settings. Updates to eBay can include images and category specifications."],
    ["improved","Revised category specification displays and WordPress coding conventions."],
    ["fixed","Corrected EAN exports, price rule editing, duplicate imports, imported images and category selection."],
    ["fixed","Resolved missing pages on account deletion and errors when updating a product after deleting its linked account."],
    ["fixed","Fixed duplicate category mappings, special characters in category names and incorrect primary or secondary category assignments."],
    ["fixed","Corrected child category lists after a parent change, store mapping controls and mappings across multiple WooCommerce categories."],
    ["fixed","Restored category specifications after remapping, prevented duplicate attributes and corrected the product detail display."],
    ["fixed","Fixed SOAP compatibility with PHP 8.2, stalled background jobs, attachment data errors and order import page errors."]
  ]],
  ["2.5.3", "", [
    ["added","Product creation locks to prevent overlapping operations."],
    ["fixed","Resolved a background processing issue."]
  ]],
  ["2.5.2", "2023-10-05", [
    ["added","Product import counts and background image imports."],
    ["improved","Updated the code to follow WordPress conventions."],
    ["fixed","Corrected product import API calls and order listings, and resolved security and other minor issues."]
  ]],
  ["2.5.1", "2023-07-05", [
    ["added","Variable product exports."],
    ["fixed","Corrected an item listing issue."]
  ]],
  ["2.5.0", "", [
    ["added","Interrupted product imports can resume from the last batch. Products can also import in reverse order."],
    ["added","Order links on the eBay orders page and price rules for imports and exports."],
    ["added","Account connection messages and preselected settings."],
    ["improved","Real-time sync controls use enable and disable menus."],
    ["improved","Updated coding conventions and resolved code quality issues."]
  ]],
  ["2.4.1", "", [
    ["added","Date-based imports, screen options and support for importing, updating and syncing variations."],
    ["improved","Updated pagination, sorting and Sandbox behavior."]
  ]],
  ["2.4.0", "", [
    ["added","Filters for category imports and mapping, with primary, secondary and two StoreFront categories per product."],
    ["added","Multiple accounts with separate imports, exports and synchronization."],
    ["added","Variable product exports."],
    ["improved","Updated admin views, dynamic eBay options and the API used to retrieve products."],
    ["improved","Reorganized data storage and code to follow Envato conventions."]
  ]],
  ["2.3.0", "", [
    ["added","Automatic WooCommerce updates from eBay events and controls for received, sold, ended and listed items."],
    ["fixed","Resolved security issues."]
  ]],
  ["2.2.0", "", [
    ["added","Product updates in both directions, eBay shipping services, international shipping and destination selection."],
    ["improved","Updated the eBay API version."],
    ["fixed","Corrected country ID handling during order creation."]
  ]],
  ["2.1.1", "", [
    ["added","Automatic product exports with email reports and date selection for order imports."]
  ]],
  ["2.1.0", "", [
    ["improved","A calendar for choosing dates."],
    ["fixed","Corrected an order import issue."]
  ]],
  ["2.0.0", "", [
    ["optimized","Improved performance of the product, order and category APIs."],
    ["improved","Updated database queries and category cleanup. Product imports filter unwanted scripts and styles from eBay descriptions."]
  ]],
  ["1.0.0", "", [
    ["added","Initial release of WooCommerce eBay Connector."]
  ]]
];

const types = {
  all: "All Changes", added: "New Features", improved: "Enhancements",
  optimized: "Performance", fixed: "Bug Fixes"
};
const id = version => "v" + version.replaceAll(".", "-");
const titleCase = word => word[0].toUpperCase() + word.slice(1);
const badge = type => `<span class="cl-badge cl-badge-${type}">${titleCase(type)}</span>`;
const latest = releases[0][0];
const timeline = releases.map(([version, date, notes], index) => {
  const slug = id(version);
  const rows = notes.map(([type, note, guide]) => {
    const link = guide ? ` <a class="cl-guide" href="/woocommerce-ebay-connector/documentation/${guide}" aria-label="Read guide for ${note}">View guide →</a>` : "";
    return `<li class="cl-card-item" data-type="${type}">${badge(type)}<span>${note}${link}</span></li>`;
  }).join("");
  return `<section class="cl-card" id="${slug}-card" data-version="${slug}">
    <div class="cl-card-header">
      <div class="cl-card-version-wrap">
        <h2 class="cl-card-version" id="${slug}" tabindex="-1"><a class="header-anchor" href="#${slug}"><span>v${version}</span></a></h2>
        ${index === 0 ? '<span class="cl-card-badge-latest">Latest Release</span>' : ""}
      </div>
      <div class="cl-card-actions">
        ${date ? `<time class="cl-card-date" datetime="${date}">${date}</time>` : ""}
        <button type="button" class="cl-copy-link-btn" data-anchor="#${slug}" aria-label="Copy link to v${version}" aria-live="polite">🔗 Copy</button>
      </div>
    </div>
    <ul class="cl-card-items">${rows}</ul>
  </section>`;
}).join("");

const content = `<div class="cl-header-wrap">
  <h1 id="changelog" tabindex="-1"><a class="header-anchor" href="#changelog"><span>Changelog &amp; Version History</span></a></h1>
  <p class="cl-lead">See what changed in each release of WooCommerce eBay Connector. Select a change type to compare updates across versions.</p>
  <div class="cl-top-filter-bar">
    <div class="cl-filter-chips" role="group" aria-label="Filter changes">
      ${Object.entries(types).map(([key, text]) =>
        `<button type="button" class="cl-filter-btn${key === "all" ? " active" : ""}" data-filter="${key}" aria-pressed="${key === "all"}">${key === "all" ? "" : badge(key)}${text}</button>`
      ).join("")}
    </div>
    <button type="button" class="cl-ask-ai-inline-btn" id="cl-inline-ai-trigger"><span aria-hidden="true">✨</span> Ask AI About v${latest} →</button>
    <span class="cl-summary" role="status">${releases.length} releases</span>
  </div>
</div><div class="cl-timeline" id="cl-timeline-cards">${timeline}</div>`;

export default {
  name: "EbayChangelog",
  render() {
    return element("div", { innerHTML: content });
  },
  mounted() {
    const root = this.$el;
    const cards = [...root.querySelectorAll(".cl-card")];
    const filters = root.querySelectorAll(".cl-filter-btn");
    const controller = new AbortController();
    this.cleanup = () => controller.abort();
    const { signal } = controller;

    function filter(type) {
      for (const button of filters) {
        const active = button.dataset.filter === type;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      }
      let count = 0;
      for (const card of cards) {
        let visible = 0;
        for (const row of card.querySelectorAll(".cl-card-item")) {
          row.hidden = type !== "all" && row.dataset.type !== type;
          if (!row.hidden) visible++;
        }
        card.hidden = !visible;
        if (visible) count++;
      }
      root.querySelector(".cl-summary").textContent = count + (count === 1 ? " release" : " releases");
    }

    async function copyLink(button) {
      const url = new URL(button.dataset.anchor, location.href).href;
      try {
        await navigator.clipboard.writeText(url);
        button.textContent = "✓ Copied";
        setTimeout(() => { button.textContent = "🔗 Copy"; }, 1800);
      } catch {
        window.prompt("Copy this release link", url);
      }
    }

    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.filter) filter(button.dataset.filter);
      if (button.dataset.anchor) copyLink(button);
      if (button.id === "cl-inline-ai-trigger") {
        window.dispatchEvent(new CustomEvent("ebay:ask", {detail: "What’s new in version " + latest + "?"}));
      }
    }, { signal });

    // Reveal a version before VuePress scrolls to it, even when filtered out.
    document.addEventListener("click", event => {
      const link = event.target.closest("a");
      if (!link || link.pathname !== location.pathname) return;
      const card = cards.find(node => "#" + node.dataset.version === link.hash);
      if (card?.hidden) filter("all");
    }, { capture: true, signal });

    // Use VuePress's own heading links and active-section tracking.
    this.$nextTick(() => {
      if (signal.aborted) return;
      const sidebar = document.querySelector(".vp-sidebar-items");
      if (!sidebar) return;
      for (const [version, date] of releases) {
        const link = sidebar.querySelector('a[href$="#' + id(version) + '"]');
        if (!link) continue;
        link.dataset.date = version === latest ? "Latest" : date
          ? new Date(date).toLocaleDateString("en-US", {month: "short", year: "numeric", timeZone: "UTC"})
          : version === "1.0.0" ? "Initial" : "";
      }
      const pane = sidebar.closest(".vp-sidebar");
      function showVersion(first = false) {
        if (!pane || !matchMedia("(min-width: 720px)").matches) return;
        const selected = sidebar.querySelector("a[data-date].active") ||
          [...sidebar.querySelectorAll("a[data-date]")].find(a => a.hash === location.hash) ||
          sidebar.querySelector("a[data-date]");
        if (!selected) return;
        const y = selected.getBoundingClientRect().top - pane.getBoundingClientRect().top;
        if (first || y < 4 || y > pane.clientHeight - 40) pane.scrollTop += y - (first ? 106 : pane.clientHeight / 2);
      }
      showVersion(true);
      const watch = new MutationObserver(() => showVersion());
      watch.observe(sidebar, {attributes: true, attributeFilter: ["class"], subtree: true});
      signal.addEventListener("abort", () => watch.disconnect(), {once: true});
    });
  },
  beforeUnmount() {
    this.cleanup?.();
  }
};
