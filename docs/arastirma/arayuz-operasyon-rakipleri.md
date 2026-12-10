# UI and workflow research: operations-style competitors and built-in label tools

Research date: 2026-12-10. Scope: Veeqo, Ordoro, ShipHero, Rollo Ship, Shopify Shipping, eBay Labels, Etsy Shipping Labels, plus short entries for SKULabs, ShipRush and ShipSaving.

## How to read this report

Every claim carries an evidence tag:

- **SEEN**: visible in a screenshot or video frame I opened and looked at. Saved copies are under `docs/arastirma/rakip-ekranlari/<product>/`.
- **READ**: stated in official text (help center, pricing page, changelog, app listing).
- **INFERRED**: my conclusion from SEEN/READ evidence; not directly confirmed.

Source IDs such as [V1] refer to the source list at the end. No account was created and no login wall was bypassed, so nothing here comes from using the live apps.

Evidence quality differs a lot by product:

| Product | Real product screenshots viewed | Confidence in screen-level description |
|---|---|---|
| Veeqo | Many (current help center, 2026 dates in screenshots) | High for orders table and shipping; medium for order detail (screenshots from 2022-2023) |
| Ordoro | Many (help center, updated 2026) | High |
| Rollo Ship | Many (help center, full-window captures, 2026 footer) | High for quick shipment; medium for orders list (screenshot footer says 2021) |
| ShipHero | Few real ones (web dashboard dated 2023, iOS app); the rest are marketing mock-ups | Medium-low |
| Shopify Shipping | None of the real admin (help center has no screenshots; only marketing illustrations) | Text-only: high for steps and labels, none for visual layout |
| eBay Labels, Etsy labels | None | Text-only |

---

## 1. Veeqo (Amazon-owned)

**Who and price.** Multichannel sellers, strongly Amazon-centric. Three plans: Shipping is free with no shipment limit, unlimited users/SKUs/warehouses/channels; Inventory from $19/month; High Volume from $239/month, both priced by monthly order volume (READ [V1]). An in-app plan screenshot shows High Volume "From $350/month", so the figure varies by volume or date (SEEN [V2]). Labels bought at Veeqo rates are charged to the Amazon Seller Central balance; own-account labels to the carrier (READ [V3]).

### Navigation
- Top navigation bar with four sections: Fulfilment (Orders, Wholesale, Returns, Picking Queues, Picking Groups, Batches), Warehouse (Inventory, Purchase Orders, Suppliers, Warehouse Transfers, Price Lists, Listings), Analytics (9 reports), Settings (READ [V4], [V5]).
- The first three links in the top bar are user-configurable "Navigation Bookmarks" chosen from 20 pages (READ [V4]; settings screen SEEN [V4]).
- Top-right printer icon opens a print queue (READ [V6], [V7]).

### Orders list (the core screen)
- The orders table is where shipping happens. There is no separate "create label" page. Each row carries editable cells (SEEN [V3], image `veeqo/01`):
  - checkbox, alert icon column, store icon, **Order** (status chip "Ready To Ship", linked order number, date/time, small picked/notes icons), **Customer** (name, state and city), **Ship From** (dropdown per row), **Package** (weight, dimensions, "Package dimensions" caption, dropdown), **Shipping Rates** (carrier logo, service name, price, green Veeqo Credits amount, dropdown), email-confirmation icon, **Ship Date** ("Today"), and a sticky **Actions** column with a "Buy label" split button.
- Rows are tall (three text lines). The page-size selector shows "10 orders / page" in two screenshots (SEEN [V3], [V8]). Density is therefore low: roughly 8-10 orders per screen. (INFERRED from row height.)
- A row with no weight shows "Enter a weight to see shipping rates" in the rate cell and a disabled "Buy label" (SEEN [V8]).
- Status tabs with counts above the table; marketing mock-up shows "All 24 / Kit/Bundle 8 / Out of stock 4 / Low stock 10" (SEEN [V9], mock-up). Saved views appear as tabs at the top of the Orders page (READ [V10]).
- Toolbar: blue "Actions" dropdown, refresh button (red dot when new data exists), table-management icon, "6 out of 6 orders" counter (SEEN [V10]). Top right: search box, "Import", "+ New order", "..." menu for views (SEEN [V10]).
- Search placeholder: "Search order, customer, email, zip code, product name, SKU or tracking number..." (SEEN [V3], [V9]).
- Filters: a "Filters" dropdown opens a vertical accordion of 15+ groups: Order, Customer, Shipped Date, Created Date, Due Date, Dispatch Date, Delivery Method, Status, Store, Location, Tags, Picked, Picked by, Printed, Amazon Delivery (SEEN [V11], image `veeqo/10`). More filters READ: shipping area, order weight, total units, number of line items (READ [V11]).
- Saved views: "Create new view" modal with name, included filters, "Personal / Company" toggle and "Make default view" (SEEN [V10]). Only certain roles can create company views (READ [V10]).
- Table management modal: two lists, "Shown columns" and "Hidden columns", drag to reorder, search, Reset/Cancel/Save. Composite columns exist ("Order info (detailed)", "Packages + Shipping rates") (SEEN [V10], image `veeqo/08`).
- Keyboard shortcuts: `/` focuses search, Alt+A select all, Alt+arrows move selection, Alt+E read scale, Alt+B "Buy Label and Print Documents", Alt+P/S/I print packing slip/label/invoice; Shift+? opens the shortcut list. The same actions can be printed as barcodes for a scanner (READ [V12]).

### Opening one order
- Clicking the order number opens a large overlay with a blue header (order number, status chip, user avatar, close X) and tabs SUMMARY / EDIT / HISTORY (SEEN [V13], [V8]; screenshots dated 2022-2023, material-style underlined fields). Return requests are created from the order summary (READ [V14]).
- INFERRED: the overlay is an older design generation than the orders table; the two look different.

### Label creation (single)
1. In the row, open the **Package** cell: popover with step "1 Total weight" (lb and oz fields, scale icon, refresh) and step "2 Enter dimensions" (L/W/H) or "View all packages" (carrier preset groups such as "FedEx Packages", "USPS Packages" with search). Checkboxes "Save package for future use" and "Use for similar shipments" (applies the same package to future orders with the same line items). Cancel / Apply (SEEN [V3], images `veeqo/03`, `veeqo/04`).
2. The **Shipping Rates** cell shows a pre-selected rate. Opening it shows a scrolling list of rate cards: carrier logo, service name, "Amazon rates" chip, credits earned, price, info icon, delivery date chip. Selecting a card expands "Confirmation" (dropdown) and "Create Return Label" checkbox. Footer: Settings, Cancel, Apply (SEEN [V3], image `veeqo/02`).
3. Click "Buy label" in the row. The label prints automatically if DirectPrint is set up, otherwise a PDF opens in a new tab (READ [V3]).
- Veeqo preselects the lowest-cost rate that meets the delivery promise (READ [V1]). Rates expire after 30 minutes and the page must be refreshed (READ [V3]).
- The split button also offers "Mark package as shipped" with optional carrier and tracking (READ [V3]).

