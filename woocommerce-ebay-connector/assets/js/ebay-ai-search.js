// Local search for the WooCommerce eBay Connector guide. Each topic links to its source.
(() => {
  "use strict";
  const base = "/woocommerce-ebay-connector/";
  const topics = [];
  function guide(page, label, defaultPath = "") {
    return (anchor, title, keywords, answer, path = defaultPath) => {
      const url = base + "documentation/" + (page ? page + ".html" : "") + (anchor ? "#" + anchor : "");
      topics.push({ title, keywords, answer, path, url, label });
    };
  }

  const history = guide("changelog", "Changelog");
  history("changelog", "Changelog and version history", "release notes changelog changes versions history releases",
    "Browse the release notes from v5.1.1 back to v1.0.0. Choose a version or filter the updates by new features, enhancements, performance or fixes.");
  history("v5-1-1", "What’s new in version 5.1.1", "latest version latest release update upgrade v5.1.1",
    "Product imports now continue when eBay rejects a request for shipping services from a business policy. The connector uses shipping details from the listing when available.");
  history("v5-1-0", "Release v5.1.0", "version 5.1.0",
    "Version 5.1.0 adds Seller OAuth, Marketplace Account Deletion, the seller dashboard and Sync Monitor. You can also export newly published products and manage shipments, cancellations and refunds.");
  history("v5-0-0", "Release v5.0.0", "version 5.0.0", "A visual listing template builder with reusable designs, starter layouts, previews and responsive styling. Account defaults and product-specific templates, including designs for a single product.");
  history("v4-1-1", "Release v4.1.1", "version 4.1.1", "Corrected calculated shipping settings and package details on export. Kept Local Pickup available for products using eBay shipping.");
  history("v4-1-0", "Release v4.1.0", "version 4.1.0", "Seller-specific exclusions for products and eBay items during import, export and updates. A product image column in Export Products.");
  history("v4-0-0", "Release v4.0.0", "version 4.0.0", "An interactive setup wizard for credentials and initial settings. Updated the admin screens, activity logs, default settings, automatic sync and bundled modules.");
  history("v3-6-1", "Release v3.6.1", "version 3.6.1", "Skip Zero Quantity Products can exclude out-of-stock eBay listings from import. Imported item condition descriptions appear in the product editor.");
  history("v3-6-0", "Release v3.6.0", "version 3.6.0", "The eBay Notifications tab shows whether real-time sync events are active. Product and order imports accept eBay IDs separated by your chosen delimiter.");
  history("v3-5-1", "Release v3.5.1", "version 3.5.1", "Resolved SOAP parsing failures caused by outdated or unreachable eBay WSDL addresses. The connector can load the latest available eBay service description.");
  history("v3-5-0", "Release v3.5.0", "version 3.5.0", "Imported shipping details and eBay condition descriptions appear in the product editor. A setting to enable or disable product shipping imports.");
  history("v3-4-1", "Release v3.4.1", "version 3.4.1", "Compatibility with WooCommerce 10.4 and WordPress 6.9. Resolved minor issues.");
  history("v3-4-0", "Release v3.4.0", "version 3.4.0", "Product images in the Manage Products tab. Shipping costs refresh when a WooCommerce product changes.");
  history("v3-3-0", "Release v3.3.0", "version 3.3.0", "Optional deletion of a WooCommerce product when its eBay listing ends. An option to end an eBay listing when its WooCommerce product is deleted.");
  history("v3-2-0", "Release v3.2.0", "version 3.2.0", "Automatic order imports and bulk actions in Manage Orders. Compatibility with WooCommerce 9.8 and WordPress 6.7.");
  history("v3-1-2", "Release v3.1.2", "version 3.1.2", "Custom condition IDs, live product counts during refresh and module licensing. Support for WooCommerce cart and checkout blocks, WooCommerce 9.5 and WordPress 6.7.");
  history("v3-1-1", "Release v3.1.1", "version 3.1.1", "A Refresh Products button for background updates from eBay. A setting to control sync from WooCommerce to eBay.");
  history("v3-1-0", "Release v3.1.0", "version 3.1.0", "Separate logs for real-time sync events, pending action counts and controls to stop or resume background work. Individual removal of imported products, categories, category mappings and exported order entries.");
  history("v3-0-1", "Release v3.0.1", "version 3.0.1", "Resolved a database upgrade problem on stores running an older schema.");
  history("v3-0-0", "Release v3.0.0", "version 3.0.0", "Sale price exports and status messages for real-time product updates. Mapping from one WooCommerce category to both a store and a primary category, and from multiple WooCommerce categories to one eBay category.");
  history("v2-5-3", "Release v2.5.3", "version 2.5.3", "Product creation locks to prevent overlapping operations. Resolved a background processing issue.");
  history("v2-5-2", "Release v2.5.2", "version 2.5.2", "Product import counts and background image imports. Updated the code to follow WordPress conventions.");
  history("v2-5-1", "Release v2.5.1", "version 2.5.1", "Variable product exports. Corrected an item listing issue.");
  history("v2-5-0", "Release v2.5.0", "version 2.5.0", "Interrupted product imports can resume from the last batch. Products can also import in reverse order. Order links on the eBay orders page and price rules for imports and exports.");
  history("v2-4-1", "Release v2.4.1", "version 2.4.1", "Date-based imports, screen options and support for importing, updating and syncing variations. Updated pagination, sorting and Sandbox behavior.");
  history("v2-4-0", "Release v2.4.0", "version 2.4.0", "Filters for category imports and mapping, with primary, secondary and two StoreFront categories per product. Multiple accounts with separate imports, exports and synchronization.");
  history("v2-3-0", "Release v2.3.0", "version 2.3.0", "Automatic WooCommerce updates from eBay events and controls for received, sold, ended and listed items. Resolved security issues.");
  history("v2-2-0", "Release v2.2.0", "version 2.2.0", "Product updates in both directions, eBay shipping services, international shipping and destination selection. Updated the eBay API version.");
  history("v2-1-1", "Release v2.1.1", "version 2.1.1", "Automatic product exports with email reports and date selection for order imports.");
  history("v2-1-0", "Release v2.1.0", "version 2.1.0", "A calendar for choosing dates. Corrected an order import issue.");
  history("v2-0-0", "Release v2.0.0", "version 2.0.0", "Improved performance of the product, order and category APIs. Updated database queries and category cleanup. Product imports filter unwanted scripts and styles from eBay descriptions.");
  history("v1-0-0", "Release v1.0.0", "version 1.0.0", "Initial release of WooCommerce eBay Connector.");
  guide("features", "Features")("", "eBay connector features", "features capabilities overview plugin work supported functions",
    "Connect multiple sellers, map categories, import listings and paid orders, and export WooCommerce products. Choose which fields to sync and manage stock and order actions for each seller.");
  guide("features", "Features")("_6-supported-global-ebay-marketplaces", "Supported eBay marketplaces", "countries regions global sites international marketplaces",
    "Check the list of supported marketplaces before connecting a seller. Choose the site where you sell in Store Info so you can use its categories and listing rules.");
  guide("features", "Features")("ebay-motors-vehicle-fitment-compatibility", "Vehicle fitment for eBay Motors", "vehicle compatibility parts car fitment epid motors extension",
    "For vehicle-specific parts, review the eBay Item Compatibility extension and the fitment requirements for your listing category.");
  guide("comparison", "Comparison")("woocommerce-ebay-plugin-comparison-table", "Compare eBay connectors", "compare comparison alternatives competitors vs other plugins",
    "Use the comparison table to check the features you need, including seller accounts, listing workflows and order management. Review the licensing section before choosing a connector.");

  const install = guide("installation", "Installation");
  install("system-requirements", "System requirements", "minimum version php wordpress hosting extensions soap ssl requirements",
    "Use WordPress 6.7 or later, WooCommerce 10.0 or later and PHP 7.4 or later. Check HTTPS, cURL, OpenSSL, JSON and mbstring. The PHP SOAP extension is optional.");
  install("installation-via-wordpress-admin", "Install the connector", "install plugin zip upload download activation",
    "Activate WooCommerce first. Upload the connector ZIP, select Install Now and activate the plugin. Look for WC Ebay Connector under Webkul WC Addons.", "Plugins → Add Plugin → Upload Plugin");
  install("license-activation", "Activate your license", "license key licence activation purchase code pending validation",
    "Find WooCommerce eBay Connector, check the purchase source and enter your purchase code. Select Activate and complete any verification prompts.", "Webkul WC Addons → License");
  install("module-translation", "Translate the plugin", "language translation localization multilingual",
    "Follow the module translation guide to prepare language files for the connector in your WordPress site language.");

  const setup = guide("ebay-account-setup", "Account setup", "Webkul WC Addons → WC Ebay Connector");
  setup("option-a-the-interactive-setup-wizard", "Connect your eBay seller account", "connect account setup wizard first steps getting started integration link store configure",
    "Choose Let’s Go! and enter your store name, marketplace and environment. Enter the eBay User ID, verify the matching application keys and authorize the seller. To reopen the wizard, choose Add Account → Open Setup Wizard.");
  setup("step-2-create-an-application-generate-keys", "Get eBay developer keys", "api keys credentials developer portal application app id client id client secret certification cert id dev id keyset",
    "Sign in to the eBay Developers Program. Enter an application name and create a keyset for Production or Sandbox. Copy the App ID and Cert ID into the matching API Keys step. Keep the Cert ID private.", "eBay Developer Portal → Application Keys");
  setup("step-4-optional-sandbox-account-setup", "Test with a Sandbox seller", "sandbox test user testing testuser demo environment",
    "Register a Sandbox user in the eBay Developer Portal and verify you can sign in on the Sandbox site. Choose Sandbox in Store Info, use the full TESTUSER_ prefix and enter Sandbox keys.", "Setup wizard → Store Info");
  setup("_3-multi-account-management", "Manage multiple eBay accounts", "multiple sellers add second another switch accounts stores multi account",
    "Select Add Account and authorize each seller separately, even when they share an app. Select Manage Account beside a connected seller and check the environment before syncing.", "WC Ebay Connector → Account List");
  setup("seller-authorization", "Authorize or reconnect a seller with OAuth", "setup seller authorization reconnect oauth sign in permissions grant access fulfillment token expired invalid credentials login",
    "Choose Connect to eBay or Reconnect to eBay and sign in as the original seller. Approve access and select Refresh permissions. Paid order imports need Fulfillment access. Reconnecting the same seller preserves mappings.", "Seller authorization → Sync features and permissions");
  setup("seller-authorization", "Set the OAuth callback and RuName", "oauth redirect name runame callback url accepted declined urls user tokens",
    "Copy the HTTPS Callback URL from Seller authorization. In the Developer Portal, use it for both accepted and declined URLs on the matching redirect. Enable OAuth and paste the resulting redirect name into the RuName field in WordPress.", "Application Keys → User Tokens");
  setup("marketplace-account-deletion", "Set up Marketplace Account Deletion", "account deletion privacy notifications register endpoint production app closure gdpr",
    "As an administrator, select Production. Enter an existing App ID before copying the values. Use a public HTTPS domain with pretty permalinks. Sellers using the same App ID on this site share the endpoint. Check data retention needs before enabling delivery.", "API Keys → Marketplace Account Deletion");
  setup("ebay-notification-fields", "Where to paste the endpoint URL and verification token", "notification endpoint url verification token edit alerts email greyed out disabled developer portal",
    "Select Marketplace Account Deletion and save an alert email first. Choose Edit, paste Endpoint URL into Marketplace account deletion notification endpoint and paste Verification token into the field of the same name. Save, then save your Production keys in WordPress before sending a test.", "eBay Developer Portal → Alerts & Notifications");
  setup("_4-real-time-ebay-api-limits-monitor", "Check API usage and limits", "quota api limits remaining calls usage reset daily throttle",
    "Select Check API limits for the seller. Review endpoints running low, remaining calls and reset times. Sellers using the same App ID share a quota.", "Account List → Check API limits");

  const settings = guide("configuration", "Configuration", "Manage Account → Settings");
  settings("_1-general-settings", "Configure seller settings", "settings configuration configure general defaults",
    "Choose an account, open Settings and review General. Set import defaults, duplicate handling and order options. Review shipping, returns and sync separately for each seller.", "Manage Account → Settings → General");
  settings("product-catalog-import-settings", "Choose product import defaults", "import defaults status draft published pending zero quantity active listings skip images",
    "Set a fallback category, choose Draft, Published or Pending Review and decide how to download images. For date-based imports, the active listing filter and the zero quantity filter work separately.", "Settings → General");
  settings("product-catalog-import-settings", "Handle duplicate SKUs during import", "duplicate sku detected prevent import matching existing products variations",
    "Check the conflicting SKU first. In Prevent Duplicate Products (Import), choose Update to match an unsynced SKU. Create new leaves a reused SKU blank on the new product. Check parent and variation SKUs before retrying.", "Settings → General");
  settings("product-export-fulfillment-settings", "Link an existing listing by SKU", "prevent duplicate products export link existing listing match sku",
    "Check that the SKU identifies the correct item. Choose Update under Prevent Duplicate Products (Export) to link and revise a matching listing. Choose Create new only for a separate listing.", "Settings → General");
  settings("automatic-mapping-order-import", "Import orders with missing products", "waiting for product missing order items auto create unmapped products",
    "Map or import the missing item so the waiting order can resume. Enable Auto Create Missing Order Products if you want the connector to create missing catalog items during order import.", "Settings → General");
  settings("_2-shipping-listing-policies", "Configure shipping and handling", "shipping policies rates carriers calculated flat international weight dimensions dispatch checkout",
    "Choose the shipping type, service, destinations and dispatch time. For calculated shipping, check the package type, weight and dimensions. Review Send Shipping On Product Update before revising existing listings.", "Settings → Shipping/Listing");
  settings("_3-return-policy-settings", "Set a return policy", "return policy accepted window buyer pays returns exchange",
    "Choose whether you accept returns under Define Return Policy. If you do, set the refund option, return period and who pays for return shipping.", "Settings → Return");
  settings("_4-price-rules", "Adjust prices with price rules", "price rules pricing markup margin increase decrease percentage fixed discount fees",
    "Select Add Price Rule, set the price range and choose a fixed or percentage adjustment. Choose Increase or Decrease, enable the rule and apply it to imports or exports. Save and check one item in range.", "Settings → Price Rules");
  settings("_5-real-time-sync-settings", "Set up two-way real-time sync", "stock sync inventory synchronization two way bidirectional real time updates fields product changes",
    "Configure each direction separately. Select incoming events and Fields To Update, then choose which updates to send to eBay. Save and test one mapped product. Review its quantity mode if stock differs.", "Settings → Real Time Sync");
  settings("csv-stock-updates", "Sync stock after a WooCommerce CSV import", "csv import quantity stock inventory batch update spreadsheet",
    "Enable Real Time Sync under WooCommerce to Ebay. The built-in importer queues stock changes for linked listings. Variations use the parent listing. Check the imported quantity and outbound exclusions if a listing did not change.", "Settings → Real Time Sync");
  settings("_6-ebay-notifications-event-rules", "Enable real-time order notifications", "configure setup real time order import webhook event rules paid order notifications subscriptions",
    "Enable Real Time Sync for eBay to WooCommerce and Real-Time Order Import. Check that Paid order shows Enabled under eBay Notifications. If it stays pending, refresh seller permissions and save Real Time Sync again.", "Settings → eBay Notifications");
  settings("_7-exclude-product-sync", "Exclude products from sync", "exclude block skip disable prevent syncing product sku item id allow export",
    "Select WooCommerce products to block outbound updates. For incoming changes, add eBay Item IDs or SKUs. Save Exclusion Settings. To undo an exclusion, select the entry and allow import or export.", "Settings → Exclude Product Sync");
  settings("sync-monitor", "Check seller and sync health", "dashboard sync monitor account health status seller activity",
    "Check the seller, environment, connection and enabled sync directions. Select a status card to inspect completed or failed jobs, or open Sync Monitor for more detail.", "Manage Account → Dashboard");
  settings("sync-activity", "Find and retry a failed job", "retry failed jobs queue processing stuck pause resume sync monitor background tasks activity",
    "Filter Activity by order ID, listing ID, product ID or SKU. Open Details to find the cause. Retry fetching if retrieval failed. For an individual failure, correct the record before retrying. Use Queues to pause or resume work.", "Sync Monitor → Activity");
  settings("sync-notifications", "Check notification delivery", "missed events webhook delivery polling recovery notification status",
    "Filter by listing or order ID. Compare the last delivery with the next check and see whether a notification or a later recovery check processed the change.", "Sync Monitor → Notifications");
  settings("seller-logs", "Find seller logs and set retention", "logs retention debug history severity cleanup days",
    "Filter WooCommerce Logs by source, severity and time. Use Open store logs for older entries. In Log settings, choose 10 to 90 days for seller activity and seller-specific logs.", "Sync Monitor → WooCommerce Logs");

  const category = guide("category-mapping", "Category mapping", "Manage Account → Categories");
  category("importing-ebay-categories", "Import eBay categories", "import categories download primary marketplace taxonomy category tree",
    "Choose Create Primary Categories From eBay for marketplace categories or Create StoreFront/Custom Categories From eBay for your shop. Wait for the background import to finish before mapping.");
  category("storefront-export", "Export categories to StoreFront", "export storefront categories custom shop hierarchy update subscription",
    "You need an active eBay Store subscription and authorization for eBay Stores. Select WooCommerce categories, choose Export / update on eBay and apply the action.", "Categories → Export Categories");
  category("step-by-step-category-selection", "Map a WooCommerce category to eBay", "map category mapping leaf category not mapped product category error",
    "Choose the WooCommerce category on the left. On the right, drill down to an eBay category with no further subcategories. Save the pair, review required item specifics and retry any blocked export.", "Manage Account → Category Mapping");
  category("how-to-map-multiple-categories-in-one-session", "Map several categories at once", "bulk batch map multiple categories rows",
    "Select Add another row for each pair. Choose a store category and an eBay leaf category in each row. Save and check that each row reaches Saved.", "Category Mapping → Map Category");
  category("_7-automatic-category-mapping-enable-automapping", "Map categories automatically", "automapping auto mapping matching names fallback",
    "Import categories first, then enable automapping. Imports use an existing category mapping first, then a matching name when available, then the configured default category.", "Settings → General");

  const listings = guide("product-listing", "Product listing", "Manage Account → Products");
  listings("_2-importing-products-from-ebay", "Import products from eBay", "import listings products items catalog download from ebay by id date range all",
    "Choose Import All for active listings, Import Date-wise for a listing start range shorter than 120 days, or Import By ID for specific items. Match the ID separator, choose Import From eBay and check the queue.");
  listings("_3-updating-products-from-ebay", "Refresh mapped products", "update products from ebay refresh revisions manually existing listings",
    "Select the mapped products, choose Update From Ebay Store and apply the action. For the reverse direction choose Update to ebay Store. Check which fields allow manual updates in Real Time Sync.");
  listings("_4-rate-limit-auto-pause-resume", "Resume a queue paused by an API limit", "api rate limit paused queue throttling resume now quota exhausted",
    "Check the reset time under Check API limits. The queue pauses to protect the shared allowance. Once calls are available, let it resume or use Resume Now.");
  listings("_5-supported-product-types-compatibility-matrix", "Supported product types", "product types variable simple auction virtual downloadable compatibility",
    "Review the import and export matrix for your product type. Simple and variable products are supported. Virtual and downloadable products are excluded.");
  listings("item-specifics", "Show item specifics on the storefront", "additional information display attributes show hide imported specifics frontend",
    "Choose Show for eBay Item Specifics in WooCommerce Additional information. Check the Additional information tab on an imported product with saved specifics.", "Settings → General");

  const publish = guide("export-product", "Export products", "Manage Account → Export Products");
  publish("export-selected-products", "Export products to eBay", "export publish list products items create listings send catalog to ebay",
    "Check category mapping and required details in Edit eBay Listing. Select the products, choose Export to eBay and click Apply. Review the queue and confirm that each listing has an eBay ID.");
  publish("export-all", "Export your entire catalog", "export all products full catalog bulk mass upload",
    "Choose Export All to queue the eligible catalog for this seller. Check exclusions first. Excluded products are skipped.");
  publish("native-woocommerce-products-all-products-bulk-export", "Bulk export from the WooCommerce product list", "bulk export selected products all products menu",
    "Select products and choose Export/Update on eBay for the correct seller. Click Apply and check skipped or invalid items before retrying.", "Products → All Products");
  publish("first-publication", "Automatically export newly published products", "automatic export new products first publish auto listing",
    "Enable Automatically export new products under WooCommerce to Ebay for each seller. Save before first publication. Check mappings, required specifics and exclusions. Eligible public, unprotected simple and variable products enter the queue.", "Settings → Real Time Sync");
  publish("general-settings", "Choose how much stock to list", "inventory quantity mode shared independent custom allocate stock deduction separate reduce overselling",
    "Follow WooCommerce stock uses store inventory. Allocate part of WooCommerce stock limits the eBay quantity and a sale reduces both. Custom quantity keeps eBay stock separate, so an eBay sale leaves store stock unchanged.", "Edit eBay Listing → General");
  publish("general-settings", "Edit listing identifiers and photos", "brand ean upc isbn mpn barcode identifiers title subtitle gallery image photos",
    "Check the brand and required identifiers for the category. Leaving an identifier blank during an update preserves the eBay value. Use the store gallery or reorder up to 12 custom photos.", "Edit eBay Listing → General");
  publish("listing-variations", "Set variation prices, quantities and photos", "variable products variations variants sizes colors pictures photos pricing sku",
    "Expand each variation to adjust its SKU, price, quantity and item specifics. Use the same specific names across variations. Choose one attribute for photos and add up to 12 images per value.", "Edit eBay Listing → Variations");
  publish("item-specifics", "Fix missing required item specifics", "required item specifics missing attributes category aspects brand size export error",
    "Check the selected eBay leaf category. Fill all required values, including brand or identifiers where required, save the listing and retry the export.", "Edit eBay Listing → Item Specifics");
  publish("shipping-return-policies", "Override shipping or returns for a product", "per product override shipping returns policy package update",
    "Choose a listing-specific shipping or return policy. For calculated services check dimensions and weight. Under Shipping on Update to eBay, choose the account setting, Always send or Don’t send.", "Edit eBay Listing → Shipping");
  publish("listing-payments", "Require immediate payment", "payments buy it now immediate payment buyer instructions",
    "Enable Require Immediate Payment on Buy It Now where appropriate. Enter any buyer instructions in Payment Instructions Note and choose Save eBay Item.", "Edit eBay Listing → Payments");
  publish("template-studio", "Apply a template to one listing", "apply assign listing template studio default preview description",
    "Choose the account default, a saved design, a custom design for this product or None for a plain description. Preview the result before exporting.", "Edit eBay Listing → Template Studio");
  const design = guide("listing-templates", "Listing templates", "Manage Account → Listing Templates");
  design("_2-starter-layout-selection", "Create a listing template", "design html listing templates builder layouts custom description",
    "Choose Add New Template and select a starter layout. Customize the elements and colors, preview the result and publish the template before assigning it.");
  design("_4-code-view-ebay-policy-compliance", "Check template HTML and merge tags", "html code view active content scripts css tags template policy",
    "Use Code View to review the generated HTML and dynamic tags. Use HTTPS for media and avoid scripts, forms and external stylesheets.");

  const orders = guide("order-management", "Order management", "Manage Account → Orders");
  orders("manual-order-import", "Import paid eBay orders", "import orders manually fetch by order ids date sales",
    "Choose Import By Date for a UTC creation range of up to 120 days within available history, or Import By Order Ids and choose a separator. Select Import From eBay and check the queue.");
  orders("automated-scheduled-import", "Schedule automatic order imports", "scheduled automatic order import sync cron interval frequency minutes paid orders",
    "Confirm Seller OAuth has Fulfillment access. Set Scheduled Order Import to 15, 30 or 60 minutes for this seller. Disabled stops scheduled discovery. Real-time order import is controlled separately.", "Settings → General");
  orders("_3-order-processing-inventory-flow", "How imported orders affect customers and inventory", "buyer email guest account matching customer creation stock reduction order emails",
    "The connector matches the billing email to an existing WordPress account or records a guest order. Stock changes depend on the listing quantity mode. Standard WooCommerce order emails are suppressed for imported eBay sales.");
  orders("anonymized-ebay-orders", "Review orders after account deletion", "anonymize deletion order privacy logs buyer personal data erasure open shipping address removed fmebay privacy",
    "Check fmebay-privacy for review tasks and failed processing. Matching Production orders lose buyer details and existing notes but retain products, totals, status and the eBay link. Review open orders before shipping. WordPress accounts remain intact.", "WooCommerce → Status → Logs");
  orders("_4-high-performance-order-storage-hpos-native-order-source-column", "Find eBay orders in WooCommerce", "hpos high performance order storage source column legacy compatibility",
    "Use the Order Source column to identify eBay orders. The connector supports HPOS and legacy order storage.", "WooCommerce → Orders");
  orders("order-actions", "Enable order actions and permissions", "order actions permissions signing setup required financial signatures signing key sandbox verification",
    "Enable only the actions you need and check their status. Reconnect the seller for missing access. If signing setup is required, create a signing key for the matching application and environment.", "Settings → Order actions");
  orders("original-sale", "Check the original buyer total", "original sale amount currency breakdown taxes discounts fees total",
    "Follow Store Order ID to WooCommerce and select Refresh from eBay. Compare the original total and currency with Seller Hub and review the line details before taking action.", "WooCommerce → Orders");
  orders("shipment", "Send shipment tracking to eBay", "ship package shipping fulfillment send tracking number carrier partial shipment",
    "Choose Send shipping fulfillment. Select the items and quantities, enter the actual UTC ship time and supply the carrier code and tracking number together or leave both blank. Review and confirm the package, then check the fulfillment ID.", "WooCommerce → Orders → eBay");
  orders("refunds", "Issue a full or partial refund", "issue refund money back amount item quantity partial return payment",
    "Choose Issue a refund. Check confirmed and pending amounts, then choose a full refund or a partial refund by amount, item or quantity. Select the reason and review before confirming. Check settlement before sending another refund.", "WooCommerce → Orders → eBay");
  orders("cancellations", "Cancel an order or respond to a buyer", "cancel orders cancellation request buyer approve decline",
    "Refresh payment, shipment and request status. For an eligible order, select Cancel order on eBay and review the reason and quantities. For a buyer request, check the deadline before approving or declining.", "WooCommerce → Orders → eBay");
  orders("action-history", "Check a pending order action", "action history activity awaiting confirmation needs review pending status retry",
    "Open View activity and check the latest result. Use Refresh status for a pending action instead of resending it. For Needs review, check Seller Hub and use Verify reference when offered.", "WooCommerce → Orders → eBay");

  const faq = guide("faqs", "Troubleshooting");
  faq("diagnostics", "Compare records with WP-CLI", "cli wp cli commands compare orders pilot status diagnostic",
    "Ask a site administrator to check the seller ID and run the comparison for a short UTC date range. Compare orders, active listings or shipping services using the commands in the guide.");
  faq("account-deletion-verification", "Troubleshoot account deletion verification", "setup required verification failed test notification signature unverified badge",
    "Save the Production keys and send a test notification from eBay. If verification fails, check the App ID and save its endpoint and token again. Verified means a signed delivery was accepted. Check the privacy log for processing results.", "Settings → eBay Notifications");
  faq("_3-orders-not-importing-automatically", "Why are orders not importing?", "orders not syncing missing orders stopped import failed trouble automatic",
    "Check the seller’s Fulfillment permission and payment status. Verify the real-time subscription or import schedule. Inspect the order queue for missing products or failed retrievals before retrying.");
  faq("how-do-order-statuses-map-between-ebay-and-woocommerce", "Complete orders after shipment", "order status automatically complete processing fully shipped default",
    "Set the initial order status in General. In Order actions, enable automatic refresh and completion on full shipment. Only Processing orders qualify, and a partial shipment does not trigger completion.");
  faq("why-are-my-product-images-not-showing-on-ebay", "Fix missing product images", "images not showing inaccessible url https photo missing upload failed",
    "Check that the image opens publicly over HTTPS without a sign-in prompt. Use photos at least 500 pixels on the longest side and retry the export after fixing access.");
  faq("_4-background-image-import-paused-or-slow", "Troubleshoot slow image imports", "background image import stuck slow paused photos download action scheduler",
    "The connector imports product data before it downloads images. Check the remaining image count in the account banner. If processing is paused, choose Resume Background Process.");
  faq("how-is-the-plugin-licensed-and-what-happens-when-support-expires", "Licensing and subscription fees", "price cost pricing monthly fees subscription support expires license purchase",
    "The guide describes a one-time license for a single WordPress installation. Check the licensing terms and included support period for your purchase.");
  faq("where-can-i-find-error-logs-and-debug-information", "Inspect scheduled actions and errors", "scheduled actions scheduler debug error logs fmebay queue system",
    "Open Scheduled Actions and filter by the fmebay group. Under Logs, select the relevant connector source to inspect errors.", "WooCommerce → Status");
  guide("help-center", "Help Center")("common-error-code-diagnostic-directory", "Resolve eBay listing errors", "error codes invalid item country missing postal location tag item country api errors",
    "Match the exact message in the diagnostic table. For an invalid or missing Item.Country value, check the seller’s country and postal location before retrying the listing.");
  guide("support", "Support")("webkul-helpdesk-ticket-system", "Contact Webkul support", "support ticket helpdesk contact assistance report bug",
    "Open a Webkul helpdesk ticket. Include the affected workflow, steps to reproduce and the exact error. Remove personal information, keys and tokens from screenshots and logs.");

  // Ignore conversational words and normalize common merchant vocabulary before scoring.
  const ignored = new Set("a an and are as at be by can could did do does for from get has have help how i in into is it its me my of on or our please should the their this to use want we what when where which who why will with would you your ebay woocommerce woo wc connector plugin set up".split(" "));
  const aliases = {
    categories: "category", mapping: "map", mapped: "map",
    configuring: "configure", syncs: "sync", synchronize: "sync", synchronise: "sync",
    synchronization: "sync", syncing: "sync", synced: "sync", inventory: "stock",
    shipments: "shipment", shipping: "ship", shipped: "ship", refunding: "refund",
    automatically: "auto", automatic: "auto", importing: "import", imported: "import",
    exporting: "export", exported: "export", deleting: "deletion", delete: "deletion",
    pricing: "price", publishing: "publish", published: "publish", connecting: "connect",
    connected: "connect", installing: "install", installation: "install", cancelled: "cancel",
    cancellation: "cancel", authorise: "authorize", licence: "license",
    authorisation: "authorization", verification: "verify"
  };
  function words(value) {
    const tokens = value.toLowerCase().replace(/\bset up\b/g, "setup").replace(/e[- ]bay/g, "ebay").replace(/\bv(?=\d+\.\d+\.)/g, "").match(/[a-z0-9]+(?:\.[0-9]+)*/g) || [];
    return tokens.filter(t => t.length > 1 && !ignored.has(t)).map(t => {
      const key = t.replace(/([^s])s$/, "$1");
      return Object.hasOwn(aliases, t) ? aliases[t] : Object.hasOwn(aliases, key) ? aliases[key] : key;
    });
  }

  // Title phrases take priority over individual keywords and incidental mentions in answers.
  const index = topics.map(topic => ({
    topic, title: words(topic.title), keywords: words(topic.keywords), body: new Set(words(topic.answer))
  }));
  // Broad questions should lead to the main workflow before specialized cases.
  const commonQuestions = new Map([
    ["changelog", "changelog"], ["release note", "changelog"], ["version history", "changelog"],
    ["latest version", "v5-1-1"], ["latest release", "v5-1-1"], ["version", "v5-1-1"],
    ["account", "option-a-the-interactive-setup-wizard"],
    ["setup", "option-a-the-interactive-setup-wizard"],
    ["configure", "_1-general-settings"],
    ["oauth", "seller-authorization"], ["setup oauth", "seller-authorization"],
    ["import", "_2-importing-products-from-ebay"],
    ["export", "export-selected-products"],
    ["import order", "manual-order-import"], ["order import", "manual-order-import"],
    ["order", "manual-order-import"], ["order sync", "automated-scheduled-import"],
    ["sync order", "automated-scheduled-import"],
    ["stock", "general-settings"], ["sync", "_5-real-time-sync-settings"],
    ["product sync", "_5-real-time-sync-settings"], ["sync product", "_5-real-time-sync-settings"],
    ["notification", "_6-ebay-notifications-event-rules"],
    ["configure notification", "_6-ebay-notifications-event-rules"],
    ["setup notification", "_6-ebay-notifications-event-rules"],
    ["queue", "sync-activity"], ["support queue system", "sync-activity"],
    ["account deletion", "marketplace-account-deletion"],
    ["deletion", "marketplace-account-deletion"],
    ["ship", "_2-shipping-listing-policies"],
    ["price", "how-is-the-plugin-licensed-and-what-happens-when-support-expires"]
  ]);
  function rank(query) {
    const terms = [...new Set(words(query))];
    if (!terms.length && /\bwhat (does|can|is)\b/i.test(query)) terms.push("features");
    if (!terms.length) return [];
    const phrase = " " + terms.join(" ") + " ";
    const version = terms.find(t => /^\d+\.\d+\.\d+$/.test(t));
    const preferred = version ? "v" + version.replaceAll(".", "-") : commonQuestions.get(terms.join(" "));
    const results = [];
    for (const {topic, title, keywords, body} of index) {
      let score = 0, hits = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 9;
        else if (keywords.includes(term)) score += 6;
        else if (term.length >= 4 && title.some(t => t.startsWith(term))) score += 4;
        else {
          if (body.has(term)) score++;
          continue;
        }
        hits++;
      }
      const main = preferred && topic.url.endsWith("#" + preferred);
      if (version && !main) continue;
      if (!main && hits < Math.ceil(terms.length * 0.5)) continue;
      if (main) score += 12;
      const heading = " " + title.join(" ") + " ";
      if (heading === phrase) score += 25;
      else if (heading.includes(phrase)) score += 7;
      if ((" " + keywords.join(" ") + " ").includes(phrase)) score += 5;
      results.push({topic, score: score + hits / Math.max(1, title.length)});
    }
    results.sort((a,b) => b.score - a.score);
    if (!results.length) return [];
    return results.filter(({score}) => score >= results[0].score * 0.4).slice(0, 4);
  }

  const suggestions = [
    ["Seller setup", "How do I connect my eBay seller account?"],
    ["Export products", "How do I export products to eBay?"],
    ["Import orders", "How do I import paid orders?"],
    ["Stock sync", "How does two-way stock sync work?"],
    ["Map categories", "How do I map a category?"],
    ["Account deletion", "How do I set up Marketplace Account Deletion?"],
    ["Sync Monitor", "How do I retry a failed job?"],
    ["Refunds", "How do I issue a partial refund?"],
    ["What’s new", "What’s new in version 5.1.1?"],
    ["Changelog", "Changelog"]
  ];

  function create(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    return el;
  }
  function link(className, text, href) {
    const el = create("a", className, text);
    el.href = href;
    return el;
  }

  function init() {
    if (document.getElementById("wk-ai-modal")) return;
    const modal = create("dialog", "wk-ai-modal-overlay");
    modal.id = "wk-ai-modal";
    modal.setAttribute("aria-labelledby", "wk-ai-title");
    modal.innerHTML = `
      <div class="wk-ai-modal-container">
        <header class="wk-ai-modal-header">
          <h2 class="wk-ai-modal-title" id="wk-ai-title"><span aria-hidden="true">✨</span> eBay Search Assistant</h2>
          <button type="button" class="wk-ai-modal-close" id="wk-ai-close" aria-label="Close assistant">×</button>
        </header>
        <div class="wk-ai-search-box-wrap">
          <input class="wk-ai-search-input-field" id="wk-ai-input" type="search" autocomplete="off" autofocus
            aria-label="Ask about WooCommerce eBay Connector" maxlength="240" placeholder="How do I import eBay orders?">
          <button type="button" class="wk-ai-search-clear" id="wk-ai-clear" aria-label="Clear search">×</button>
        </div>
        <div class="wk-ai-modal-scroll">
          <div class="wk-ai-suggestions-wrap" aria-label="Suggested questions"></div>
          <div class="wk-ai-modal-results" id="wk-ai-results" aria-live="polite"></div>
        </div>
        <footer class="wk-ai-modal-footer"><span>Searches this guide on your device</span><span><kbd>Esc</kbd> to close</span></footer>
      </div>`;
    const input = modal.querySelector("#wk-ai-input");
    const results = modal.querySelector("#wk-ai-results");
    const clear = modal.querySelector("#wk-ai-clear");
    const scroll = modal.querySelector(".wk-ai-modal-scroll");
    const chips = modal.querySelector(".wk-ai-suggestions-wrap");
    const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl+K";

    function open() {
      if (!modal.open) modal.showModal();
      input.focus();
      input.select();
    }
    function trigger(floating) {
      const button = create("button", floating ? "wk-ai-floating-trigger" : "wk-ai-trigger-btn");
      button.id = floating ? "wk-ai-floating-trigger" : "wk-ai-search-trigger";
      button.type = "button";
      button.title = "Search the eBay guide (" + shortcut + ")";
      button.setAttribute("aria-label", floating ? "Search with AI" : "Ask AI");
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-controls", modal.id);
      button.setAttribute("aria-keyshortcuts", "Control+k Meta+k");
      const sparkle = create("span", floating ? "wk-ai-floating-sparkle" : "wk-ai-badge-icon", "✨");
      sparkle.setAttribute("aria-hidden", "true");
      button.append(sparkle, create("span", floating ? "wk-ai-floating-text" : "wk-ai-btn-text",
        floating ? "Search with AI" : "Ask AI"), create("kbd", floating ? "wk-ai-floating-kbd" : "wk-ai-kbd", shortcut));
      button.addEventListener("click", open);
      return button;
    }

    function render() {
      const query = input.value.trim();
      clear.classList.toggle("visible", !!input.value);
      scroll.scrollTop = 0;
      results.replaceChildren();
      if (!query) {
        const intro = create("div", "wk-ai-intro");
        intro.append(create("div", "wk-ai-idea", "💡"), create("h3", "", "What do you need help with?"),
          create("p", "", "Ask about your eBay account, listings or orders, or choose a suggested question above."));
        results.append(intro);
        return;
      }
      const [best, ...related] = rank(query);
      const card = create("section", "wk-ai-answer-card");
      results.append(card);
      if (!best) {
        card.append(create("h3", "wk-ai-answer-title", "No matching topic found"),
          create("p", "wk-ai-answer-body", "Try a shorter phrase such as “order import” or “missing item specifics”."));
        const actions = create("div", "wk-ai-card-footer");
        actions.append(link("wk-ai-doc-link-btn", "Browse the Help Center →", base + "documentation/help-center.html"),
          link("wk-ai-full-text", "Search the full guide", base + "llms-full.txt"));
        card.append(actions);
        return;
      }
      const item = best.topic;
      card.append(create("span", "wk-ai-answer-badge", "✦ " + item.label),
        create("h3", "wk-ai-answer-title", item.title), create("div", "wk-ai-answer-body", item.answer));
      if (item.path) card.append(create("div", "wk-ai-path-badge", item.path));
      const actions = create("div", "wk-ai-card-footer");
      const copy = create("button", "wk-ai-copy-btn", "Copy answer");
      copy.id = "wk-copy-answer-btn";
      copy.type = "button";
      copy.addEventListener("click", async () => {
        const text = [item.title, item.answer, item.path, location.origin + item.url].filter(Boolean).join("\n\n");
        try {
          await navigator.clipboard.writeText(text);
          copy.textContent = "Copied";
          setTimeout(() => { copy.textContent = "Copy answer"; }, 1800);
        } catch {
          const field = create("textarea", "wk-ai-manual-copy");
          field.readOnly = true;
          field.value = text;
          field.setAttribute("aria-label", "Selected answer to copy manually");
          copy.replaceWith(create("span", "", "Copy the selected text manually."), field);
          field.focus();
          field.select();
        }
      });
      actions.append(link("wk-ai-doc-link-btn", "Read full guide →", item.url), copy);
      card.append(actions);
      if (related.length) results.append(create("h4", "wk-ai-related-head", "Related topics"));
      for (const {topic} of related) {
        const row = link("wk-ai-match-item", "", topic.url);
        row.append(create("div", "wk-ai-match-title", topic.title),
          create("div", "wk-ai-match-snippet", topic.path || topic.label));
        results.append(row);
      }
    }

    for (const [label, question] of suggestions) {
      const chip = create("button", "wk-ai-chip", label);
      chip.type = "button";
      chip.title = question;
      chip.addEventListener("click", () => {
        input.value = question;
        render();
        input.focus();
      });
      chips.append(chip);
    }
    input.addEventListener("input", render);
    clear.addEventListener("click", () => {
      input.value = "";
      render();
      input.focus();
    });
    modal.querySelector("#wk-ai-close").addEventListener("click", () => modal.close());
    modal.addEventListener("click", event => {
      if (event.target === modal || event.target.closest("a")) modal.close();
    });
    window.addEventListener("ebay:ask", event => {
      input.value = event.detail;
      render();
      open();
    });
    // Handle the assistant shortcut before VuePress. Leave "/" for its standard search.
    window.addEventListener("keydown", event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k" && !event.altKey) {
        event.preventDefault();
        event.stopImmediatePropagation();
        open();
      } else if (modal.open && event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        modal.close();
      }
    }, true);
    document.body.append(modal, trigger(true));
    const navbar = trigger(false);
    function placeTrigger() {
      const box = document.querySelector(".vp-navbar .search-box");
      if (box && box.previousElementSibling !== navbar) box.before(navbar);
    }
    // VuePress may replace the navbar on a layout change.
    const app = document.getElementById("app");
    function startNavbar() {
      placeTrigger();
      new MutationObserver(placeTrigger).observe(app, {childList: true, subtree: true});
    }
    if (app?.__vue_app__) startNavbar();
    else window.addEventListener("ebay:mounted", startNavbar, {once: true});
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
