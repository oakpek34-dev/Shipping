# Auctane / ShipStation Global family: how the products look and work

Research date: 2026-12-10. Scope: product UI and workflow, from official help centers, official sites and app-store listings. No accounts were created, no login wall or CAPTCHA was bypassed.

Evidence tags used on every claim:

- **SEEN** = visible in a screenshot I opened and looked at (file saved under `docs/arastirma/rakip-ekranlari/<slug>/`, or the help-article image named next to the claim).
- **READ** = stated in official text (help article, press release, product site).
- **INFERRED** = my conclusion from SEEN/READ material; not stated by the vendor.

ShipStation help articles are cited as `HS:<id>` = `https://help.shipstation.com/hc/en-us/articles/<id>`.

Method note: all help centers are Zendesk sites behind Cloudflare. They loaded normally in a browser when pages were requested one at a time; parallel requests triggered a "Just a moment" check, which I did not try to defeat (I simply went sequential). Screenshots in help articles are vendor-made, often cropped and annotated (purple/red boxes and arrows are the vendor's markup, not UI).

---

## 1. Who owns what today (ownership and positioning)

| Fact | Tag | Source |
|---|---|---|
| Auctane no longer exists as a standalone brand. WWEX Group and Auctane completed a merger on 2026-06-01; the combined company is **ShipStation Global**, backed by Thoma Bravo (CVC keeps a minority stake). auctane.com now redirects to shipstationglobal.com. | READ | https://www.shipstationglobal.com/news/shipstation-global/ ; redirect observed from https://www.auctane.com/ |
| Brands listed on the corporate site today: **ShipStation, Stamps.com, Packlink, Metapack, GlobalPost** (ex-Auctane) plus **Worldwide Express, Unishippers, GlobalTranz, JEAR Logistics, BLX Logistics** (ex-WWEX freight/3PL). | READ | https://www.shipstationglobal.com/ |
| **ShippingEasy, ShipWorks, Endicia, ShipEngine and Return Rabbit are not on the corporate brand list** any more. | READ (absence on the page) | same |
| **ShipEngine was renamed "ShipStation API"** on 2025-02-28; product, endpoints and keys unchanged. shipengine.com redirects to shipstation.com/fulfillment/api; docs live at docs.shipstation.com. | READ | https://help.shipengine.com/hc/en-us/articles/34371700662299 |
| **Endicia is sunset as a product.** The Endicia Label Server API was folded into ShipStation API; from 2026-01-31 Endicia web users are redirected to Stamps.com ("same functionality, just a different look"). endicia.com is now a signpost page to Stamps.com / ShipStation / ShipStation API. | READ | https://www.shipstation.com/welcome-to-shipstation-api/ ; https://www.endicia.com/ |
| **ShippingEasy** is still sold (30-day trial, own site, help center updated 2026-11-03) but is clearly a legacy brand: its supplies store is "ShipStation Supplies", privacy policy points to Auctane. | READ | https://shippingeasy.com/ ; https://support.shippingeasy.com/hc/en-us/sections/4406921783963 |
| **ShipWorks** is still sold: "Windows installed on-premise shipping software with cloud components", for warehouses / high volume. | READ | https://www.shipworks.com/ |
| **Return Rabbit** (acquired 2023) still has its own site, Shopify-only returns/exchanges. ShipStation itself now has a native Returns tab and returns portal with Shopify exchanges. | READ | https://returnrabbit.com/ ; HS:49977365632923 |
| ShipStation itself added LTL freight (Oct 2026), "Ship with Walmart", AI features ("Ask ShipStation", AI rule creator) after the merger. | READ | https://www.shipstationglobal.com/news/ ; HS:53718024365595 |

Positioning (who each is for):

| Product | For whom | Form | Tag |
|---|---|---|---|
| ShipStation | E-commerce merchants of every size; the flagship and the only one receiving visible new features | Web app + mobile app + desktop print agent | READ (HS:360039628211) |
| ShipStation "Simplified View" | Merchants "who just want to get a label printed" (new, 2026) | A second, reduced UI inside ShipStation | READ (HS:53664911151003) |
| Stamps.com | Offices and small businesses: mail (stamps, envelopes) plus packages; e-commerce orders as a plan-gated extra. Also multi-location enterprises | Web app, Windows PC software, mobile | READ (https://www.endicia.com/ signpost text; help.stamps.com) |
| ShippingEasy | Small online sellers, USPS/UPS-centric, with e-mail marketing add-on | Web app | READ (shippingeasy.com) |
| ShipWorks | Warehouses and high-volume shippers wanting on-premise speed, ODBC, scan-to-ship | Windows desktop app + web "Hub" | READ (shipworks.com) |
| ShipStation API (ex-ShipEngine, absorbs Endicia ELS) | Developers / platforms | API + a small web portal | READ |
| Packlink PRO | European SMB sellers; marketplace of pre-negotiated carrier services, pay per shipment | Web app + shop plug-ins | READ (support-pro.packlink.com) |
| Metapack | Enterprise retailers (EU/UK); delivery management, carrier allocation | Web GUI ("Delivery Manager") but API-first | READ (help.metapack.com) |
| GlobalPost | International parcel carrier service sold inside the other products, not an app | Carrier | READ |

INFERRED: the family is being consolidated onto ShipStation. A new US competitor is really competing with ShipStation (two UIs: Advanced and Simplified) and, at the low end, Stamps.com.

---

## 2. ShipStation, screen by screen

### 2.1 Three generations of UI exist at once

| Generation | How to recognise it | Tag |
|---|---|---|
| **Legacy (V2)** | Black top bar, italic "ShipStation" logo, tabs Insights / Orders / Shipments / Products / Customers, grey-green left sidebar with Stores and Views nested under a status, red ages like "5d 5h" | SEEN (HS:360045864791 images 12-13) |
| **"New layout" (V3)** | Dark-green top bar; tabs Home, Insights, Orders, Shipments, Products, Customers, Scan, Add-Ons, Rates; right side icons: refresh/import, printer (label queue), gear (settings), help, user | SEEN (`shipstation/03-...png`, HS:360026190952 img 3) |
| **Current 2026 nav** | Same green bar but tabs: (Home), Analytics, **Automations**, Orders, Shipments, **Freight**, **Returns**, Products, Customers, Scan, (Fulfillments), **Supplies**, Rates, a "View Old Layout" button, a purple **"Ask ShipStation"** AI button, then refresh, printer, gear, bell, help, user | SEEN (`shipstation/08-...png`; HS:57769795329691 img 1-3) |
| **Simplified View** | White, card-based, no data grid chrome; "Shipments" page with two tabs (Awaiting Shipment / Shipped) and a green "+ New Label" button | SEEN (`shipstation/10-...png`; HS:53882748826907 img 19) |

- READ: the layout setting is account-wide ("every user on the account must use the same layout"); legacy users see a "Try Now" button (HS:48668385552027).
- READ: features only in the new layout: Rate Shopper, bundles, inventory sync, checkout rates, Scan to Verify, multi-item row expansion, pinned columns, reship, print tracking, unlimited saved views and batches (legacy: 5 views, 5 open batches per user) (HS:48668385552027, HS:360045864791, HS:4405152102171).
- READ: moving from Simplified to Advanced View is one-way (HS:53664911151003).
- INFERRED: ~11-13 top-level tabs plus 6 icons is a wide, flat top bar; in the vendor's own screenshot the "Supplies" tab is partly covered by a mascot icon (SEEN in `08-...png`).

### 2.2 Orders page (the main work screen)

Layout, SEEN in `shipstation/01`, `02`, `03`:

- **Left sidebar** (collapsible with a small round chevron): search box "Search Orders..." with an "Advanced Search" link; then the status list as an accordion: Awaiting Payment, On Hold, Awaiting Shipment, (Pending Fulfillment), Shipped, Cancelled, Order Alerts. Each status has a black/blue count pill. Expanding a status lists each **store** with its logo and its own count. Bottom of sidebar: "Open Batches" with batch names and counts and "+ Create New Batch".
- **Header**: page title = current status ("Awaiting Shipment") with a "Reload" link; top right "Group By..." and "Columns" buttons.
- **Action bar** (one row of buttons): `Create + Print Labels` (green split button, greyed until rows are selected) | lightning icon (Quickship) | Get Rate | Print ▾ | Ready To Pick | Assign To ▾ | Tag ▾ | New Order | Bulk Update ▾ | Allocate ▾ | Other Actions ▾.
- **Saved-view tabs** under the action bar: "All" plus user-named views in a single row; overflow goes to a "More Views ▾" link. In the vendor's own demo account the row holds 11 tabs with inconsistent names ("TEXAS VIEWS", "test2", "new").
- **Filter bar**: "Filter By: Store ▾ Destination ▾ Assignee ▾ Tag ▾ Allocation Status ▾ Order Date ▾ Other ▾ Saved Filters ▾" and, far right, a **"Show Sidebar" checkbox**.
- **Grid**: checkbox column, optional expand chevron, then columns. Columns seen in vendor shots: Order #, Age, Order Date, Notes (three small icons: buyer note, internal note, edit), Gift, Item SKU, Item Name, Batch, Recipient, Quantity, Order Total, Tags, Store, Status. Order # is a blue link. Age is coloured (orange "25 hr", red "7 days"). Tags are shown as small coloured vertical bars, not labelled chips. Multi-item or combined orders show "(Multiple)" / "(2 Items)" and expand in place.
- Footer in the Returns grid reads "Viewing 1 - 250 of 12,500" (SEEN, HS:49977365868315) → INFERRED: grids are paginated/virtualised in 250-row chunks.

Behaviour, READ:

- Default status shown is Awaiting Shipment (HS:360025869052).
- **Status model**: Awaiting Payment → Awaiting Shipment → Shipped, with On Hold (manual or by rule, with a "Hold Until" date that auto-releases), Pending Fulfillment (sent to a 3PL/FBA), Cancelled. Labels cannot be created in Awaiting Payment. Creating a label moves the order to Shipped (HS:360025869052, HS:360026156911).
- **Two searches**: Quicksearch is "starts-with" on tokenised fields and limited to 2 years; "Advanced Search" replaces the sidebar with a form (Order Status, Store, Order #, Recipient, Email, Item Name, Item SKU, Item Option, date range) and is "contains", defaulting to 3 months. Vendor text: "You won't be able to Quicksearch for the last few digits of an order number" (HS:360025869052; form SEEN in img 6).
- **Sorting**: click a header; drag headers to reorder. **Columns**: "Manage Columns" pop-up with a checkbox list (~45 fields incl. Custom 1-3), "16 selected", Save Columns; up to **two pinned columns** (SEEN img 10; READ HS:360045864791).
- **Group By**: only in Awaiting Shipment; Store, # Line Items, Total Quantity, Country, Item Name, Item SKU, Requested Service; two levels can be combined; group headers read "Item Name: short tshirt  Store: Manual Orders  3 Orders" and have their own select-all checkbox (SEEN `01` lower half in my working copy / HS:360025869052 img 15).
- **Filters**: ~45 filterable fields. Applying a filter auto-creates a tab "Custom View - Click to Save (n)"; a saved view = filters + columns + column order, shared with all users, unlimited. Separately, "Saved Filters" are created in **Settings > Automation > Order Filters** and reused by automation rules (HS:360035969712, HS:360045864791). INFERRED: two overlapping concepts (saved view vs saved filter) living in two different places.
- **Tags**: coloured, unlimited per order, managed from the Tag ▾ menu > Manage Tags pop-up; usable as filter, sort, and rule criteria; products/customers can carry tags that propagate to orders (HS:360026156931).
- **Assign To** a user; "When Order Status Changes" setting either hides or greys out rows another user has just shipped (HS:360026158271).
- Hovering the recipient can show a customer-history popover (optional setting) (HS:360026158271).

### 2.3 One order selected vs many selected

- **One row selected (single click)**: a **right-hand "Shipping Sidebar"** opens inside the grid area (only if "Show Sidebar" is ticked). Header shows store icon + order number, "Batch ▾" and "Print ▾". Collapsible, drag-reorderable sections: Shipping (the Configure Shipment widget), Recipient, Items, Summary, Notes. SEEN (`shipstation/05`, HS:4405152102171 img 1).
- **Click the order number or double-click the row**: the **Order Details screen** opens as a full overlay (not a route change visually; it has an X at top right and round ← → buttons at the left and right edges to step to the previous/next order). SEEN `shipstation/04`: title "Manual Orders: Order # NH105", "Show order in old view" link, "Batch All ▾", "Print All ▾"; far-left icon rail (order summary, shipments count, returns count); a "SHIPMENTS" list (Shipment 1/2/3 with status icons and a +); status pill "Awaiting Shipment", "Edit Tags ▾" and coloured tag chips; cards "Shipment Details" (Ship To with Edit, Validate Address, gift, Cost Summary, Ship By, Hold Until, Date Paid, Assigned To, Batch) and "Shipment Items" (image, unit cost, quantity bubble, stock Available/On Hand, total; Edit, Split Ship); right column "Configure Shipment" with a sticky dark footer showing carrier logo, **rate "$8.23"**, "Cost Review" and the green `Create + Print Label` split button.
- **Many rows selected**: the same sidebar changes to "**3 Rows Selected**" with "Batch (Multiple) ▾" and "Print ▾", a "Rate: $–" line with refresh, "Cost Review", `Create + Print Labels`, and collapsible sections **Revalidate Addresses**, **Apply Preset**, **Bulk Update** (links Package | Confirmation | Weight | Insurance, plus Ship From and Service rows each with an x, then an Update button) and **Items** (per order or merged per item, with large yellow quantity boxes for qty > 1). SEEN `shipstation/01`.
- READ: the Bulk Update ▾ menu in the action bar has more options than the sidebar's Bulk Update (notes, Ship By date, shipping account, templates) (HS:360026157591). INFERRED: two bulk-edit entry points with different capabilities.

### 2.4 Creating a label, step by step

Configure Shipment widget (SEEN `shipstation/05`; READ HS:360026157591):

1. "Requested" (what the buyer chose at checkout, e.g. "FedEx Ground (unmapped)") shown read-only at the top.
2. **Ship From** (dropdown or plain text) with a small **calculator icon** = open Rate Browser.
3. **Weight**: lb and oz spinners, plus a scale button ("W" weight icon / "Scale ▾") that reads a USB scale through ShipStation Connect.
4. **Service** dropdown with a gear icon (service settings); Rate Shopper strategies ("Best Value", "Cheapest", "Fastest", or custom) appear as choices in this same dropdown (READ HS:4415714484123).
5. **Package** dropdown (grouped by carrier, custom packages first) with a + to add a package.
6. **Size** L × W × H spinners.
7. **Confirmation** dropdown; **Insurance** ("Insure for" checkbox + amount, or dropdown).
8. Link "Click to save as shipping defaults for this product".
9. Footer: "Rate $7.67" with a refresh icon, "Cost Review" link, and `Create + Print Label` with a ▾ to choose "Create Label" only. READ: "The rate automatically updates as you configure your shipment."
10. "Other Shipping Options" (SEEN in Scan view and Rate Browser): Shipping Account, additional handling, non-machinable, Saturday delivery, release without signature, bill duties to payor, include return label, print postage on label, do not notify marketplace.
11. "Ship Today ▾" sets a future ship date; "Preset ▾" applies a preset.

After the click (READ HS:360026157651, HS:360026157671; SEEN print pop-up):

- If the ShipStation carrier balance is too low and auto-funding is off, a **Cost Review** pop-up interrupts: "Insufficient balance. Add funds to continue.", minimum purchase $10 (SEEN).
- Then a **Print Preview** pop-up: embedded PDF viewer on the left; right panel "Browser Print" (Download button), "Print through ShipStation Connect" printer dropdown, "Save as Label print default" checkbox, Void Label, Cancel, green "Print through ShipStation Connect". With a default printer set, this pop-up is skipped.
- READ: browser-print is not tracked by "Smart Document Tracking"; Connect print and Download are.
- The order moves to Shipped; a shipment record appears in Shipments.

**Rate Browser** (SEEN `shipstation/06`): modal with a left "Configure Rates" form (Ship From postal code, Ship To country/postal code, Residential checkbox, weight, package, size, confirmation, service class, green "Browse Rates") and a right "Rates" list. "35 out of 35 carriers available"; "View By: Carriers | All Rates". Each row: carrier logo, service name, account nickname, package, delivery estimate ("Tomorrow by 11:43 AM" / "1 Day" / "–"), price. Bottom-right "Configure Label →" leads to a second pane with full address form ("Paste US Address", Validate Address) and `Create + Print Label`; a "Create a Return Label" checkbox. READ: a "Recommended" badge tops the All Rates view; the toolbar Rate Browser can return different prices from the shipment Rate Browser because it sends fewer details; labels made this way have no order, no items, no notification e-mails (HS:360026157611).

**Presets** (READ HS:360036323651): a preset bundles ship-from, service, package, confirmation, insurance, weight, size; managed in a pop-up reached from the sidebar "Apply Preset" link or Other Actions; each can have a **hotkey**, and hotkeys can be printed as **barcodes** to scan.

**Automatic configuration** (READ HS:49851345952539, HS:38048721092123): service mapping (buyer's choice → service), product defaults / preset groups, automation rules, Rate Shopper, and "SmartFill" (weight/dims from previous similar orders).

**Quickship mode** (SEEN HS:360025869752 img 0; READ): a lightning toggle beside the create button; when on, the button turns blue and a banner "QuickShip Mode enabled" shows; a popover lists which interruptions are suppressed (Warnings, Errors, Cost Summary, Label Batch Status, Print Dialog Preview). It must first be enabled account-wide in Settings > Account > Display Options, then configured per user in Settings > Shipping > Workflow Settings, and users must log out and in.

**Label Queue** (SEEN HS:360033065152 img 1): printer icon in the top bar with a red count badge; a right-side drawer listing recent label jobs, each with a green progress bar, "1 Completed", and links Label | Packing Slip | Pick List | Archive. Failed jobs link to the order and offer "Retry all failures" (READ).

### 2.5 Batch flow

READ (HS:360035969752, HS:4405152102171, HS:4405148103579, HS:4405148104603) and SEEN (`shipstation/07`):

1. Create: "+ Create New Batch" in the Orders sidebar, or "Batch ▾" in the shipping sidebar, or simply select several orders and press Create + Print Labels (an "ad hoc" batch, auto-split by ship-from).
2. Add: select rows and click the + beside a batch name, or use the "Add to Batch" pop-up ("My Batches" list with counts, "+ Create New Batch", "Move to Batch"). An order can be in one batch only.
3. Work: batch detail looks like the orders grid with header "Label Batch: [editable name]  Batch Notes: Add a note" and a green `Process Shipments ▾` button, plus Print, Tag, Bulk Update.
4. Process: a **"Label Batch Status"** pop-up with a semicircular gauge "6 of 11 Labels Created", buttons Print Labels / Print Packing Slips / Other Docs ▾ / Archive Batch, meta (processed by, date, ship date, ship from), a "Not yet printed. Click to mark as printed" checkbox, and a red expandable "**5 Errors**" line; footer text "Your batch completed, but there were one or more errors." Processing continues in the background.
5. States: Open → Processed → Archived, listed under **Shipments > Batches** (Open / Processed / Archived) with Assign Batch, Archive Batch, Cancel Batch. Only the assigned user can process a batch; others are read-only.

### 2.6 Scan tab and Pack Station

- Classic Scan tab (SEEN `shipstation/09`): three workflows via a "Workflow" menu: Scan to Print, Scan to Verify, Scan to Verify & Print. A thin top strip "Shipment 60965065 | Order 100001 | Ship To AUSTIN TX ... View"; items list on the left with a huge quantity number; on the right a "Create Label" column (weight with "Use Scale" toggle, package, size, preset, service, confirmation, insurance, rate, ship date, delivery time, other options) and a full-width green **"Print Label (p)"** button. In verify mode each item row shows "Order Qty." and "Scanned" counters, the row and counter turn green, and a green bottom bar shows "✓ Verified" with "Edit Verification".
- READ (HS:360031021831): needs packing slips with an order barcode, ShipStation Connect, preset weights or a USB scale, and auto-funding on. Audio and visual feedback on each scan. One UPC per product only. P = print, V = mark verified.
- **Pack Station** (new, Nov 2026; SEEN HS:57769795329691 img 3, small): left settings panel with SEARCH, WORKFLOW (three options + Print Barcode Sheet), DEVICES (printer, scale), DISPLAY OPTIONS; centre "Welcome to Pack Station" with a single scan field and three explainer cards. READ: scanner is listened for continuously, rates are shown inline beside the print action, packers can flag missing/damaged items (order goes On Hold), font size is configurable; plan-gated.

### 2.7 Automation UI

- **Automations Overview** (SEEN `shipstation/08`): "Automation Playbook" row of three template cards with "Preview Template" buttons (Set Shipping Service Based on Weight, Insure Orders with ParcelGuard, Marketplace Specific Rate Shopper); "Automation Tools" with filter chips (Everything / Preparing Orders / Deciding How to Ship / Fulfilling at Scale) and cards for Order Routing (Inactive, "Set Up"), Product Preset Groups, Service Mappings, Rate Shopper, Automation Rules, Smart Fill (each "Manage").
- **Rule list** (SEEN HS:360026158331 img 3): Settings > Automation > Automation Rules; table Rule Name / Last Modified / Active ✓ / Actions (...); "Sequence the order in which automation rules are run by dragging"; "Show Inactive"; "+ Create a Rule"; a separate "**Reprocess Automation Rules**" button with a warning that it may overwrite manual changes.
- **Rule editor** (SEEN HS:49851345978779 img 2): modal "Define Rule" drawn as a vertical flow: "When: Order imported" → card with Summary (name), Active toggle, "If: Orders match these specific criteria ▾", criteria rows (field ▾, operator ▾, value), "+ Add Criteria", "Then apply the following actions", action rows (Action Type ▾ + parameter ▾), "+ Add an Action" → "Automation Complete". Buttons Delete Rule / Cancel / Save Rule. Fields needing input are outlined blue.
- READ: rules fire only when an order first enters Awaiting Shipment or On Hold; the vendor itself says rules "rely on a narrow set of system-driven triggers such as order creation" (HS:49851345978779). "AI Automation Rule Creator" and "Automation Workflows" are in Labs (HS:53718024365595).

### 2.8 Shipments, end of day, tracking

- Shipments tab (SEEN HS:360026190952 img 3; `07`): sidebar Shipped (Recent, In Transit, Delivered, Delivery Exceptions, Voided), Fulfillments, Returns, End of Day, Carrier Pickups, Batches. Action bar: Print ▾, Void Label, Update Tracking, Notify Marketplace, Assign To ▾, Create Return, "...". Same view-tab and filter-bar pattern (Store, Carrier, Ship From, Country, Ship Date, Shipping Account, Other).
- Grid columns include Shipment #, Order #, Tracking # (link to carrier site, with a status icon), **Packing Slip Printed / Label Created / Label Printed / Marketplace Notified** (icon + timestamp each: "Smart Document Tracking"), End Of Day Form ("Sent Electronically"), Ship Date, Recipient (with residential/commercial/warning icon), Service (with carrier logo). SEEN.
- **Shipment Details** (SEEN): overlay with "Shipment #423635831 ✓ Shipped", three round status icons (Packing Slip, Label Printed, Notifications Sent), Print ▾ / Other Actions ▾ / Create Return, items with yellow quantity boxes, a key-value list (Status, Tracking #, Ship Date, Ship From, Weight, Service, Package, Size, Confirmation, Insurance) and "**Total Cost: $9.26**" in green.
- **Manifests / End of Day** (READ HS:360025869792): under Shipments > End of Day; the user locates the shipments, "closes" them and prints the form. Requirements differ per carrier (a long per-carrier table: some required, some electronic, some unavailable). I did not see the End of Day screen itself (the article's only UI image is a grid column crop).
- Tracking (READ HS:360026157731): tracking link opens the carrier's own page; status icons in grid; orders merely "Marked as Shipped" get no status updates.

### 2.9 Returns

- SEEN (HS:49977365868315 img 0): a top-level **Returns** tab; left sidebar lists stores with counts plus "Manual Orders" and "Legacy Returns"; action bar Print Label / Void Label / Resend Return Label / Export; status tabs **Awaiting Shipment (5) | Processing (7) | Flagged (3) | Completed**; filters Store, Source, Refund Method, Create Date, Shipment Status, Return To; columns Request #, Store, Order #, Source (Self-service / Imported / ShipStation), Created Date, Customer.
- READ (HS:49977365632923): three ways to create a return (branded self-service portal, imported from the channel, manual label from an order or standalone); pay-on-use vs prepaid; domestic only; exchanges/refunds/restock only with Shopify; unused return labels still count against the plan's shipment limit; portal is plan-gated.

### 2.10 Products and inventory

- Products grid (SEEN HS:360025870012 img 0): action bar Add Preset Group ▾, Categorize ▾, Tag ▾, Import ▾, Export, Deactivate, Delete, New Product; filters Tags, Preset Groups, Product Type, Categories, Created At, Modified At, Image, Bundle; columns SKU, Image, Name, **Inventory (a 6-segment coloured bar)**, Active ✓.
- Product detail (SEEN img 1): overlay "Standalone Product Detail" with left vertical tabs General / Shipping / Customs / Inventory / SKU Alias / Activity; toggles "Product is active", "Product is returnable", "Product is a bundled product"; footer "Apply changes to open orders" checkbox + Save.
- READ (HS:360025870392): internal inventory (stock counts, committed inventory, Reorder Assist forecasting, sync to channels, warn/block on insufficient stock) or external. Order Details shows "Available 22 / On Hand 22" per item (SEEN).

### 2.11 Reports / Analytics

- SEEN (HS:360026158151 img 2): "Overview" with date-range dropdown; bar chart "# of New Orders each Day" (shipped vs unshipped), three big numbers, tables "Shipments by Carrier" and "Sales by Store", "Open Order Aging" horizontal bars with a red SLA line.
- READ: tab renamed Insights → Analytics; newer pages are embedded Looker dashboards (Carrier Performance, Shipment Tracking, Shipping Cost, Order Processing, Return Shipments); "Conversational Analytics" in Labs; data exports and static reports under Reports.

### 2.12 Onboarding and connections

- READ (HS:360026151511): four setup steps on the Home/"Onboard" tab: Connect a Store, Set Ship From Location, Activate ShipStation Carriers (payment method + balance), Select Label Layout (4x6 thermal vs 8.5x11). A "Setup Complete (3 of 3)" indicator sits in the top bar (SEEN HS:360026190952 img 3).
- SEEN (HS:360026151511 img 1-2): "Connect a store" card grid of 10 channel tiles with green Connect buttons or a "Connected" pill, "+ Add a store" tile, and escape links "Add an order or import CSV. You can also create a single label."; then a searchable "Connect a Store" modal of logo tiles. Carriers use the same tile modal "Connect a Shipping Provider" with a search box (SEEN).
- READ: order import is a manual "Update All Stores" from the refresh icon (also hotkey U) besides automatic refresh; connecting your own carrier accounts requires a paid add-on on most plans (HS:360025869732).
- Labs has "Demo Orders" (sample orders for exploring) (READ HS:53718024365595).

### 2.13 Settings structure

- SEEN (HS:360026158331 img 3, HS:360025870132 img 2): Settings is a separate area with a left accordion: **Account** (My Profile, Display Options, Payment & Subscription, User Management, API Settings), **Selling Channels** (Store Setup...), **Branded Customer Pages**, **Templates**, **Automation** (Order Filters, Automation Rules), **Shipping** (Carriers, Ship From Locations, Rate Shopper, Workflow Settings, packages, international...), **Printing** (Printing Setup, ShipStation Connect), **Inventory Management**, Add-Ons, Integration Partners. The Settings home is a plain page of icon + heading + blue links (Import Orders, Printing, Labels, Customer Communication, Account, Add-Ons).
- READ: Display Options mixes user-level and account-level settings, distinguished only by a one-person vs three-person icon (HS:360026158271).

### 2.14 Keyboard shortcuts and barcodes

READ (HS:4403830407067), sheet SEEN (img 3-4):

- Basic: `?` list hotkeys, `Esc` close, Shift/Ctrl+click select, ▲▼ move row, ◄► previous/next Order Details, Ctrl+Shift+S barcode listening.
- Advanced (on by default): `/` focus Quicksearch, `U` update stores, `N` new order, `V` view order details, `W` read scale, `R` get rate, `Q` toggle Quickship, `S` create label, `C` rate calculator, `B` new batch, `O+R` reload grid, `P+B` process open batch, `M+S` mark shipped, `P+S` packing slip, `P+L` pick list, `O+S` order summary, and `G+…` navigation chords (G+O orders, G+S shipments, G+B batches, G+E end of day, G+P products, G+A+C carrier settings, ...).
- Every hotkey can be printed as a barcode sheet so a scanner can trigger it; presets can have custom hotkeys/barcodes.

### 2.15 Printing: ShipStation Connect

READ (HS:360026157851, HS:360026157671): a desktop agent (Windows/macOS) that relays print jobs to USB printers and reads USB scales and Cubiscan dimensioners; lets any user/any computer/mobile print to a workstation's printer; default printer per document type skips the dialog. Vendor-stated limits: wireless/network printers and **Rollo printers are unsupported** with Connect; users must be logged in to the same account; without Connect the fallback is PDF download or the browser print dialog.

### 2.16 Mobile app

SEEN (HS:360025853732, HS:360025853752; screenshots are from an old iOS build): dark header with hamburger, status dropdown ("Awaiting Shipment ▾" with counts), search, overflow; order list cards (store icon, order #, recipient, city, SKU, date, amount, item count, status); "Filter by" sheet (Store, Destination, Assignee, Tags, Order Date); Order Details with three buttons Create Label | Print | Actions and a two-column shipping summary; "Print With..." sheet: Preview (Download) / ShipStation Connect / Send Via Email.
READ (HS:360025853692): also barcode scanning with the camera, void, returns, end-of-day, analytics tiles, inventory lookup/transfer, mobile picking with totes. Cannot add funds on iOS.

### 2.17 Visual style

SEEN across the images above:

- Colour: very dark green top bar and selected-sidebar rows; one saturated green for primary buttons; blue for links; black count pills; grey disabled buttons; light-blue selected rows; yellow boxes for quantity > 1; red/orange text for order age; green "Rate" text.
- Typography: Roboto-like sans, small (about 12-13 px in the grid at native scale); dense rows (~30 px).
- Status is shown mostly by *position* (which sidebar status / tab you are in) and by tiny monochrome icons (notes, print tracking, marketplace notified) rather than labelled chips; exceptions: the "Awaiting Shipment" pill and coloured tag chips in Order Details, and "Label Created" outline pills in Simplified View.
- Errors: surfaced in pop-ups and the Label Queue ("5 Errors" expandable red link in the batch status pop-up; "Insufficient balance" in Cost Review); per-row inline error state in the grid was not seen. Operational notices go to a bell "Notifications" drawer with Unread/All tabs and a 30-day log (SEEN HS:360025869112 img 0).
- Heavy use of modal pop-ups and overlays: Order Details, Shipment Details, Product Detail, Rate Browser, Manage Columns, Manage Tags, Presets, Add to Batch, Cost Review, Print Preview, Label Batch Status, Define Rule.

---

## 3. The sibling products

### 3.1 Stamps.com (slug `stamps-com`)

- Who: offices/SMBs that mail and ship; READ.
- Top nav (SEEN `05`, `02`): Mail | Orders | Products | Contacts | History ▾ | Reports | Supplies | Help; balance ("$13.65 ▾") and "Your Account ▾" at right. White, airy, navy primary buttons, red brand accent.
- Main label flow is a **single form page on the Mail tab**, not an order grid (SEEN `01`): left card Print On (label/paper format) → Mail From → Destination Country → Deliver To (free-text address box, "Select Contacts") → Email Tracking → Shipment Details with two tabs "Select Service | Compare Rates" → Carrier → Weight (+ Weigh, Auto); right card "Label Settings" with a **live preview of the sheet/label showing where the postage prints**, Additional Settings (Hide Label Value, Print Receipt, Cost Code); sticky dark footer "Total: $6.05  [Print Sample] [Print Label]".
- **Rate Advisor** (SEEN `05`): modal with from/to, weight, dims in one top row; left filters (carriers, packaging, ETA slider, price slider); tabs Cheapest | Fastest; rows with logo, service, feature tags, "2 Days", price pill.
- Orders tab (plan-gated; SEEN `02`, `03`, `04`): left status list Awaiting Shipment / Shipped / Canceled / On Hold; toolbar Print, + Add, Move ▾, Tags ▾, More Actions ▾, Import, Export, Refresh, Feedback, Settings; wide grid; selecting one order opens a right drawer "Order #..." (Apply Preset, Ship From, Destination Country, Delivery Address text box, phone, e-mail, Weight + Weigh, Carrier, Service with price beside it, Insure For, Tracking, Reference) with Print + "Total Ship Cost"; selecting two opens "**2 Orders – Bulk Update**" where each field has a checkbox to opt in, plus "Save as Preset" and "Update Orders".
- Print dialog (SEEN `04`): "Printing On" dropdown listing paper/label stocks ("Plain Paper (letter) – Standard 4x6 label – 1 per page", Avery numbers), "Requires 1 Sheet", Preview, Print Message.
- Different from ShipStation: form-first rather than grid-first; label stock chosen visually before printing; prices shown next to each option in the form; automation rules and service mapping exist but are simpler (READ help.stamps.com Ecommerce category). Also a Windows "Classic PC Software" still documented (READ).

### 3.2 ShippingEasy (slug `shippingeasy`)

- Who: small online sellers; READ.
- Layout (SEEN `01`, `02`): **left vertical nav** (Dashboard, Carrier Funds, Shipping, Supplies, Tracking, Products, Marketing, Reports, Settings; user + alert bell at bottom; "Create New Label ▾" and "Search order history" at top). READ: moved from horizontal to vertical nav; the Shipping section holds ORDERS, READY TO SHIP, READY FOR PAYMENT, SHIPMENT HISTORY with counts.
- Orders page (SEEN `02`): toolbar refresh, Group as Batch, Pick & Pack ▾, More ▾, Buy Label; filter row Store ▾ SKU ▾ Destination ▾ QTY ▾ Date Range ▾ More Filters, Saved Filters; columns Store, Order Number, Date, $Shipping, Qty, Item Name, SKU, Weight, Recipient, Req. Service; "1-50 of 60" pager.
- Label flow is a **multi-page pipeline** (READ + SEEN): ORDERS → select → "Group as Batch" → **READY TO SHIP** page (left "pending queue" of batches; right panels Your Shipping Cost, Shipping Address, Carrier Services and Packaging with preset/carrier/service/packaging/weight, ship date, confirmation, insurance, return options) → `Buy & Print Label` / `Buy Label` / "Add to Cart" → READY FOR PAYMENT (a cart). A newer shortcut "Buy Labels" from the ORDERS page shows a summary modal (service, number of labels, total, "Print Packing Slips" checkbox, Buy) when presets/rules already gave each order a rate (SEEN `03`).
- **Quick Panel** (SEEN `02`): Cmd/Ctrl+K command palette: `#` search orders, `?` search help, `/` jump to pages. Notable: ShipStation has nothing equivalent documented.
- Different from ShipStation: queue/cart metaphor, batch limit 200, cannot add orders to an existing batch, domestic and international cannot be mixed (READ).

### 3.3 ShipWorks (slug `shipworks`)

- Who: warehouses/high volume on Windows; READ.
- Layout (SEEN `01`, `02`): Office-2007-style **ribbon** (Home, Scan-to-Ship, History, Products, Output, Manage, View, Help, Shipping) and **dockable panels**: Filters tree (All, per-store, Destination > U.S. Residential/Commercial/PO Box/International/Ambiguous/Invalid, Age > Today/Last 7 days, each with live counts), Orders grid, Notes, Items, Charges, **Shipping panel** (Provider, From, To, Shipment Details, big "Create Label" button) and a **Rates panel** always visible beneath it listing every service with days and price; status bar "Orders: 331  Selected: 1".
- Label flow: select order → adjust in Shipping panel → click a rate in the Rates panel → Create Label; prints straight to the label printer (READ). Batch: tick orders → "Ship Orders" opens a separate window where multiple shipments are edited together → Create Labels (READ). Weight import shortcut Ctrl+Shift+W (SEEN in panel).
- **Scan-to-Ship** tab: stripped-down single-order view with collapsible panels and a "Configure Fields" checklist to hide sections (SEEN `05`); scan-based quality control (READ).
- Automation = **Filters + Actions**: an Action Editor "When the following occurs: An order is downloaded → Run these tasks: Print using The order with template ..." (SEEN `04`); "Shipping Rules" and "Profiles" (= presets).
- Admin split: warehouses, carriers, products are configured in a web "Hub" (clean modern form, SEEN `06`), while shipping happens in the desktop app.
- Different from ShipStation: everything on one screen with rates permanently visible, zero web latency, right-click context menus; visually the most dated of the family.

### 3.4 ShipStation API / ex-ShipEngine (slug `shipstation-api`)

- Who: developers; READ. Portal (SEEN `01`): dark-green left nav Home, Configuration (API Keys, Carriers, Order sources, Webhooks), Analytics (NEW), Automation (Shipping Rules), Shipping (Shipments, Tracking Portal, Insurance, Label Branding), Account, Logout.
- Shipping Rules editor (SEEN `01`): numbered "Statement 1 / 2" cards reading as sentences: "If [Total weight] [Is less than] [2] [Kg] And [To country] [Is] [United Kingdom] Then allocate to [carrier account] [service]", "Else if ...", drag handles for priority, "+ Add condition". Cleaner than ShipStation's rule modal.
- Order Sources page mirrors ShipStation's store tiles (SEEN `02`); analytics are embedded dashboards (SEEN `03`).
- No order grid or label wizard for merchants; an "Endicia Web Client" link is offered for one-off labels (READ).

### 3.5 Packlink PRO (slug `packlink`)

- Who: European SMBs; READ.
- Flow (READ support-pro.packlink.com articles 4403738922770, 209516169): "New shipment" → origin/destination postcodes + weight/dimensions (add parcels) → list of services with prices → "Book now" → sender/recipient details → collection date or drop-off point → contents/value and optional protection → pay (card/PayPal). Imported orders sit in left-menu queues **Drafts → Ready for payment → (paid/labels)**; bulk-select then "Pay all", with bulk "Edit services / Purchase extra protection / Edit content / Edit packages / Delete".
- SEEN only as the Shopify-embedded app (`01`, `02`): a plain Polaris table of orders with tabs All / Not created / Pending / Shipped and a "Packlink shipping status" pill column; a "Shipping services" table (carrier logo, service, days, Active/Inactive pill, Domestic, Drop Off / Pick up / Delivery icons).
- Different from ShipStation: quote-first (price before address), pay-per-shipment checkout instead of a prepaid balance, pickup/drop-off as a first-class choice.
- Not seen: the standalone Packlink PRO web app (its help center has no screenshots, and the app is behind login).

### 3.6 Metapack (slug `metapack`)

- Who: enterprise; READ. "Delivery Manager" GUI (SEEN `01`-`03`): navy top bar "DM", hamburger, Setup, Log out; "Consignments" search = a large form of date-range pairs (Allocated/Despatch/Expected/Completed/Created/Modified on or after ... on or before), status, carrier, warehouse, max results; consignment editor with nine tabs (Collection, Delivery, Details, Products, Dangerous Goods, Options, Status, Advanced, History), service-group checkboxes and buttons "Delivery days by service type...", "Advanced Allocation...", "Show Carriers...", "Choose Best Carrier", "**Why Not?**" (explains why a carrier was excluded).
- Vocabulary: consignment, allocate, manifest, trailer. READ: the GUI is recommended for testing; production use is via API.
- Different from ShipStation: rules-based carrier *allocation* is the core; no storefront order grid. Looks like a 2010s enterprise admin tool.

### 3.7 Endicia, GlobalPost, Return Rabbit

- Endicia: no product UI remains (redirect to Stamps.com) (READ). GlobalPost: carrier service, site returned a Cloudflare check (not accessed). Return Rabbit: marketing site only viewed; not analysed.

---

## 4. Findings

### 4.1 Patterns common to the whole family

1. **Same mental model everywhere**: status buckets on the left (Awaiting Shipment / Shipped / On Hold / Cancelled), a dense order grid in the middle, a shipping form on the right (ShipStation sidebar, Stamps.com drawer, ShipWorks Shipping panel). SEEN in all three.
2. **Same shipping form order**: Ship From → Weight (+ scale button) → Service → Package → Size → Confirmation → Insurance → Rate → Create/Print. SEEN in ShipStation, Stamps.com, ShipWorks, ShippingEasy.
3. **Rate shown inside or beside the primary button**, with a separate "compare rates" modal (Rate Browser / Rate Advisor / Rates panel). SEEN.
4. **Presets + rules + service mapping** as the automation trio, with near-identical naming (Presets/Profiles, Automation Rules/Actions/Shipping Rules). READ/SEEN.
5. **Multi-select turns the side panel into a bulk-update form** (ShipStation "3 Rows Selected", Stamps.com "2 Orders – Bulk Update"). SEEN.
6. **A desktop print agent** for one-click printing and USB scales (ShipStation Connect, Stamps.com Connect, ShippingEasy ConnectEasy; ShipWorks is itself desktop). READ.
7. **Prepaid postage balance** with auto-fund (ShipStation Balance, One Balance, Stamps balance in header). SEEN/READ.
8. **Split primary button** "Create + Print Label ▾ / Buy & Print Label ▾". SEEN.
9. **Zendesk help centers + plan-gating banners** ("This feature is not available on all subscription plans") repeated inside many articles. READ.
10. Shared green/navy palette and tile-style "connect a store/carrier" pickers after the ShipStation rebrand. SEEN.

### 4.2 What looks dated, cluttered or slow (tied to screens)

1. **Three ShipStation UIs plus feature forks.** Legacy, new layout, 2026 nav and Simplified View coexist; many articles carry a second "Legacy Layout" section; Scan has "Classic" vs "Pack Station"; Order Details has a "Show order in old view" link; returns have "Legacy Returns". (SEEN/READ §2.1) INFERRED: users and support must know which variant they are in.
2. **Overloaded Orders chrome.** Above the first data row there are five stacked bands: top nav (11+ tabs), title row, action bar (11 controls), view tabs, filter bar (8 menus + Show Sidebar). (SEEN `02`) On a 900 px-high screen that leaves limited room for rows. (INFERRED)
3. **The shipping sidebar is hidden behind a "Show Sidebar" checkbox**; several help articles repeat "If you do not see the sidebar, ensure Show Sidebar is ticked". (READ HS:360026157591, HS:360036323651)
4. **Two searches with surprising rules**: starts-with Quicksearch (cannot find the last digits of an order number; 2-year limit) vs a separate Advanced Search form (3-month default). (READ HS:360025869052)
5. **Duplicate concepts in different places**: saved views (Orders page) vs saved filters (Settings > Automation); sidebar Bulk Update vs Bulk Update menu with different fields; toolbar Rate Browser vs shipment Rate Browser that can quote different prices. (READ)
6. **Modal pile-up on the core action.** A first-time label can pass through Cost Review → Print Preview → (batch) Label Batch Status; skipping them needs Quickship, which requires an account-level setting, a per-user settings page and a re-login. (READ HS:360025869752)
7. **Errors are detached from rows.** Batch failures appear as "5 Errors" inside a pop-up or in the Label Queue drawer, then link out to each order. (SEEN `07`, READ HS:360033065152)
8. **Low-information status visuals.** Tags are thin unlabelled colour bars in the grid; notes/print/notification state are tiny grey icons that need hover; combined rows show "(Multiple)" in several columns. (SEEN `01`, `02`)
9. **Rules are import-time only**, need a manual "Reprocess Automation Rules" with an overwrite warning, and live in Settings rather than next to orders. (SEEN/READ §2.7)
10. **Manual-feeling sync**: an "Update All Stores" refresh icon and hotkey, "Reload" link on every grid. (READ/SEEN)
11. **Printing friction**: Connect does not support network/wireless or Rollo printers; browser print loses print tracking. (READ HS:360026157851, HS:360026157671)
12. **Settings sprawl**: 9 accordion groups; user-level and account-level options mixed on one page and distinguished only by an icon. (SEEN/READ §2.13)
13. **Siblings**: ShipWorks is a Windows ribbon app (SEEN); Metapack's consignment search is a wall of date pickers (SEEN); ShippingEasy needs page hops ORDERS → READY TO SHIP → READY FOR PAYMENT (READ); Stamps.com hides e-commerce features behind plans (READ); the mobile help screenshots date from 2019 (SEEN).
14. **Plan-gating inside workflows**: Rate Shopper customisation, own-carrier connection, returns portal, barcode scanning, Pack Station each depend on plan or add-on. (READ) INFERRED: a user hits upgrade walls mid-task.

Cross-check: user-reported complaints are covered separately in `docs/arastirma/shipstation-ux-pain-points.md`; this section lists only what the vendor's own screens and docs show.

### 4.3 What is genuinely good and must be matched

1. **Grid + side panel for single and bulk edit without leaving the list** (SEEN `01`). Fast for repetitive work.
2. **Live rate on the primary button** and the rate updating as fields change (SEEN `04`, `05`).
3. **Group By with per-group select-all** and in-row expansion of multi-item orders (SEEN).
4. **Saved views as tabs with live counts**, per-view columns, pinned columns (READ/SEEN).
5. **Presets with hotkeys and printable barcodes**; every hotkey printable as a barcode; `G+…` navigation chords (READ/SEEN).
6. **Scan to Verify & Print** with large counters, colour and sound feedback, auto-advance to the next scan (SEEN `09`, READ).
7. **Smart Document Tracking**: per shipment, was the packing slip printed, label created, label printed, marketplace notified, with timestamps (SEEN).
8. **Label Queue / background processing** so the user keeps working during a batch (SEEN/READ).
9. **Rate Shopper strategies selectable as a "service"** (Best Value / Cheapest / Fastest) and usable in rules (READ).
10. **Order Details with multiple shipments per order**, split ship, per-item stock, previous/next arrows (SEEN `04`).
11. **Paste-an-address parsing** and address-validated indicator (READ/SEEN).
12. **Hold Until date** that auto-releases; assignment to users; grey-out of rows shipped by a colleague (READ/SEEN).
13. From siblings: Stamps.com's **label-stock preview** and Rate Advisor filters (SEEN); ShipWorks' **always-visible Rates panel** and live filter-tree counts (SEEN); ShippingEasy's **Cmd+K Quick Panel** (SEEN); ShipStation API's **sentence-style rule statements** (SEEN); Metapack's **"Why Not?"** explanation for excluded carriers (SEEN); Simplified View's **4-step collapsing label wizard with Best Value / Cheapest / Fastest badges and a Label Summary card** (SEEN `10`).

### 4.4 Ten highest-value UI/workflow ideas for a new product

| # | Idea | Evidence it answers |
|---|---|---|
| 1 | **One UI that scales, not two.** A single orders screen whose density and panels adapt (guided first label for a new account, same screen grows into grid + panel), with no one-way "Advanced" switch and no legacy fork. | ShipStation ships Simplified vs Advanced with a one-way move, plus Legacy/New/Classic forks (§2.1, 4.2-1). |
| 2 | **Always-on detail panel with inline rate list.** Selecting a row always shows the shipping panel (no "Show Sidebar" toggle) and the panel shows the top 3 rates (cheapest / fastest / best value) inline, ShipWorks-style, with "all rates" one click away. | Hidden sidebar (4.2-3); Rate Browser is a separate modal (§2.4); ShipWorks Rates panel and Simplified View badges are the good versions (4.3-13). |
| 3 | **One search box that just works**: contains-match across order #, name, e-mail, SKU, tracking, any date, plus a Cmd/Ctrl+K palette for orders, pages and actions. | Two searches with starts-with and date limits (4.2-4); ShippingEasy Quick Panel proves the palette pattern in this market (§3.2). |
| 4 | **One-click "Buy + Print" with zero mandatory modals**: cost shown on the button, balance auto-handled inline, print goes to the remembered printer; review screens are opt-in, not opt-out. | Cost Review → Print Preview → Batch Status chain and the multi-step Quickship enablement (4.2-6). |
| 5 | **Errors live on the row.** After a batch, failed orders stay in the grid in a "Needs attention" view with the carrier's message and the offending field highlighted in the panel; fix and retry in place. | "5 Errors" inside a pop-up / Label Queue linking out (4.2-7). |
| 6 | **Readable status at a glance**: labelled status and tag chips, a single "ready / missing weight / address issue / rate error" readiness indicator per row, plain-text print and notification state. | Thin colour bars, tiny grey icons, "(Multiple)" cells (4.2-8); Smart Document Tracking is the data worth keeping (4.3-7). |
| 7 | **Views = filters, one concept.** A saved view stores filters, columns, sort and grouping, has a live count, can be personal or shared, and can be used directly as a rule condition. | Saved views vs saved filters split across Orders and Settings; 11 cluttered shared tabs in the vendor demo (§2.2, 4.2-5). |
| 8 | **Rules that read as sentences, can be tested and re-run safely**: "If weight < 2 lb and destination is US then use Cheapest"; preview which current orders would match before saving; apply to existing orders without overwriting manual edits; reachable from the orders screen ("make this a rule" from a bulk edit). | Import-time-only rules, Reprocess with overwrite warning, rules buried in Settings (4.2-9); ShipStation API statement layout and Stamps.com "Save as Preset" from bulk edit are the good patterns (§3.4, §3.1). |
| 9 | **Printing that works without an agent for the common case, and a tiny agent for scales/auto-print**: correct 4x6 output to any printer incl. network and Rollo, a visual label-stock preview, and print state tracked whichever path is used. | Connect limits and untracked browser print (4.2-11); Stamps.com label preview (4.3-13). |
| 10 | **A keyboard-and-scanner-first pack mode on the same data**: scan order → verify items with big counters and sound → weight from scale → auto-buy cheapest → auto-print → next; all hotkeys discoverable (`?`) and printable as barcodes; live store sync instead of a manual refresh button. | Scan to Verify & Print, hotkey/barcode sheets and presets are the family's strongest ideas (4.3-5, 4.3-6) but sit in a separate tab with Classic/Pack Station forks and plan gates (4.2-1, 4.2-14); manual "Update All Stores" (4.2-10). |

---

## 5. Saved screenshots and their sources

All under `docs/arastirma/rakip-ekranlari/`. Montages are several vendor images placed side by side; nothing was redrawn.

| File | Source |
|---|---|
| `shipstation/01-orders-grid-multiselect-shipping-sidebar.png` | HS:360025869052 (View, Search, and Sort Orders), attachment 39078421949723 |
| `shipstation/02-orders-grid-action-bar-saved-view-tabs-filter-bar.png` | HS:360025869052, attachment 39078420153243 |
| `shipstation/03-orders-status-sidebar-quicksearch-topnav.png` | HS:360025869052, attachment 39078418311067 |
| `shipstation/04-order-details-screen-configure-shipment.png` | HS:360025869072 (Edit Order & Shipment Details), attachment 19688526299931 |
| `shipstation/05-configure-shipment-widget-sidebar-vs-details-vs-legacy.png` | HS:360026157591 (Configure Shipping), attachments 37942676444699, 35980588049435, 34615902623003 |
| `shipstation/06-rate-browser-all-rates-and-configure-label.png` | HS:360026157611 (Compare Rates), attachments 35356021451931, 35356040528155 |
| `shipstation/07-batch-status-and-batches-list.png` | HS:4405148104603 and HS:4405148103579, attachments 37399664578715, 37688470438811 |
| `shipstation/08-automations-overview-2026-top-nav.png` | HS:49851345952539 (Manage Automation), attachment 49851381557403 |
| `shipstation/09-scan-to-print-and-scan-to-verify.png` | HS:360031021831 (Verify & Print Shipments with Barcode Scan), attachments 36024822068251, 36024811440283 |
| `shipstation/10-simplified-view-create-label-4-steps.png` | HS:53882739885339 (Create a Shipping Label in Simplified View), attachments 53882740214427, 53882733982491, 53882740353691, 53882740428827 |
| `shippingeasy/01-side-nav-ready-to-ship-carrier-services.png` | support.shippingeasy.com articles "Navigation Bar | Guide", "Ready to Ship Page", "Create a Batch Shipment | How To" (attachments 52034791899163, 58154651650331, 20259402447515) |
| `shippingeasy/02-quick-panel-over-orders-grid.png` | support.shippingeasy.com "ShippingEasy Quick Panel" (attachment 23095137718043, GIF frame) |
| `shippingeasy/03-buy-labels-modal-from-orders-page.png` | support.shippingeasy.com "Buy Labels and Packing Slips Simultaneously | How To" (attachment 20259427118619) |
| `shipworks/01-main-window-default-panels.png` | https://support.shipworks.com/hc/en-us/articles/4407059570843 |
| `shipworks/02-shipping-panel-ribbon.png` | https://support.shipworks.com/hc/en-us/articles/4407065214235 |
| `shipworks/03-filters-panel-tree.png` | https://support.shipworks.com/hc/en-us/articles/4406863674523 |
| `shipworks/04-action-editor.png` | https://support.shipworks.com/hc/en-us/articles/4406863756827 |
| `shipworks/05-scan-to-ship-shipment-details.png` | https://support.shipworks.com/hc/en-us/articles/4407048708379 |
| `shipworks/06-hub-add-warehouse-web.png` | https://support.shipworks.com/hc/en-us/articles/4407058020123 |
| `stamps-com/01-mail-tab-create-label-form-with-preview.png` | https://help.stamps.com/hc/en-us/articles/20821615388059 |
| `stamps-com/02-orders-grid.png`, `03-orders-multiselect-bulk-update-panel.png` | https://help.stamps.com/hc/en-us/articles/20821062506267 |
| `stamps-com/04-order-side-panel-and-print-dialog.png` | articles 20821062506267 and 20821615388059 |
| `stamps-com/05-rate-advisor.png` | https://help.stamps.com/hc/en-us/articles/20821520895515 |
| `shipstation-api/01-portal-side-nav-and-shipping-rules.png` | https://help.shipengine.com/hc/en-us/articles/21971578607131 and /34802662770715 |
| `shipstation-api/02-order-sources.png` | https://help.shipengine.com/hc/en-us/articles/53725686014235 |
| `shipstation-api/03-analytics-label-overview.png` | https://help.shipengine.com/hc/en-us/articles/40700028063387 |
| `packlink/01-shopify-embedded-orders-list.png`, `02-shopify-embedded-shipping-services.png` | https://apps.shopify.com/packlink-pro (listing screenshots) |
| `metapack/01-delivery-manager-consignment-search.png` | https://help.metapack.com/hc/en-gb/articles/360013902618 |
| `metapack/02-delivery-manager-create-delivery-form.png` | https://help.metapack.com/hc/en-gb/articles/360009367518 |
| `metapack/03-delivery-manager-consignment-options-allocation.png` | https://help.metapack.com/hc/en-gb/articles/360007901398 |

Viewed but not saved (cited inline by article and image number): legacy Orders screen, Manage Columns, Advanced Search, Group By, Label Queue, Print Preview, Quickship popover, rule list and rule editor, Shipments grid, Shipment Details, Returns grid, Products grid and detail, Analytics overview, onboarding store tiles, carrier tiles, settings home, notifications drawer, hotkey barcode sheets, mobile screens, Pack Station welcome, Simplified View shipments list.

---

## 6. What I could not access or did not verify

- **The live applications.** Everything is from vendor documentation and listings; no account was created. Real performance (load times, lag) was therefore not measured; "slow" items in 4.2 are about extra steps, not timings.
- **A full-window, unannotated screenshot of the current (late-2026) ShipStation Orders page.** The 2026 top nav was seen only on the Automations and Scan pages; the Orders screenshots are from the 2025 "new layout". Whether the Orders page changed with the 2026 nav is unknown.
- ShipStation screens not seen (READ only or not at all): End of Day / manifest screen, Carrier Pickups, Rate Shopper settings page, presets pop-up contents, return detail page and returns portal, Freight/LTL tab, Supplies tab, Home dashboard, Customers tab, user permissions, "Ask ShipStation" AI panel, inventory grid, Looker dashboards, packing-slip template editor.
- ShipStation videos (ShipStation 101, demo videos) and ShipStation University courses were not watched.
- ShipStation mobile app-store listings (Apple/Google) were not opened; mobile findings come from help-center screenshots that are several years old.
- The ShipStation Shopify App Store listing images are marketing illustrations with stylised UI fragments, not real screens; they were viewed and not used as evidence of layout.
- ShippingEasy and ShipWorks marketing-site images are stylised mock-ups or photos; real UI came only from their help centers.
- **Packlink PRO standalone web app**: no screenshots available publicly (help center is text-only; packlink.com PRO marketing URLs returned an error page; app is behind login). Only the Shopify-embedded app was seen.
- **Metapack**: only Delivery Manager help screenshots; newer modules (Intelligence Hub, tracking, returns portal) not reviewed.
- **GlobalPost** site returned a Cloudflare verification page (not accessed). **Return Rabbit** product UI not reviewed. **Endicia** has no remaining product UI.
- A bulk read of the help centers through their content API was not performed (blocked by the session's permission policy); articles were opened individually, so coverage is the ~75 articles listed, not the whole help center.