### Bulk labels
- Tick rows; a bulk bar appears: "Edit ship date", "Edit packages", "Edit services", and a primary button with the running total, for example "Buy 3 labels: $18.46" (SEEN [V3], image `veeqo/01`).
- "Edit services" popover: "Shipping service for 3 packages (3 ready)", currently selected service with a count badge, then "Other available services" (SEEN [V3], image `veeqo/05`).
- Confirmation modal "Buy 3 shipping labels": Payment Total, Veeqo Credits, one line per service with count and cost, button "Buy and Print 3 labels" (SEEN [V3], image `veeqo/06`).
- Limit 100 orders per bulk purchase (READ [V1], [V3]).
- **Batches** (new in 2026): named, assignable groups of up to 500 allocations with picked/packed/shipped progress columns, shipment cost and archive; opened from Fulfilment > Batches or a collapsible sidebar on Orders; a batch barcode on the pick list opens it (READ [V15]).

### Pick, pack, scan
- First use of "Actions > Pick" starts a wizard: "Pick with your mobile device" or "Printed paper", each with "Best for" bullets (SEEN [V16]). Paper flow asks for location, single or multi-tote, max orders and max products per pick list (READ [V16]).
- Digital picking on iOS/Android or the Veeqo scanner; picking queues are built from tags (READ [V4], [V16]). Scan to pack marks each allocation packed when all items are scanned (READ [V15]).

### Inventory
- Inventory page with search (fuzzy) plus 10+ filters and saved inventory views, private or company-wide (READ [V17]). Filter card shows Product, Stock, Brand, Store, Warehouse, Tags, Kits, Review (SEEN [V9], mock-up). Inventory sync is part of the paid plan (READ [V1]).

### Automation rules
- Settings > Rules. Rule builder: name, "When" (order created / created or updated / updated), an **If** block with AND/OR toggle, "+ ADD RULE", "+ ADD GROUP" for nested groups, per-row DELETE; a **Then** block of checkboxes with dropdowns (SEEN [V18], image `veeqo/07`).
- Conditions: channel, delivery method, destination country/postcode, total price, allocation weight, warehouse, product tag, order tag, status, item count, Amazon delivery option (READ and SEEN [V18]).
- The help text recommends adding an internal note or tag with the rule name so users can see which rule fired, and warns that rules can override each other (READ [V18]). INFERRED: there is no built-in "which rule applied" trace.

### Onboarding, connections, printing
- Three sign-up paths; the fastest is a banner in Amazon Seller Central, "Continue with Amazon" (READ [V19]). Mandatory two-factor setup screen with QR code (SEEN [V19]).
- A demo store with orders "#DEMO-2", "#DEMO-3" appears in help screenshots (SEEN [V3]). INFERRED: new accounts get sample orders.
- DirectPrint: a desktop helper app that needs Java 11; printers are chosen per document template and per user; up to 1000 documents at a time; USB scales supported (READ [V6]; settings page with "Not installed" badge and 4-step diagram SEEN [V6]).
- Payment method must be added before labels can be bought; an info banner on the orders page says so (SEEN [V3], partial text).

### Returns, reports, settings, mobile
- Return request overlay: product line with ordered/requested return/refund quantities, customer details, return notes (location, status, reason), refund totals, "Restock items" checkbox (SEEN [V14]). Statuses: Returning, Returned, Ready To Refund, Completed, Archived (READ [V14]).
- Shipping Report: date-range picker, donut chart by carrier, Export (SEEN [V20]). The label price is not kept on the order; the report is where cost is seen afterwards (READ [V3]).
- Settings is a grid of tiles with icon, title and one-line description (General, Marketplace & ecommerce integrations, Shipping carrier integrations, USPS scan forms, Delivery methods, Rules, Printing templates, Printers & Scales, Email templates, Customers, Accounting, Locations, Users, Digital picking, Billing) (SEEN [V21], image `veeqo/09`). A newer screenshot shows a left sidebar with collapsible groups instead (SEEN [V4]).
- Mobile app: Orders list with filter chips, status chip per order, floating "PICK ORDERS" button (SEEN [V21]).

### Visual style
- White table on light grey page, blue primary buttons, grey status chips, green for credits, carrier logos in circles. Selected rows tinted light blue. Help highlights aside, colour is used sparingly (SEEN [V3]).

---

## 2. Ordoro

**Who and price.** Multichannel merchants who want shipping plus inventory, dropshipping and purchasing in one tool. Shipping app: Essential free (100 labels/month, 1 channel, 1 user; the account locks when 100 is passed), Advanced $59/month (3,000 labels, automation rules, batch processing), Premium $149/month (unlimited, own carrier accounts at extra fee, returns management, API). Inventory app from $349/month, Dropshipping from $299/month. 15-day trial (READ [O1]).

### Navigation
- Solid green top bar: Dashboard, Orders (with count badge, for example "Orders 485"), Returns, Products, POs, Manufacturing, Analytics, "..." overflow; right side: company-name menu with gear, help, activity icon, blue SYNC button (SEEN [O2], [O3]). The order of main links is configurable ("Configure Navigation") (SEEN [O4]).

### Orders list
- Dense two-line rows without column headers: Order ID with small coloured tag squares beneath; date and "total (item count)"; customer name and "City, ST US"; "Requested Ship:" with the buyer's chosen method; then package summary "7 x 7 x 7 in • 1 lb" and the currently selected service with price, for example "Ground Advantage - $6.19" with carrier logo (SEEN [O2], image `ordoro/01`).
- Missing data is shown in the row: weight "0 oz" in red and "Create a label" in grey instead of a rate; "No address specified" in italics (SEEN [O2]).
- Toolbar: select-all with "1-10 of 485 Orders", refresh, barcode-mode icon, "Filters" button, "..." for saved filters, "Sort: Order Date (Oldest)", "Actions", "Create Tag", "Quick Ship", "Create Order", "Batches" (SEEN [O2], [O5]).
- Active filters are chips in an "omnibar" search box ("Status: Awaiting Fulfillment x") (SEEN [O2], [O3]). Filters are written to the URL so views can be bookmarked (READ [O6]).
- Filters modal: grouped checkboxes with counts, for example STATUS "Awaiting Fulfillment (842)", ALLOCATION, SALES CHANNELS with its own search; footer Apply / Cancel / Clear Filters / gear to reorder groups (SEEN [O7], image `ordoro/09`). Saved Filters ("Save Filter Set") are stored at company level (READ and SEEN [O7]).
- Rows changed outside Ordoro get a yellow banner: "This order has been modified outside of Ordoro" (SEEN [O8]).
- Page size 10 per page in the marketing shot, 100 in help shots (SEEN [O2], [O9]).

