// On-device search. Keep answers and their source anchors together.
(() => {
  "use strict";
  const base = "/pos-for-woocommerce/";
  const topics = [];
  function guide(page, label, defaultPath = "") {
    const url = base + (page.includes("/") || page === "changelog" ? "" : "woocommerce-pos/") + page + ".html";
    return (anchor, title, keywords, answer, path = defaultPath) => {
      topics.push({ title, keywords, answer, path, url: url + "#" + anchor, label });
    };
  }

  const history = guide("changelog", "Changelog");
  history("changelog", "Changelog and version history", "release notes changelog versions changes updates history",
    "Browse POS releases from 7.4.2 back to 1.0.0. Select a version to open its release notes.");
  history("_7-4-2", "What’s new in POS 7.4.2", "latest version update changes release new features",
    "The register checks customer permissions, shows clearer names and validates coupons on the default cart. Drawer reports exclude duplicate amounts and unpaid orders. POS links work on activation and repeated mobile sign-in failures trigger a temporary limit.");
  history("_7-4-1", "POS 7.4.1", "version release",
    "Mobile & Desktop Connection adds QR pairing, PNG download and a searchable device list. The app connection password moved out of General. This update also fixes service worker registration.");
  history("_7-4-0", "POS 7.4.0", "version release",
    "This release adds ATUM compatibility and stock checks for online sales, speeds up order creation and moves order and stock notifications to background delivery when enabled.");

  guide("features", "Features")("key-features-of-woocommerce-pos", "WooCommerce POS features", "overview features capabilities work point of sale",
    "Manage outlets and cashiers from WordPress. Sell simple and variable products, scan barcodes, hold carts, split payments, print receipts and review drawer reports. Choose Master Stock if you need to sell offline.");
  guide("hardware-support", "Hardware Support")("minimum-system-requirements", "Register hardware requirements", "compatible devices hardware display resolution size tablet",
    "For the browser register, use a modern browser on a screen at least 7.5 inches across and 1280 pixels wide. Check the scanner, printer and payment terminal requirements before setting up the counter.");
  guide("multisite", "Multisite")("site-specific-settings", "WordPress multisite setup", "network multisite multiple sites",
    "Check the POS settings, outlets, agents and products for each site separately. The network administrator can manage plugin activation centrally.");
  const install = guide("installation", "Installation");
  install("essential-requirements", "System requirements", "minimum supported versions wordpress php woocommerce compatibility server",
    "Use WordPress 6.5 or later, WooCommerce 9.1 or later and PHP 7.4 or later. Enable the REST API and check the hosting and display requirements before setting up the register.");
  install("step-by-step-installation", "Install WooCommerce POS", "setup start activate download zip plugin installation",
    "Activate WooCommerce, upload the POS plugin ZIP and select Install Now, then Activate. Complete the setup wizard and create an outlet and a POS user.", "Plugins → Add New → Upload Plugin");
  install("license-activation", "Activate the license", "purchase code updates validation renew",
    "Find the purchase code in your Webkul order email or client area. Enter it on the License page. Once the license is active, check the WordPress Plugins page for updates.", "Point of Sale → License");
  install("the-pos-wizard", "Initial setup wizard", "configure started first launch onboarding",
    "Choose an inventory type and set the connection password for native apps. Check the web app branding and default customer, then create or import outlets.");
  install("_1-permalink-flush", "Fix a 404 on the POS page", "broken url link cannot open permalink rewrite page missing",
    "POS pages register automatically on activation. If the address returns a 404, select Save Changes under Permalinks, then retry the POS address.", "WordPress → Settings → Permalinks");
  install("_3-pos-panel-configurations", "Master Stock or Centralized Stock", "inventory type stock sync shared difference choose setup",
    "Choose Centralized Stock to sell from WooCommerce inventory while online. Choose Master Stock to manage quantities by outlet and take sales offline.", "Point of Sale → Settings → General → POS Panel Configurations");
  const admin = guide("admin-configuration", "Admin Configuration", "Point of Sale → Settings");
  admin("mobile-desktop-connection", "Pair a mobile or desktop app", "scan qr code connect device app connection password generate download png pairing invalid",
    "Set an App Connection Password and select Save. Choose Scan QR in the app and scan the current code. Download QR saves a PNG containing the store URL and password. Share it only with trusted staff. Sign in with your POS account after pairing.", "Point of Sale → Settings → Mobile & Desktop Connection");
  admin("connected-devices", "Manage connected devices", "list remove delete disconnect unregister mobile desktop app bulk search",
    "Filter by device type or search for a device. Check the platform and connection times. Choose Remove beneath one device, or select several, choose Remove and click Apply to clear those records.", "Mobile & Desktop Connection → Connected Devices");
  admin("invoice-printer", "Configure the invoice printer", "receipt page size logo template",
    "Select the invoice layout and page size. For thermal receipts sent through the direct print service, choose Epson TM-T88V Thermal Page. Other sizes open the browser print dialog.", "Point of Sale → Settings → Invoice Printer");
  admin("invoice-template-fonts", "Change invoice fonts", "receipt typeface font template",
    "In the invoice editor, use Default Settings for the whole invoice or set the font family on an individual field. These fonts apply to browser printing.", "Point of Sale → Invoice Templates → Edit → Editor");
  admin("endpoints", "Change the register address", "url login endpoint slug link",
    "Check the POS endpoint. The default is /pos. After changing it, save WordPress permalinks and update the links used by cashiers.", "Point of Sale → Settings → Endpoints");
  admin("wpml", "Translate the register", "languages wpml translation branding",
    "Use WPML String Translation for the login heading, footer branding and web app names. Products and categories follow the active WPML language.");
  const apps = guide("desktop-mobile", "Desktop & Mobile");
  apps("install-the-native-desktop-app", "Download the desktop app", "windows mac macos linux computer install",
    "Choose your platform in the download table. On Windows or Linux, extract the whole package and keep the support files together. Pair the app with the store before signing in.");
  apps("get-the-app-and-open-the-drawer", "Install the mobile app", "download android iphone ipad ios phone mobile",
    "Choose the Google Play or App Store link for your device. Pair the app with the store, sign in with the assigned POS account and enter the opening cash when prompted.");
  apps("install-the-desktop-pwa", "Install the browser PWA", "chrome web app shortcut progressive desktop browser",
    "Open the store’s POS address in Chrome and choose the install icon in the address bar. Launch the installed register in its own window. Browser installation skips native app pairing.");
  apps("tablet-application", "Install on a tablet", "android ipad safari home screen shortcut",
    "On an Android tablet, open the POS in Chrome and use Install and create shortcut. On iPad, open it in Safari, tap Share, choose Add to Home Screen and tap Add.");
  apps("pair-your-device", "Mobile sign-in issues", "login too many attempts failed limit blocked locked password cashier sign in",
    "After pairing, use the outlet’s POS user login. The app connection password is for pairing only. If repeated failed attempts trigger a limit, pause for up to 15 minutes before trying again.");
  const outlets = guide("outlets-users", "Outlets & POS Users");
  outlets("add-new-outlet", "Create a new outlet", "add setup branch location physical store",
    "Open Outlets and select Add New. Enter the outlet details, select its payment methods and save. Assign products and a POS user before the first sale.", "Point of Sale → Outlets");
  outlets("import-outlets", "Import outlets from CSV", "bulk upload outlets file",
    "Use the outlet import screen to upload a CSV in the required format. Check the imported outlets before assigning cashiers and products.", "Point of Sale → Outlets");
  outlets("adding-a-pos-user", "Add a cashier to an outlet", "new setup create assign user agent staff login account operator",
    "Create the outlet first. Enter the new user’s details, assign the correct outlet and save. Give each cashier their own POS login.", "Point of Sale → Users → Add New");
  outlets("editing-a-pos-user", "Change cashier details", "edit update user agent assignment",
    "Find the cashier in Users and choose Edit under their name. Review the account and assigned outlet before saving.", "Point of Sale → Users");
  outlets("product-assignment", "Assign products to an outlet", "add item missing products catalog enable",
    "Open the outlet and check its assigned products. Enable the items you want to sell and check stock for each variation. Use Bulk Assignment to edit multiple outlets together.", "Point of Sale → Outlets");
  const bulk = guide("bulk-assignment", "Bulk Assignment", "Point of Sale → Outlets → Bulk Assignment");
  bulk("reading-the-sheet", "Bulk product assignment", "assign stock price status spreadsheet variation outlet paste excel inventory",
    "Find the product or variation and edit Stock, Price or Status under the correct outlet. Paste a block from your spreadsheet if needed. Review the highlighted changes and click Save Changes.");
  bulk("custom-columns", "Custom outlet columns", "custom fields text number shelf supplier",
    "Use custom columns for details such as a shelf location or supplier reference. Choose Text, Long text or Number and fill in the cells for each outlet.");
  guide("guide/outlet-pricing", "Per-Outlet Pricing")("setting-an-outlet-price", "Set an outlet price", "different price pricing variation branch product",
    "Edit the Price cell for the product or variation under the outlet. Press Enter and select Save Changes. Delete the cell value and save to use the WooCommerce price again.", "Point of Sale → Outlets → Bulk Assignment");
  const atum = guide("guide/atum-inventory", "ATUM Inventory");
  atum("atum-inventory-management", "ATUM inventory compatibility", "atum integration stock master centralized setup",
    "Compatibility starts when ATUM and WooCommerce stock management are active. Master Stock sales affect outlet quantities only. Centralized Stock uses shared WooCommerce quantities and respects ATUM’s out-of-stock threshold.");
  atum("stock-check-before-an-online-order-is-created", "Not enough stock at payment", "available insufficient stock threshold overselling error reject atum",
    "With ATUM and Centralized Stock, online orders are checked against current quantities and thresholds. Reduce or remove the listed items and retry. Resync products if stock changed outside the register.");
  guide("guide/stock-visibility", "Stock Visibility")("_1-display-stock-setting-enabled", "Show or hide stock quantities", "display show stock count inventory visibility showing missing",
    "At the register, set Display Stock to Enable or Disable and select Save Settings. The choice applies to all registers at the outlet.", "POS → Settings → Other Settings");
  guide("guide/out-of-stock-products", "Out of Stock Products")("showing-out-of-stock-products-at-the-register", "Show out-of-stock products", "sold out missing hide out stock products",
    "Enable Show Out of Stock Products in POS Panel Configurations. Items with no stock appear with a badge. They remain unavailable for sale until restocked.", "Point of Sale → Settings → General");
  const agent = guide("pos-agent-guide", "POS Agent Guide");
  agent("accessing-the-pos-system", "Sign in to the register", "login user agent access dashboard url",
    "Open the store’s POS address, normally /pos, and sign in with the POS user assigned to the outlet. Check the endpoint with your administrator if the address has changed.");
  agent("_4-barcode-scanning", "Scan a barcode", "barcode reader scanner code 128",
    "Use a Code-128 label generated by SKU or product ID. Scan it at the register, confirm the matching item appears in the cart and adjust the quantity if needed.");
  agent("product-search-methods", "Find a product", "search catalog sku category scan item cart",
    "Search by name or SKU, browse a category or scan the barcode. For a variable product, select the matching variation before adding it to the cart.");
  agent("product-filters-badges", "Filter products by attribute", "quick filters featured on sale badge catalog",
    "Open Filters to narrow products by their attributes. Choose On Sale or Featured for a quick selection. Sale items also display an On Sale badge.");
  agent("customer-display-in-cart", "Add or edit a customer", "create update manage customer name permission account privileged allowed found id default",
    "Go online, search for the customer and check the name and email. An authorized operator can add or update customers. By default, accounts with additional roles are protected. Ask an administrator to review denied edits.", "Register → Search or add new customer");
  agent("managing-returns", "Check a refund or return", "refund return order amount status",
    "Find the original sale and review the order details, refund amount and status. For a website order refunded in WooCommerce, check the refund details in POS before taking further action.");
  guide("products-inventory", "Products & Inventory")("how-barcode-generation-works", "Generate and print barcodes", "barcode label sku product id scanner bulk slips",
    "Select the products and choose Generate Barcode by ID or Generate Barcode by SKU. Choose Print Barcode, match the barcode type and enter the number of slips.", "Point of Sale → Products");
  guide("custom-products", "Custom Products")("adding-custom-product", "Add a custom product", "new manual product item unlisted",
    "For an item missing from the website catalog, choose the plus button in the register. Enter its name and price, then choose Add to put it in the cart.");
  guide("hold-cart", "Hold Cart")("how-to-hold-a-cart", "Hold and resume a cart", "park save pending retrieve hold sale order restore",
    "Choose Hold Cart and enter a note that identifies the sale. To resume, open Hold Sale, find the matching note and review the cart before taking payment.", "POS → Order → Hold Sale");
  const orders = guide("orders-drawers", "Orders & Drawers");
  orders("offline-orders", "Sell offline and sync orders", "offline mode sales work without internet sync order reconnect network",
    "Offline selling requires Master Stock. Sales stay on the register until you reconnect. Open Offline Sales and use Sync Order to send pending orders to WooCommerce. Reconnect before adding customers or applying coupons.", "POS → Order → Offline Sales");
  orders("order-emails", "POS order emails", "customer email notifications delayed receipt mail scheduled",
    "Check Enable Mails at POS end. Order emails are queued in the background. If they are delayed, check the woocommerce-emails group in Scheduled Actions.", "WooCommerce → Status → Scheduled Actions");
  orders("checkout-process", "Take payment and print an invoice", "checkout print receipt invoice order payment pay",
    "Review the cart, choose Pay and record the customer’s payment. When POS Invoice Option is enabled, choose Print Invoice on the success screen.");
  const checkout = guide("guide/checkout-discounts-coupons", "Checkout", "Pay → Apply Coupon");
  checkout("_3-apply-a-woocommerce-coupon", "Apply a coupon", "coupon code redeem checkout",
    "Go online, select Pay and choose Apply Coupon. Enter the WooCommerce code and click Apply. Check that the coupon appears in the totals before taking payment.");
  checkout("_4-woocommerce-coupon-restrictions-at-pos", "Coupon rejected on the default cart", "invalid failed coupon restrictions error working minimum spend limit",
    "Check the spend range, eligible products, expiry date and usage limits. Reconnect if offline. Version 7.4.2 fixes coupon validation on the default cart.");
  checkout("_2-apply-a-manual-discount", "Apply a manual discount", "discount percentage fixed reduce cart checkout",
    "Select Apply Discount at checkout. Choose percentage or fixed amount, enter the value and check the revised total.", "Pay → Apply Discount");
  guide("guide/checkout-fees", "Checkout Fees")("_2-add-a-custom-fee", "Add a checkout fee", "surcharge card fee service charge",
    "Choose Take Fee at checkout, give the fee a name and enter a fixed amount or percentage. Review the updated order summary.", "Pay → Take Fee");
  const pay = guide("payment-terminal", "Payments");
  pay("adding-a-new-payment-method", "Add a payment method", "configure enable missing payment method outlet cash card",
    "Select Add New, enter the payment name, slug and description, enable it and save. Assign the method to the outlet to make it available at checkout.", "Point of Sale → Settings → Payment");
  pay("split-payments", "Split a payment", "split bill cash card partial multiple methods",
    "At checkout, enter the amount covered by the first method, then allocate the balance to another enabled method. Check that the entire total is covered.");
  guide("payment-terminal-integration", "Payment Terminals")("supported-payment-terminals-with-webkul-point-of-sale", "Connect a payment terminal", "card reader machine stripe square linkly paypal integration",
    "Check the supported terminal list and the connector for your reader. Configure that integration and assign its payment method to the outlet. A manually added method only records the payment.");
  const drawer = guide("cash-drawer", "Cash Drawer");
  drawer("opening-the-cash-drawer", "Open the cash drawer", "start shift opening balance amount float",
    "Count the cash already in the till. Enter that amount when prompted at sign-in. The administrator controls the opening amount prompt in POS Panel Configurations.");
  drawer("close-counter", "Close the cash drawer", "end shift close counter reconcile difference balance variance",
    "Compare the expected amount with the cash you count. Review payments, refunds and changes, enter the actual closing amount and confirm the drawer closure.", "Cashier → Close Counter");
  const report = guide("guide/z-report", "Z Report");
  report("section-3-printed-z-report", "Print a Z report", "drawer report wrong shift closing print duplicate unpaid incorrect time timezone",
    "Use Print Drawer Report for a mid-shift snapshot or close the drawer for the final report. Version 7.4.2 excludes unpaid orders and duplicate amounts. Check the WordPress timezone if printed times look wrong.", "Cashier → Close Counter");
  report("section-4-drawer-reports-history-at-pos", "Reprint a drawer report", "past history reprint z report shift previous",
    "Open Print Drawer Reports, filter by date and check the shift details before printing the saved report.", "Cashier → Print Drawer Reports");
  guide("reports", "Reports")("accessing-sales-reports", "View sales reports", "analytics transactions date cashier reports order",
    "Choose Order, Transactions, Customer or Stock. Set the date range and use the report filters to review activity.", "Point of Sale → Reports");
  const print = guide("guide/direct-printing", "Direct Printing", "Point of Sale → Settings → Printing");
  print("setting-up-the-print-service", "Set up direct printing", "printer thermal connect configure setup printer print service receipt",
    "Install the print service app on the till computer, connect it to your print account and assign printer types. Connect POS with the service API key and choose the printers in Printing.");
  print("receipts-and-drawer-reports", "Browser print dialog opens", "thermal printer receipt fallback direct printing invoice page size problem",
    "Check that the service app is running and the thermal printer is available. Select Epson TM-T88V Thermal Page for receipts and drawer reports. Other sizes and failed direct jobs use the browser dialog.");
  print("barcode-labels", "Print ZPL labels", "barcode zpl printer label slips",
    "Set up a label printer in the print service, select it in Printing and use Print Barcode on the product.", "Point of Sale → Products → Print Barcode");
  guide("guide/cart-experience", "Cart Settings")("_1-open-the-appearance-settings", "Change the cart layout", "cart total collapsed newest item first submit button quantity edit",
    "Under POS UI Modes, choose the initial totals display, Submit Button on Item Expand and Newest Cart Item First. Save and reload the register.", "Point of Sale → Settings → Appearance");
  guide("guide/variation-layouts", "Variation Layouts")("section-1-variation-view-configuration", "Choose a variation layout", "variable product view size color grid list card table",
    "Choose Card, Table or List view in Appearance to change how cashiers select product variations.", "Point of Sale → Settings → Appearance");
  guide("guide/notification-tones", "Notification Tones")("turning-tones-on-for-the-store", "Enable notification sounds", "beep tone audio feedback keypad",
    "Enable POS audio in General. Review the outlet tones and the register’s Audio Settings for product taps, keypad presses and drawer closing.", "Point of Sale → Settings → General");
  guide("whatsappnot", "WhatsApp")("automatic-message-sending", "Send WhatsApp receipts", "whatsapp greetings order automatic message notifications",
    "Configure the WhatsApp integration, then turn on Send Automatic Order receipt to client in WhatsApp Greetings. Check the manual receipt option if staff should send receipts on demand.", "Point of Sale → Settings → General");
  guide("faq-notes", "FAQ & Notes")("product-limitations", "Supported product types", "simple variable backorder products limitations",
    "Use simple and variable products at the register. Handle backorders through your online store.");
  guide("help-center", "Help Center")("still-need-help", "Contact POS support", "help support ticket contact",
    "Review the pre-ticket checklist, then open a support ticket with the version, inventory type and steps to reproduce the issue. Keep passwords and pairing codes private.");
  guide("troubleshooting", "Troubleshooting")("error-message-index", "Look up an error", "error problem troubleshooting fix",
    "Match the message to the error index. Check connectivity, the affected outlet and the operator account before retrying.");


  // Older releases are matched only by version number.
  history("_7-3-1", "Release 7.3.1", "", "Restored missing variation attributes on POS orders and added a way to backfill earlier orders.");
  history("_7-3-0", "Release 7.3.0", "", "Direct printing supports thermal receipts, ZPL labels and PDF documents. Outlets can have their own thermal printer.");
  history("_7-2-0", "Release 7.2.0", "", "Bulk Assignment lets you edit stock, status and prices for products and variations across outlets.");
  history("_7-1-1", "Release 7.1.1", "", "Fixed invoice template widths and added thermal paper dimensions in millimeters.");
  history("_7-1-0", "Release 7.1.0", "", "Added WPML compatibility and updated how the plugin handles configuration data.");
  history("_7-0-1", "Release 7.0.1", "", "Added an optional Submit button for editing expanded cart items.");
  history("_7-0-0", "Release 7.0.0", "", "Introduced fixed and percentage fees at checkout and collapsible cart totals.");
  history("_6-7-7", "Release 6.7.7", "", "Corrected variation taxes in Table and Card views.");
  history("_6-7-6", "Release 6.7.6", "", "Added Z report generation and printing.");
  history("_6-7-5", "Release 6.7.5", "", "Added multiple prices and product filters based on attributes.");
  history("_6-7-4", "Release 6.7.4", "", "Updated the component used for license management.");
  history("_6-7-3", "Release 6.7.3", "", "Corrected how product attributes work with variations.");
  history("_6-7-2", "Release 6.7.2", "", "Improved POS security and reduced the time needed to create an order.");
  history("_6-7-1", "Release 6.7.1", "", "Fixed debit calculations for drawer balances.");
  history("_6-7-0", "Release 6.7.0", "", "Corrected issues with table creation and loading product variations.");
  history("_6-6-0", "Release 6.6.0", "", "Added support for WordPress multisite.");
  history("_6-5-2", "Release 6.5.2", "", "Corrected variation selection when searching by SKU or barcode and fixed currency formatting.");
  history("_6-5-1", "Release 6.5.1", "", "Resolved configuration file creation and custom variation selection issues.");
  history("_6-5-0", "Release 6.5.0", "", "Out-of-stock products stay hidden from the register unless configured to appear.");
  history("_6-4-1", "Release 6.4.1", "", "Fixed outlet reporting and shipping cart behavior for variable products.");
  history("_6-4-0", "Release 6.4.0", "", "Corrected outlet synchronization for variable products and fixed the setup wizard layout.");
  history("_6-3-2", "Release 6.3.2", "", "Improved register performance and removed unused code.");
  history("_6-3-1", "Release 6.3.1", "", "Fixed how emails handle placeholders.");
  history("_6-3-0", "Release 6.3.0", "", "Improved validation of text fields and how the plugin displays text.");
  history("_6-2-1", "Release 6.2.1", "", "Updated customer selection and default customer handling.");
  history("_6-2-0", "Release 6.2.0", "", "Improved authentication for POS requests and fixed default customer selection.");
  history("_6-1-0", "Release 6.1.0", "", "Corrected reports with HPOS enabled and improved iPhone PWA compatibility.");
  history("_6-0-0", "Release 6.0.0", "", "Fixed validation when the configured default customer had been deleted.");
  history("_5-2-1", "Release 5.2.1", "", "Corrected date selection in reports and image sizing in recommended plugin notices.");
  history("_5-2-0", "Release 5.2.0", "", "Fixed pagination for products, outlets and POS users in the admin panel.");
  history("_5-1-0", "Release 5.1.0", "", "Corrected coupon calculations for tax-inclusive and tax-exclusive prices and offline receipt printing.");
  history("_5-0-0", "Release 5.0.0", "", "Fixed discount validation and product detail display in order summaries.");
  history("_4-3-0", "Release 4.3.0", "", "Fixed the interaction between multiple coupons and custom discounts.");
  history("_4-2-0", "Release 4.2.0", "", "Corrected searches for customers and orders by full or partial customer names.");
  history("_4-1-0", "Release 4.1.0", "", "Added an installation link in the wizard and improved SKU barcode handling in translated registers.");
  history("_4-0-0", "Release 4.0.0", "", "Added payment information to the cashier’s daily sales view and updated the setup wizard.");
  history("_3-6-4", "Release 3.6.4", "", "Added change totals at closing and support for scanning SKU barcodes into the cart.");
  history("_3-6-3", "Release 3.6.3", "", "Added a dark theme and a button for synchronizing offline orders.");
  history("_3-6-2", "Release 3.6.2", "", "Updated the register interface and improved application loading.");
  history("_3-6-1", "Release 3.6.1", "", "Corrected reports, POS user deactivation and totals for orders with tax.");
  history("_3-6-0", "Release 3.6.0", "", "Introduced invoice templates that can be selected separately for each outlet.");
  history("_3-5-0", "Release 3.5.0", "", "Added reports at the register and additional translations.");
  history("_3-4-0", "Release 3.4.0", "", "Added register page routing and a setting for POS emails.");
  history("_3-3-1", "Release 3.3.1", "", "Updated admin navigation and the layout of the settings page.");
  history("_3-3-0", "Release 3.3.0", "", "Introduced the installable PWA, offline caching, a setup wizard and CSV import for outlets.");
  history("_3-2-0", "Release 3.2.0", "", "Added inline price editing and customer discounts.");
  history("_3-1-2", "Release 3.1.2", "", "Corrected receipt styling, barcode generation and initial drawer amounts.");
  history("_3-1-1", "Release 3.1.1", "", "Updated receipt formatting and fixed product loading, master stock updates and tax-inclusive discounts.");
  history("_3-1-0", "Release 3.1.0", "", "Corrected offline order identifiers, tax calculations and currency display in order details.");
  history("_3-0-1", "Release 3.0.1", "", "Introduced centralized inventory and corrected held cart behavior.");
  history("_3-0-0", "Release 3.0.0", "", "Introduced split payments and updated the register interface.");
  history("_2-2-1", "Release 2.2.1", "", "Added reports filtered by payment method and outlet.");
  history("_2-2-0", "Release 2.2.0", "", "Introduced custom products and barcode support for variable products.");
  history("_2-1-2", "Release 2.1.2", "", "Added percentage coupons and corrected offline invoice printing.");
  history("_2-1-1", "Release 2.1.1", "", "Corrected coupon handling at the register and updated customer search.");
  history("_2-1-0", "Release 2.1.0", "", "Introduced outlet stock allocation and bulk assignment.");
  history("_2-0-1", "Release 2.0.1", "", "Fixed drawer timestamps and added an Epson TM-T88V thermal printer setting.");
  history("_2-0-0", "Release 2.0.0", "", "Added shipping by customer address and updated order summaries and invoices.");
  history("_1-2-0", "Release 1.2.0", "", "Fixed outlet creation and added customer form fields.");
  history("_1-1-0", "Release 1.1.0", "", "Corrected offline invoices, order balances and the register login form.");
  history("_1-0-0", "Release 1.0.0", "", "Initial release of WooCommerce Point of Sale.");

  const ignored = new Set("a an and are as at be by can cannot could did do does for from get has have how i in into is it its me my of on or our please should the their this to use want we what when where which who why will with would you your pos woo wc woocommerce plugin set up".split(" "));
  const aliases = {
    inventory: "stock", till: "register", branch: "outlet", location: "outlet",
    agent: "cashier", user: "cashier", operator: "cashier", staff: "cashier",
    synchronise: "sync", synchronize: "sync", synchronization: "sync", syncing: "sync",
    creating: "add", create: "add", adding: "add", setting: "setup", configuring: "setup",
    configure: "setup", installation: "install", installing: "install", licence: "license",
    connecting: "connect", connected: "connect", connection: "connect", pairing: "pair",
    scanning: "scan", printing: "print", printed: "print", opening: "open",
    closing: "close", pricing: "price", applying: "apply", selling: "sell",
    payments: "payment", refunding: "refund", returns: "return", deleting: "remove", delete: "remove"
  };
  function words(value) {
    const tokens = value.toLowerCase().replace(/\bset up\b/g, "setup").replace(/\b(?:sign|log)[ -]?in\b/g, "login").replace(/\bz[ -]?report/g, "zreport").replace(/\bwhat[’']s\b/g, "what").replace(/\bv(?=\d+\.\d+\.)/g, "").match(/[a-z0-9]+(?:\.[0-9]+)*/g) || [];
    return tokens.filter(t => t.length > 1 && !ignored.has(t)).map(t => {
      const key = t === "status" ? t : t.replace(/([^s])s$/, "$1");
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
    ["latest version", "_7-4-2"], ["latest release", "_7-4-2"], ["version", "_7-4-2"], ["new", "_7-4-2"],
    ["setup printer", "setting-up-the-print-service"], ["requirement", "essential-requirements"],
    ["install", "step-by-step-installation"], ["setup", "the-pos-wizard"],
    ["stock", "_3-pos-panel-configurations"], ["stock sync", "_3-pos-panel-configurations"],
    ["offline", "offline-orders"], ["sync", "offline-orders"], ["sync order", "offline-orders"],
    ["outlet", "add-new-outlet"], ["cashier", "adding-a-pos-user"], ["barcode", "how-barcode-generation-works"],
    ["report", "accessing-sales-reports"], ["drawer", "opening-the-cash-drawer"],
    ["drawer report", "section-3-printed-z-report"], ["print", "setting-up-the-print-service"],
    ["login", "accessing-the-pos-system"], ["customer", "customer-display-in-cart"],
    ["payment", "adding-a-new-payment-method"], ["coupon", "_3-apply-a-woocommerce-coupon"],
    ["receipt", "checkout-process"], ["printer", "setting-up-the-print-service"],
    ["app", "mobile-desktop-connection"], ["connect device", "mobile-desktop-connection"], ["stock not showing", "_1-display-stock-setting-enabled"],
    ["password", "mobile-desktop-connection"], ["atum", "atum-inventory-management"]
  ]);
  function rank(query) {
    const terms = [...new Set(words(query))];
    if (!terms.length && /\bwhat (does|can|is)\b/i.test(query)) terms.push("feature");
    if (!terms.length) return [];
    const phrase = " " + terms.join(" ") + " ";
    const version = terms.find(t => /^\d+\.\d+\.\d+$/.test(t));
    const preferred = version ? "_" + version.replaceAll(".", "-") : commonQuestions.get(terms.join(" "));
    const results = [];
    for (const {topic, title, keywords, body} of index) {
      if (!version && !topic.keywords) continue;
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
      if (main) score += 40;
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
    ["Pair an app", "How do I scan the QR code to pair my app?"],
    ["Add a cashier", "How do I add a cashier to an outlet?"],
    ["Offline sales", "How do I sync offline orders?"],
    ["Barcodes", "How do I generate and print barcodes?"],
    ["Split payment", "How do I split a payment between cash and card?"],
    ["Hold cart", "How do I hold and resume a cart?"],
    ["Direct printing", "How do I set up direct printing?"],
    ["Z report", "How do I print a Z report?"],
    ["What’s new", "What’s new in version 7.4.2?"],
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
          <h2 class="wk-ai-modal-title" id="wk-ai-title"><span aria-hidden="true">✨</span> POS Search Assistant</h2>
          <button type="button" class="wk-ai-modal-close" id="wk-ai-close" aria-label="Close assistant">×</button>
        </header>
        <div class="wk-ai-search-box-wrap">
          <input class="wk-ai-search-input-field" id="wk-ai-input" type="search" autocomplete="off" autofocus
            aria-label="Ask about WooCommerce POS" maxlength="240" placeholder="How do I sync offline orders?">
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
      button.title = "Search the POS guide (" + shortcut + ")";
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
          create("p", "", "Ask about outlets, checkout, printing or stock, or choose a suggested question above."));
        results.append(intro);
        return;
      }
      const [best, ...related] = rank(query);
      const card = create("section", "wk-ai-answer-card");
      results.append(card);
      if (!best) {
        card.append(create("h3", "wk-ai-answer-title", "No matching topic found"),
          create("p", "wk-ai-answer-body", "Try a shorter phrase such as “offline sales” or “receipt printer”."));
        const actions = create("div", "wk-ai-card-footer");
        actions.append(link("wk-ai-doc-link-btn", "Browse the Help Center →", base + "woocommerce-pos/help-center.html"),
          link("wk-ai-full-text", "Troubleshooting", base + "woocommerce-pos/troubleshooting.html"));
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
    document.addEventListener("click", event => {
      const ask = event.target.closest("[data-pos-question]");
      if (!ask) return;
      input.value = ask.dataset.posQuestion;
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
    else window.addEventListener("pos:mounted", startNavbar, {once: true});
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