### One order vs many
- **One order selected:** the list stays, and a right-hand panel appears titled "<order id> Selected" with tabs Shipping Label / Return Label / Dropship (SEEN [O3], image `ordoro/02`).
- **Click the order ID:** separate Order Detail page. Action bar (Print, Apply Tags, Deallocate, Mark as Shipped, Split Order, Clone Order, Process Payment, Send Invoice, Cancel); three columns: Order Summary + notes, Ship-To/Bill-To, Shipping Info (dimensions, weight, carrier, method, estimated cost, "3 Presets Applied", "Enter tracking info", "Scan/verify package contents"); then order contents and a timeline audit trail (SEEN [O10], image `ordoro/03`; READ [O10]).
- Rows can also expand inline to show the same three-column detail without leaving the list (SEEN [O9], [O11]).
- **Many selected:** the same right panel becomes "4 Orders Selected" with "Bulk Update Options" as checkboxes (Presets, Shipping Configuration, Ship From, Weight, Dimensions, Ship Date, Profile); ticking one expands its fields and an "Update Orders" button; footer shows Total, Balance and "Create 4 Labels" (SEEN [O8], image `ordoro/04`).

### Label creation
- Panel fields top to bottom: "Presets" menu, Carrier, Package Type, Weight (lb/oz steppers and a scale button), Dimensions, Ship From, Profile (packing-slip template), "Additional Options" (collapsed), "Shipping Methods/Rates" dropdown with refresh, yellow insurance upsell bar, Total in green, Balance, orange "Create Label" (SEEN [O3]).
- Classic rate display is a native dropdown, one carrier at a time: "First-Class Mail (ETA Sep 15) - $3.76" (SEEN [O12]).
- Newer Rate Shopping (early access): choose several carriers; a popup lists every service with carrier logo, package type, delivery date and price, sortable by cost, delivery or carrier, keyboard navigable with Enter to choose (SEEN [O13], image `ordoro/05`; READ [O13]).
- Presets bundle carrier, box, weight and options; several can be applied to one order, later ones override earlier ones; presets can be printed as barcodes and applied by scanning (READ [O13], [O14]; preset menu SEEN [O14]).
- Quick Ship: a modal wizard for a label without an order, with a right-hand checklist "SHIP IN FOUR EASY STEPS" (Ship From, Ship To, Create Label, Print). Validation shows the field label in red and a red "Invalid weight." bar (SEEN [O15], image `ordoro/06`).
- After "Create Label" the user can choose "Print Later" (READ [O16]).

### Batches, pick, pack, scan
- Batches menu: "Create a New Batch", "Add All Filtered Orders (1138) to a New Batch", "Go to Batch List". Batch list has its own toolbar: Bulk Update, Refresh Rates, Sort Batch Orders, Create Pick/Pack Lists, Create Labels (SEEN [O9]).
- "Create Labels" modal: Document Options (logo on label, attach packing list, attach pick list), Profile, Printer Options (Thermal 4x6, Desktop 8.5x11, Custom), buttons "Create" and "Create and InstaPrint" (SEEN [O9]).
- Scan/Verify Package Contents: empty state with scanner illustration "Scan barcode on packing list to begin..."; then a table with product image, name, SKU/UPC, Qty Ordered, Qty Verified, a "0/4 Lines Verified" counter, a "Scan Successful" toast, sort by location (SEEN [O11], image `ordoro/08`). Wrong or extra scans produce explicit errors; completed orders get a "Contents Verified" tag (READ [O11]).

### Automation rules
- Account Settings > Automation Rules. A rule reads as a sentence: WHEN "An order is created", IF "All/Any of the following conditions are met" (field, operator, value rows), THEN actions such as "Apply tag", "Apply preset ... to shipping labels", "Assign to warehouse". Saved rules are shown as readable text with values highlighted; drag handle to reorder; rules run top to bottom (SEEN [O17], [O2], image `ordoro/07`).

### Errors, printing, analytics, settings, onboarding
- Carrier errors appear inside the expanded order in a red box with the carrier's message, and there is a filter "Has A Carrier Error" (SEEN [O18], image `ordoro/10`).
- InstaPrint needs a third-party PrintNode account, client install and API key (SEEN and READ [O19]).
- Analytics > Shipping Stats: horizontal bars for shipping cost by carrier and by method, and fulfillment speed buckets (SEEN [O20]).
- Settings: long left sidebar grouped as Account Settings, Fulfillment, Integrations, Profiles, Purchase Orders, Returns, Devices (SEEN [O4]).
- Onboarding is human-led: five weekly calls with an onboarding specialist; phone support (READ [O21]).
- Mobile: no mobile app found in official material (INFERRED from absence).

### Visual style
- Green header, orange primary buttons, blue secondary buttons, yellow notices, small grey uppercase section labels. Looks like a tool designed around 2015 and extended since; native selects and number steppers everywhere (SEEN, multiple).

---

## 3. ShipHero

**Who and price.** No longer a small-seller tool: a warehouse management system for brands and 3PLs. Plans start at $15,000/year including 25,000 shipments, plus an onboarding fee from about $5,000; users, SKUs and warehouses are not metered (READ [S1]).

### Screen model
- Web dashboard (app.shiphero.com): dark navy top menu with dropdowns Home, Orders, Returns, Inventory, Purchase Orders, Reports, Shipping, My Account, Help, Academy; a separate blue button top right, "Pack & Ship Orders - shipping.shiphero.com" (SEEN [S2], image `shiphero/01`; screenshot dated 2023).
- Home is a grid of list widgets: Orders Need To Ship Today, Orders Are Late (dates in red), Total Orders Need To Be Shipped, Statistics (today vs yesterday), Total Orders On Hold, Mergeable Orders, Recent Inventory Changes, Need To Order. Empty widgets show a yellow "No Results" box (SEEN [S2]).
- Orders menu has 13 entries: Manage Orders, Merge Orders, Create An Order, Automation Rules, Pending Shipments, Bulk Ship, Allocated Items, Line Items, Drop Shipments, Manifests, Order Statuses, Batch Statuses, Totes (SEEN [S3], image `shiphero/02`).
- Manage Orders: 25 per page, last 30 days by default; filters for holds (fraud, address, operator, payment), ready to ship, in tote, locked, backorder, pickable; two search modes (order search with wildcards, item search by SKU prefix); Bulk Edit for status, shipping method, box, dates; column visibility and CSV/PDF export on report-style pages (READ [S4], [S5]).
- Labels are not made in the order list. Shipping happens in a separate packing application (desktop Packing App or shipping.shiphero.com) or on mobile devices (READ [S6], [S2]).
- Packing screen (marketing mock-up): "Package 1" tab with "+", shipping-box dropdown with dimensions, large weight readout, empty state "Scan or select an item to start packing" (SEEN [S7], mock-up, image `shiphero/04`).
- Rate shopping (marketing mock-up): modal "Calculate shipping rates" with search, "Selected method", "Other methods" grouped by Cheapest and by carrier, a CHEAPEST badge, price and days (SEEN [S8], mock-up, image `shiphero/03`). In practice rates are usually chosen by rules: store shipping methods are mapped to a carrier service or to "Cheapest"; RateShop+ adds cost multipliers, max delivery days and a custom set of methods (READ [S9]).
- Bulk Ship: for many orders with the same SKU; the page lists "shippable SKUs" ranked by order count; the user gets an email when the batch finishes and prints a PDF; desktop only (READ [S5], [S6]).
- "Hospital" flow for orders with previous shipping errors (READ title [S10]).
- Automation rules: trigger/action lists, run top to bottom, drag to reorder, last matching rule wins; reusable "lists" such as zip codes (READ [S5]).
- iOS app: home shows counts "141 ready to ship / 140 due today", a filter sheet (order status, tags, warehouse), and modes such as "Single order - Pick and ship one order at a time" (SEEN [S11], image `shiphero/05`).
- Hardware-led workflows: Tap-to-Pack button device, pick-to-light carts (READ [S1]; device SEEN [S12]).
- Reports: picker/packer performance tables with worker, batches, orders, units (SEEN [S13], mock-up).
- Store settings page (Shopify): long checkbox lists with a yellow highlighted warning for "Have ShipHero manage my Shopify Inventory" (SEEN [S14], image `shiphero/07`).

### Visual style
- Two generations: the 2023 web dashboard is a dense Bootstrap-era admin (navy bar, bordered panels); the marketing mock-ups and the iOS app are light, rounded and modern. I could not confirm how much of the web app has moved to the new style (SEEN both; extent INFERRED unknown).

---

## 4. Rollo Ship

**Who and price.** Individuals and small sellers, tied to Rollo label printers but usable with any printer. No subscription; prepaid wallet; label fee waived for the first 200 labels, then 5 cents per label falling to 1 cent with Rewards level. USPS and UPS built in; FedEx by own account (READ [R1], [R2]).

### Navigation
- White top bar: Home, Orders, Shipped, Inventory, Schedule Pickup, Connections (dropdown); right side an outlined pill "+ CREATE QUICK SHIPMENT", refresh, account menu; chat bubble bottom right (SEEN [R1], image `rollo-ship/01`).
- Settings are horizontal tabs: Package Presets, Ship From Addresses, Inventory, Email, Print, Notification Preferences, Group, Verification Code Settings. The Print tab has one toggle, "Print label and package slip together" (SEEN [R1], image `rollo-ship/07`).

### Quick shipment flow (three full-page steps)
1. **"Where are you shipping?"** Left card with From and To fields and a swap button; saved addresses listed with stars; the rest of the page is a map that draws a purple arc from origin to destination; "Continue" (SEEN [R1], [R3], image `rollo-ship/01`). Sender and receiver detail forms follow, with an optional "Email tracking to recipient" (READ [R1]).
2. **"What are you shipping?"** Package type (Box, Soft Package, Envelope, Hazmat), then Dimensions and Weight as large underlined inputs; toggles Signature, Insurance, "Save as package preset"; the right side shows a 3D box drawn to the entered proportions with dimension labels and the note "Don't worry which side is which" (SEEN [R1], image `rollo-ship/02`).
3. **"Summary"** Header chips recap From, To and Package, each with EDIT. Tabs "Best value / Economic / Fastest" re-sort the rate list. Each rate row: carrier logo, service, delivery date, "N days", struck-through retail price above the discounted price. Ship-date control "Today". Right column: selected service, toggles (Insurance, Signature, Email tracking, References), cost breakdown (Shipping, Taxes & fees, Platform fee, Total) and a full-width "Buy label" (SEEN [R1], image `rollo-ship/03`).
- UPS rows show "Activate UPS" instead of "Buy label" until the one-time activation is done (READ [R1]).
- Rates can be compared before the wallet is funded (READ [R1]).

### Orders
- Table columns: checkbox, Order No., Store (channel icon), Date, Customer, Total, Status (coloured text chips: Awaiting shipment green, Awaiting payment orange, On hold grey, Cancelled magenta), a purple "OPEN LABEL" button per row, kebab menu. Above: filter button, search, a "Group" toggle, "DAILY SCAN FORMS". Rows are very tall; 6 rows per page in the listing screenshot (SEEN [R3], image `rollo-ship/05`; footer says 2019-2021, so it may be dated).
- "Group" merges similar orders so labels are bought together (READ [R1], [R3]).

### Wallet, mobile
- Billing page: Balance with ADD, "Rollo shipping fee waived: 200 Labels", "Savings to date"; funding modal offers Bank ("3x Rewards", "No Fees") vs Card ("1x Rewards", "Higher Fees"), Auto-Refill or Single Payment (SEEN [R1], image `rollo-ship/04`).
- Mobile app mirrors the web flow: address autocomplete with recents, package presets ("My small box"), numeric keypad for size, "Shipping rates" list with struck-through retail price, "Shipment summary" with "Buy label" (SEEN [R4], video frames, image `rollo-ship/06`).

### Visual style
- Consumer-app look: lots of white space, purple accent, pill buttons, large type, map and 3D visuals. Very low density (SEEN).

---

## 5. Shopify Shipping (labels inside Shopify admin)

**Who and price.** Every Shopify merchant with an eligible location. No extra fee; discounted rates by plan ("up to 87% off"); insurance up to $200 included on eligible labels for Shopify Payments merchants on Grow or higher; own carrier accounts can be connected (READ [SH1]). I could not view any real admin screenshot: the help center pages contain none and block browsers. Everything below is READ unless marked.

### "Create shipping label" page for one order (the screen merchants will compare us to)
Entry: Orders > open an order > "Unfulfilled" card > **"Create shipping label"** (READ [SH2]). The page is a single form, in this order (READ [SH2]):

1. **Items**: confirm quantities for this fulfillment. "Edit weight" opens per-item weights, "Apply the same weight to all items", and "Save weight to product details". International: "Edit customs information" (value, description, country of origin, HS code).
2. **Package and weight**: dropdown of saved packages, or "Add package" (dialog). Then **"Total weight (with package)"**.
3. **Shipping service**: list of rates. Default view is the merchant's preferred carriers and services; **"All"** shows every eligible service. A **"Suggested"** service can be pre-selected based on similar past orders; if the buyer chose a service at checkout, that is pre-selected (READ [SH2], [SH3]).
4. **Additional services** (signature, proof of age; varies by carrier).
5. **Shipping insurance** (US locations).
6. **Shipping date** with "Send shipping information to customers".
7. **Summary**: review, then **"Buy shipping label"**. The card issuer may ask for identity verification.
8. After purchase: choose to print the label with customs forms or packing slips.

- Costs are shown in local currency before taxes and billed to the Shopify account (READ [SH2]).
- Mobile app has the same sections; the service list has "Show All" (READ [SH2]).
- INFERRED layout: a two-column admin page (form sections on the left, summary card with the buy button on the right), as is standard for Shopify admin; not confirmed by a screenshot.
- A marketing illustration of the summary shows: "17 x USPS Priority Mail $164.73", Subtotal, "Shopify plan discount -$52.20", "Insurance premium Included", Total (SEEN [SH1], illustration, image `shopify-shipping/02`).

### Bulk: "Create shipping labels" page
- Start from Orders (tick orders, "Create shipping labels") or from Orders > **Shipping labels** ("Buy labels for [x] orders"). Up to 250 labels per purchase; 100 orders per page (READ [SH4]; "Create up to 250 labels at once" SEEN [SH1]).
- The page is a table with one row per label. Columns can be reordered or hidden (Order date, Shipping Selected, Note, Tags) and the layout saved (READ [SH4]).
- **Group by**: "Same item name", "Same item quantity" or both; a group checkbox selects the whole group (READ [SH4], [SH5]).
- Edit one label by clicking its cell. Edit many (desktop only): select rows, click the column header (package, total weight, shipping service, insurance), change, "Apply" (READ [SH4]).
- Item details and variants are visible in the table without opening each order (READ [SH6]).
- Errors: yellow icon = warning (can still buy), red icon = critical (blocks purchase and disables the review button). Filters "Review errors" and "Ready to buy" (READ [SH4]).
- "Review [x] labels" > set shipping date and customer email option > "Buy shipping labels" (READ [SH4]).
- Printing: Orders > Shipping labels > select > "Print documents"; each label shows "Printed" / "Not printed" (READ [SH7]).

### Other
- Return labels: from the order, "Return" > "Create a return label in Shopify"; sent by "Email customer", "Copy link" or "Print label"; pay-on-scan; US and Canada domestic only (READ [SH8]).
- Automation: since October 2026 a Shopify Flow action can buy labels automatically by condition (READ [SH9]).
- Pick lists with bin locations; address validation; claims filing in admin (READ and SEEN illustration [SH1]).
- Known friction: only the default package drives checkout rates (READ [SH10]); in May 2024 Shopify pushed single orders into the batch-style flow, merchants with 200+ box sizes complained they could no longer filter packages and needed more clicks, and Shopify reverted (READ [SH11]).

---

## 6. eBay Labels and Etsy Shipping Labels (text only)

### eBay Labels
- Entry: "Purchase shipping label" next to an order in My eBay or Seller Hub. One page: package weight and dimensions (plus "Irregular package", "Hazardous materials"), "Ship on" date dropdown, service list, extras ("Require signature at delivery", "Add additional liability coverage", "Display postage value on label", "Add custom text on label"), label format "Printable label" or "QR code", print size (8.5x11, 4x6, 2x7 for USPS), "Pay with", then "Purchase shipping label". There is a basic page and an advanced page ("Switch to advanced shipping") (READ [E1]).
- Bulk: Seller Hub > tick orders > Shipping > "Purchase Shipping Labels" opens a bulk tool; "Review Purchase" > "Confirm and pay" > "Print Labels". Up to 200 orders; "Combine orders per buyer"; USPS SCAN form from the same tool (READ [E1]).
- QR-code labels for sellers without a printer; reprint free for 7 days; cancel within 28 days from "Manage shipping labels" (READ [E1]).

### Etsy
- Entry: Shop Manager > Orders > van icon on the order. Page sections: "Shipping from", "Ship to" (on the right), "Package details" (weight, package type, L/W/H; can be saved as a preset), "Customs details", "Delivery service" list, then "Review" > "Purchase" > choose documents to print. With calculated shipping the package details are pre-filled and the button is "Confirm and buy" (READ [E2]).
- Buying a label marks the order complete and notifies the buyer; labels cannot be bought in the Etsy Seller app (READ [E2], [E3]).
- Common blockers listed by Etsy: emojis or non-Latin characters in addresses, address longer than carrier limits, package outside carrier limits (READ [E2]).

---

## 7. Other notable products (short entries, marketing/pricing text only)

- **SKULabs**: inventory, order management, barcode picking and multi-carrier shipping in one. Starter $299/month for 1,000 orders, 3 users, 2 channels; Basic $499/month (READ [X1]). Sits between Ordoro and ShipHero. No screens reviewed.
- **Descartes ShipRush**: multi-carrier shipping software with automation rules, rate shopping and channel integrations; offers an interactive demo on its site (READ [X2]). No screens reviewed.
- **ShipSaving**: discounted-rate label tool with store sync, shipping rules, and "no-label shipping" using UPS barcodes and USPS QR codes (READ [X3]). No screens reviewed.

---

## 8. Patterns common to these products

1. **The order list is the workbench.** Veeqo, Ordoro and Rollo all put the buy action in or beside the list (SEEN [V3], [O3], [R3]). Shopify bulk does the same with an editable table (READ [SH4]). Only ShipHero separates management from shipping (READ [S6]).
2. **Three ways to show one order**: in-row editing (Veeqo), side panel (Ordoro), separate page or overlay (Ordoro detail page, Veeqo overlay, Shopify, eBay, Etsy).
3. **Package entry is weight first, then a saved package or custom dimensions**, with "save for future use" (SEEN Veeqo, Ordoro presets, Rollo; READ Shopify, Etsy).
4. **Rates as a list of cards or rows**: carrier logo, service, price, delivery date. Sorting or grouping by cheapest/fastest exists in Rollo, Ordoro's new popup and ShipHero (SEEN). A default is pre-selected (cheapest within promise in Veeqo; "Suggested" in Shopify) (READ).
5. **Bulk = select rows, bulk-edit package and service, confirm total, buy and print.** Limits: Veeqo 100, eBay 200, Shopify 250, Veeqo/ShipHero batches larger (READ).
6. **Saved views**: Veeqo views (personal/company), Ordoro saved filter sets (company), Shopify saved table layout (READ/SEEN).
7. **If/then automation rules** applied on order import, ordered top to bottom (Veeqo, Ordoro, ShipHero; Shopify via Flow).
8. **Printing needs a helper** for one-click output: Veeqo DirectPrint (Java), Ordoro InstaPrint (PrintNode). Otherwise a PDF opens (READ).
9. **Scan-to-verify** uses the packing-slip barcode to open the order, then item scans count up to the ordered quantity (SEEN Ordoro; READ Veeqo, ShipHero).
10. **Prepaid balance or platform billing** shown next to the buy button or in a wallet (SEEN Ordoro "Balance", Rollo wallet; READ Veeqo, Shopify).

---

## 9. What each does better than the others

| Product | Best-in-class detail | Screen / evidence |
|---|---|---|
| Veeqo | Buying without leaving the table: package and rate are editable cells, and the bulk button shows the live total ("Buy 3 labels: $18.46") | Orders table, SEEN [V3] |
| Veeqo | "Use for similar shipments": the package chosen once is remembered for orders with the same items | Package popover, SEEN [V3] |
| Veeqo | Bulk confirmation that breaks the total down by service and count | Modal, SEEN [V3] |
| Veeqo | Personal vs company views and a default view; keyboard shortcuts that double as scannable barcodes | SEEN [V10], READ [V12] |
| Ordoro | Side panel keeps the list visible; the same panel turns into a bulk-update checklist when several orders are selected | SEEN [O3], [O8] |
| Ordoro | Automation rules shown as a readable sentence (WHEN / IF / THEN) | SEEN [O17] |
| Ordoro | Problems visible in the row (red "0 oz", "No address specified") and a "Has A Carrier Error" filter with the carrier's message inline | SEEN [O2], [O18] |
| Ordoro | Scan/verify screen with product photos and a "lines verified" counter; presets applicable by barcode | SEEN [O11], READ [O14] |
| Ordoro | Filters with counts per option, and filters in the URL | SEEN [O7], READ [O6] |
| Rollo Ship | The clearest first label: three steps, a recap bar with EDIT chips, and "Best value / Economic / Fastest" tabs with retail price struck through | SEEN [R1] |
| Rollo Ship | Live 3D box preview that removes doubt about which dimension is which | SEEN [R1] |
| Rollo Ship | Full cost breakdown (shipping, taxes and fees, platform fee) before buying; rates visible before funding | SEEN, READ [R1] |
| ShipHero | Home screen built around deadlines: "Need to ship today", "Are late", "On hold", today vs yesterday | SEEN [S2] |
| ShipHero | Hold types as first-class filters; "Hospital" queue for orders that failed to ship | READ [S4], [S10] |
| Shopify | Bulk table with "Group by same item name/quantity", header-click bulk edit, warning vs critical error icons, "Review errors" / "Ready to buy" filters | READ [SH4] |
| Shopify | "Suggested" service learned from past orders; "Save weight to product details" from inside the label flow | READ [SH2], [SH3] |
| eBay | QR-code label for sellers with no printer; custom text on label | READ [E1] |
| Etsy | Package details pre-filled from the listing's calculated-shipping profile, so buying is "Confirm and buy" | READ [E2] |

---

## 10. What looks weak, dated or confusing

- **Veeqo**: very low density (10 orders per page, three-line rows) for a tool sold on bulk speed (SEEN [V3]). Order overlay is in an older visual style than the table (SEEN [V13]). Rates expire after 30 minutes and need a manual page refresh (READ [V3]). Label cost is not stored on the order (READ [V3]). Rule conflicts must be debugged with self-made tags (READ [V18]). One-click printing needs Java (READ [V6]). Settings exist in two layouts in current docs (SEEN [V4], [V21]).
- **Ordoro**: dated look; no column headers in the order list; classic rate picker is a native dropdown limited to one carrier, with cross-carrier comparison still "early access" (SEEN [O12], READ [O13]). Default 7x7x7 dimensions are easy to ship with by mistake; Ordoro has a help article warning about it (READ [O22], SEEN [O2]). Free plan locks the account at 100 labels (READ [O1]). InstaPrint depends on a separate paid service (READ [O19]). Orders import hourly and later channel changes are not re-synced for some channels (READ [O23]).
- **ShipHero**: priced and structured for warehouses; 13-item Orders menu; management and shipping live in different apps; old-style dashboard (SEEN [S2], [S3]; READ [S1]). Not a realistic alternative for small sellers, but its concepts are worth borrowing.
- **Rollo Ship**: one shipment per three full pages; order rows so tall that 6 fit a page; the map is decoration that costs space; little evidence of rules, saved views or scan workflows on the web app (SEEN [R1], [R3]; rules listed only as an app-store feature tag, READ [R3]). Wallet must be pre-funded; UPS needs activation mid-flow (READ [R1]).
- **Shopify Shipping**: single-store only; multi-package and package choice were pain points (200+ box sizes not filterable in the 2024 redesign, reverted) (READ [SH11]); bulk multi-edit is desktop only (READ [SH4]); only the default package affects checkout rates (READ [SH10]); return labels are domestic US/Canada only (READ [SH8]). INFERRED: a long vertical form for one order means scrolling for every label.
- **eBay / Etsy**: one marketplace each; two eBay page variants (basic vs advanced); Etsy cannot buy labels on mobile and fails on special characters in addresses (READ [E1], [E2], [E3]).

---

## 11. Ten highest-value UI and workflow ideas for a new product

1. **Make the orders table the place where labels are bought, with editable Package and Rate cells and a running total on the bulk button.** Evidence: Veeqo's table and "Buy 3 labels: $18.46" (SEEN [V3]). Improve on it with real density (25-50 compact rows) since Veeqo and Rollo show only 6-10 (SEEN).
2. **One selection model, two outcomes: select one order and a side panel shows the full label form; select many and the same panel becomes a bulk-edit checklist.** Evidence: Ordoro panel (SEEN [O3], [O8]). Keeps context and avoids Shopify's page change (READ [SH2]).
3. **Rate picker as a sortable list with "Cheapest / Fastest / Best value" tabs, delivery date, retail price struck through, and a pre-selected recommendation with the reason shown.** Evidence: Rollo Summary (SEEN [R1]); Ordoro popup with keyboard selection (SEEN [O13]); Shopify "Suggested" and Veeqo "lowest cost within promise" (READ [SH3], [V1]).
4. **Remember packaging per product combination and say so.** Evidence: Veeqo "Use for similar shipments" and "Save package for future use" (SEEN [V3]); Shopify "Save weight to product details" (READ [SH2]). Add a searchable package list, because merchants with 200+ boxes revolted when Shopify removed filtering (READ [SH11]).
5. **Show what blocks an order in the row and offer "Needs attention" and "Ready to buy" as one-click filters; separate warnings from blockers.** Evidence: Ordoro red "0 oz" and "Has A Carrier Error" filter (SEEN [O2], [O18]); Shopify yellow/red icons with "Review errors" / "Ready to buy" (READ [SH4]); ShipHero hold filters and Hospital queue (READ [S4], [S10]).
6. **Bulk buying with grouping and a per-service confirmation.** Group by same items/quantity (Shopify, READ [SH4]), header-level bulk edit, then a confirmation listing count and cost per service (Veeqo modal, SEEN [V3]). Keep rates fresh automatically instead of Veeqo's 30-minute manual refresh (READ [V3]).
7. **Rules that read like sentences, plus a visible trace of which rule changed an order.** Evidence: Ordoro WHEN/IF/THEN text (SEEN [O17]); Veeqo's AND/OR groups for power (SEEN [V18]); Veeqo's advice to tag orders so you can tell which rule fired shows the gap (READ [V18]). Ordoro already lists "3 Presets Applied" on the order (SEEN [O10]).
8. **A first-label path a new user cannot get lost in: three steps, a recap bar with edit chips, a box preview, and rates visible before any payment set-up; seed the account with demo orders.** Evidence: Rollo flow (SEEN [R1]); Ordoro "Ship in four easy steps" checklist (SEEN [O15]); Veeqo demo orders (SEEN [V3]). Avoid Veeqo's payment-before-anything banner and Rollo's mid-flow UPS activation (READ [V3], [R1]).
9. **Keyboard and scanner as first-class input: shortcuts for select, weigh, buy and print; printable action and preset barcodes; a scan-to-verify screen with product photos and a progress counter.** Evidence: Veeqo hot keys and scanner actions (READ [V12]); Ordoro preset barcodes and Scan/Verify (READ [O14], SEEN [O11]).
10. **A home screen organised by today's deadlines and exceptions, and saved views that can be personal or shared.** Evidence: ShipHero widgets "Need to ship today / Are late / On hold" (SEEN [S2]); Veeqo personal vs company views with a default (SEEN [V10]); Ordoro filter counts and URL-addressable filters (SEEN [O7], READ [O6]). Also store label cost on the order, which Veeqo does not (READ [V3]), and print without Java or a third-party account (READ [V6], [O19]).

---

## 12. What I could not access

- **Any live application UI** (all need accounts). Nothing was tested hands-on.
- **Shopify admin screenshots**: help.shopify.com returns a verification page to browsers (HTTP 403); the text was readable through the fetch tool but the articles contain no screenshots, only a video embed. Layout statements about Shopify are therefore text-based or INFERRED. Paper sizes and the Shipping labels page columns were not in the pages read.
- **eBay and Etsy screenshots**: help articles are text only; the eBay bulk tool and Etsy purchase page were not seen.
- **ShipHero**: help articles are mostly text; academy.shiphero.com returned an empty page; the Shopify App Store listing URL I tried returned 404. Current look of Manage Orders, order detail and the packing app was not seen (only marketing mock-ups and a 2023 dashboard).
- **Veeqo**: no dedicated US shipping article is in the help index, so the shipping flow comes from the "Shipping in Veeqo (UK)" article, whose screenshots show US carriers, lb/oz and USD; I treat it as representative (INFERRED). Inventory page, returns list, picking queues and analytics dashboards other than the Shipping Report were not seen. Intercom image links are signed and will expire.
- **Ordoro**: Dashboard page, Products list, RMA screens and channel/carrier connection wizards were not viewed (articles exist; not opened for time).
- **Rollo Ship**: current Orders page (the screenshot seen is from the Shopify App Store listing with a 2021 footer), Shipped, Inventory, Schedule Pickup and channel-connection screens were not seen.
- **Videos**: only extracted frames from two short marketing clips; YouTube/Vimeo walkthroughs were not watched.
- **SKULabs, ShipRush, ShipSaving**: marketing and pricing text only.

---

## Sources

Saved images are in `docs/arastirma/rakip-ekranlari/`. Image-to-source mapping is given per source.

**Veeqo**
- [V1] https://www.veeqo.com/pricing
- [V2] https://help.veeqo.com/en/articles/14729298-veeqo-plans-overview (plans screenshot)
- [V3] https://help.veeqo.com/en/articles/15602027-shipping-in-veeqo-uk (images `veeqo/01` to `veeqo/06`)
- [V4] https://help.veeqo.com/en/articles/13833434-navigating-veeqo
- [V5] https://help.veeqo.com/en/articles/18569738-veeqo-batches (also [V15])
- [V6] https://help.veeqo.com/en/articles/3801595-directprint-overview
- [V7] https://help.veeqo.com/en/articles/7120884-picking-overview (also [V16])
- [V8] https://help.veeqo.com/en/articles/17780146-easy-ship-in-veeqo-beta and https://help.veeqo.com/en/articles/6807978-using-scales-in-veeqo
- [V9] https://www.veeqo.com/features/orders and https://www.veeqo.com/ (marketing mock-ups)
- [V10] https://help.veeqo.com/en/articles/3802856-order-views-and-table-customization (image `veeqo/08`)
- [V11] https://help.veeqo.com/en/articles/3802825-order-search-and-filter (image `veeqo/10`)
- [V12] https://help.veeqo.com/en/articles/9234415-hot-keys
- [V13] https://help.veeqo.com/en/articles/6492145-troubleshoot-missing-services-and-being-unable-to-ship
- [V14] https://help.veeqo.com/en/articles/3803293-managing-refunds-and-returns
- [V15] https://help.veeqo.com/en/articles/18569738-veeqo-batches
- [V16] https://help.veeqo.com/en/articles/7120884-picking-overview
- [V17] https://help.veeqo.com/en/articles/5053476-inventory-page-and-inventory-views
- [V18] https://help.veeqo.com/en/articles/6349113-automation-rules (image `veeqo/07`)
- [V19] https://help.veeqo.com/en/articles/9046540-sign-up-overview
- [V20] https://help.veeqo.com/en/articles/8795784-shipping-report
- [V21] https://help.veeqo.com/en/articles/12233112-mobile-app-and-scanners-overview (image `veeqo/09`)
- Help index used: https://help.veeqo.com/llms.txt

**Ordoro**
- [O1] https://www.ordoro.com/pricing
- [O2] https://www.ordoro.com/shipping-software (images `ordoro/01`, automation-rule image)
- [O3] https://support.ordoro.com/how-to-create-a-shipping-label/ (image `ordoro/02`)
- [O4] https://support.ordoro.com/customize-the-top-navigation-in-ordoro/
- [O5] https://support.ordoro.com/how-to-use-barcode-scanning-to-reduce-packing-errors/ (also [O11], image `ordoro/08`)
- [O6] https://support.ordoro.com/how-can-i-filter-my-orders/
- [O7] https://support.ordoro.com/how-do-i-save-order-filters-in-ordoro/ (image `ordoro/09`)
- [O8] https://support.ordoro.com/how-to-create-multiple-shipping-labels-in-batch/ (image `ordoro/04`)
- [O9] https://support.ordoro.com/batches-creating-labels-packing-and-pick-lists/
- [O10] https://support.ordoro.com/using-the-order-detail-page/ (image `ordoro/03`)
- [O11] https://support.ordoro.com/how-to-use-barcode-scanning-to-reduce-packing-errors/
- [O12] https://support.ordoro.com/comparing-shipping-rates/
- [O13] https://support.ordoro.com/how-can-compare-rates-save-you-time-and-money-on-shipping/ (image `ordoro/05`)
- [O14] https://support.ordoro.com/examples-of-shipping-presets/ and https://support.ordoro.com/how-can-i-create-barcodes-for-my-shipping-presets/ (title only for the second)
- [O15] https://support.ordoro.com/?p=10881 (Quick Ship; image `ordoro/06`)
- [O16] https://support.ordoro.com/printing-labels-later/ (summary on category page)
- [O17] https://support.ordoro.com/how-do-i-setup-automation-rules-in-ordoro-2/ (image `ordoro/07`)
- [O18] https://support.ordoro.com/how-do-i-filter-my-orders-to-view-ones-with-or-without-carrier-errors/ (image `ordoro/10`)
- [O19] https://support.ordoro.com/how-to-set-up-the-instaprint-feature-in-ordoro/
- [O20] https://support.ordoro.com/analytics-shipping-stats-overview/
- [O21] https://www.ordoro.com/shipping-software (Customer Support section)
- [O22] https://support.ordoro.com/category/shipping/shipping-labels/ ("Why size matters!" summary)
- [O23] https://support.ordoro.com/category/order-management/order-management-order-management (summary of the cancelled-order article)

**ShipHero**
- [S1] https://www.shiphero.com/pricing
- [S2] https://software-help.shiphero.com/hc/en-us/articles/8496651716109-User-Guide-ShipHero-Web-Dashboard (image `shiphero/01`)
- [S3], [S5] https://software-help.shiphero.com/hc/en-us/articles/8496706341133-User-Guide-Web-Dashboard-Orders-Menu (image `shiphero/02`)
- [S4] https://software-help.shiphero.com/hc/en-us/articles/47625525684493-Overview-Manage-Orders-Page-in-ShipHero
- [S6] https://software-help.shiphero.com/hc/en-us/articles/4419353883661-Overview-Bulk-Ship-in-ShipHero
- [S7] https://www.shiphero.com/pick-and-pack (image `shiphero/04`)
- [S8] https://www.shiphero.com/software/rate-shopping (image `shiphero/03`)
- [S9] https://software-help.shiphero.com/hc/en-us/articles/41556301027725-Overview-Label-Generation-and-Rate-Shopping
- [S10] https://software-help.shiphero.com/hc/en-us/articles/50169327170957-Overview-Hospital-Feature-in-ShipHero
- [S11] https://software-help.shiphero.com/hc/en-us/articles/8497107616269-User-Guide-ShipHero-iOS-Mobile-App (image `shiphero/05`)
- [S12] https://www.shiphero.com/tap-to-pack
- [S13] https://www.shiphero.com/features/picker-performance-dashboard (image `shiphero/06`)
- [S14] https://software-help.shiphero.com/hc/en-us/articles/18731375412621-Getting-Started-Basic-Account-Setup (image `shiphero/07`)

**Rollo Ship**
- [R1] https://support.rollo.com/support/solutions/articles/29000051574-buy-your-first-rollo-ship-label-create-first-shipment (images `rollo-ship/01` to `04`, `07`)
- [R2] https://support.rollo.com/support/solutions/articles/29000051172-what-is-rollo-ship-
- [R3] https://apps.shopify.com/rollo (image `rollo-ship/05`)
- [R4] https://www.rollo.com/ship/ (video https://rollo-bucket.b-cdn.net/Static/rollo-app.mp4; image `rollo-ship/06`)

**Shopify Shipping**
- [SH1] https://www.shopify.com/shipping (images `shopify-shipping/01`, `02`; marketing illustrations)
- [SH2] https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/buying-labels/buying-labels
- [SH3] https://changelog.shopify.com/posts/shipping-service-suggestions-are-now-available-when-purchasing-shopify-shipping-labels
- [SH4] https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/buying-labels/buying-labels-in-bulk
- [SH5] https://changelog.shopify.com/posts/purchase-shipping-labels-in-bulk-from-the-shipping-labels-page
- [SH6] https://changelog.shopify.com/posts/improved-display-of-order-items-when-buying-shipping-labels-in-bulk
- [SH7] https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/managing-labels/printing-shipping-documents
- [SH8] https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/buying-labels/return-labels
- [SH9] https://changelog.shopify.com/posts/buy-shipping-labels-automatically-with-shopify-flow
- [SH10] https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/setup
- [SH11] https://community.shopify.com/t/shopify-please-change-back-to-the-old-shipping-workflow/323904 (merchant forum on Shopify's own community site)
- Also read: https://changelog.shopify.com/posts/new-views-for-fulfillment-details-and-shipping-labels and https://changelog.shopify.com/posts/save-time-when-you-update-shipping-labels-for-multiple-orders-at-once

**eBay, Etsy**
- [E1] https://www.ebay.com/help/selling/shipping-items/labels/buying-printing-shipping-labels?id=4157
- [E2] https://help.etsy.com/hc/en-us/articles/360001967188
- [E3] https://www.etsy.com/shipping and Etsy help search summary (labels not available in the Seller app)

**Others**
- [X1] https://www.skulabs.com/pricing
- [X2] https://www.shiprush.com/
- [X3] https://www.shipsaving.com/
