# UI and workflow research: Shippo, Pirate Ship, Easyship, Sendcloud

Research date: 2026-12-10. Scope: how the four independent multi-carrier shipping apps look and work, screen by screen. No accounts were created; nothing behind a login was opened.

## How to read this report

Every claim carries one of three evidence tags:

- **SEEN** – visible in an official screenshot that was downloaded and viewed. Saved copies are in `docs/arastirma/rakip-ekranlari/<product>/` and are referenced as `[PS-04]`, `[SH-02]`, `[ES-07]`, `[SC-05]` (index in section 9).
- **READ** – stated in official text (help center, pricing page, app-store listing). Source IDs like `(P3)` resolve in section 10.
- **INFERRED** – my conclusion from SEEN/READ evidence; not directly stated by the vendor.

Screenshots come from help articles and Shopify App Store listings. Help-center screenshots can lag the live product, and app-store art is partly stylized; where a picture is a stylized mock-up rather than a real capture it is said so.

---

## 1. Pirate Ship

**Who / pricing.** US sellers shipping USPS and UPS only. Free: "no markups, fees, or minimums - the only thing you pay for is your labels"; revenue comes from carrier partnerships. READ (P13, P14)

### 1.1 Navigation and home ("Ship" page)
- Left rail with six large illustrated items: **Ship, Rates, Reports, Settings, Support, Logout**. No nested menus are visible. SEEN [PS-01]
- The Ship page is both home and history. Top: three round illustrated buttons, **Create a Single Label / Upload a Spreadsheet / Import from Integrations**. Below: one search box ("Search previous labels"), three wide buttons (**End of Day**, **Schedule Pickup**, **Print Selected Labels**), then a low-density list of labels/batches: recipient name as a link, timestamp, status word, and one action button. SEEN [PS-01]
- Unfinished work stays on the same list as a draft with a blue **Input Needed** button and status "Processing". SEEN [PS-01]. Drafts are created when you click Get Rates and are never charged until Buy Label. READ (P10)
- Hovering "Ship" opens a pop-up with a "Single" shortcut. READ (P2)

### 1.2 Quick single label (no order)
One scrolling form, then one review/pay screen, then a print screen:
1. **Ship To**: Email (optional), Phone (optional), Name, Company (optional), Address, Apt/Unit (optional), City, State, Zipcode, Country. Optional fields say "(optional)" in the placeholder. A **Paste Address** link next to the heading parses a whole pasted address; pressing Ctrl/Cmd+V on page load opens it automatically. SEEN [PS-02]; READ (P9)
2. **Rubber Stamps** checkbox ("Print extra information on the label") reveals two reference fields. SEEN [PS-02]
3. **Ship From**: a dropdown of saved addresses; a new one has a "Use this address as the Return Address" checkbox and "Save Ship From Address" with a nickname. SEEN (image viewed, not saved; source P2)
4. **Type of Packaging**: a large dropdown with a product photo and a plain-language subtitle ("Box or Rigid Packaging – Any custom box or thick parcel"). **Package Dimensions (Inches)** as Length x Width x Height; **Package Weight** as Pounds + Ounces in two boxes. SEEN [PS-03]
5. **Insurance** checkbox with a one-line explanation; **Extra Services** collapsed behind a "+" (Signature Confirmation, Return Labels, Qualifies for Media Mail, Irregular Package, each with a one-line gloss). SEEN (viewed; source P2, P7)
6. Green **Get Rates** button. READ (P2)
7. **Choose a Service**: by default only ONE rate is shown – the service tagged **BEST** – with carrier logo, service name, included liability, "Estimated delivery Saturday 2/22 by 11:00 PM if shipped today", "Save 70% • Deepest discount available", struck-through retail price above the bold price, a line total ("1 label $6.35"), and a tab underneath: **"Switch to USPS for 50 cents more"**. Sort links top-right: **Best | Cheapest | USPS | UPS**. SEEN [PS-04]
8. Clicking the card expands the full list; rows carry **BEST** (black) and **CHEAPEST** (green) tags, delivery estimate, percent saved, retail strike-through and price. SEEN [PS-05]. A FASTEST tag also exists. READ (P5)
9. **Finish Purchase**: Ship Date dropdown, Current Account Balance, Total Cost, Total Charge (card selector + amount), Ending Account Balance, and a sentence: "We're going to deduct $6.35 from your account balance". Links **Previous Step** and red **Cancel & Delete Label**; large green **Buy Label**. SEEN [PS-06]
10. Result page: recipient, address with copy icon, large green **Print Label**. SEEN (viewed; source P2)

INFERRED: about 4 clicks after typing (Get Rates, Buy Label, Print Label, browser print) when the BEST default is accepted.

### 1.3 Orders ("Import" grid)
- Reached from "Import from Integrations". A spreadsheet-style grid: checkbox, Actions (green **Get Rates** + blue **Ignore**, per row), Source, Order Date, Order Items (Detailed), Address (multi-line), Order ID. Every column header has a filter/sort funnel; active filters show as chips with **Clear All Filters**. Toolbar: search ("Search by Name, Email, OrderID, Items, etc..."), **Refresh Data**, **Bulk Actions** (Export N Orders / Ignore N Orders), and a green button that changes from "No Orders Selected" to **"Get 28 Rates"**. Pager and "Display 5 ignored orders" link in the footer. SEEN [PS-07] and viewed P11 image
- Columns can be shown/hidden and dragged. READ (P12)
- No status tabs: only unfulfilled/unshipped orders are imported; shipped orders leave the grid. READ (P3)
- There is no order detail panel; opening one order = clicking its Get Rates and landing in the same label form. INFERRED from P3, P11
- No merge/split of orders; the documented workaround is manual. READ (P20)

### 1.4 Batch
- Select rows → **Get N Rates** → the same Package Details form once for the whole batch → one rate card per group. The batch rate card shows "$9.52 each", then line items "5 × UPS Ground @ $8.96 each", "5 × Delivery Area @ $0.56 average (?)", "5 labels $47.60", with "Switch to USPS for $17.68 more"; domestic and international groups get separate cards on the same page. Then **Buy Labels**, then **Print Labels**. SEEN [PS-08]
- Different weights per order come from the store ("Override") or spreadsheet columns, but the batch must share one package type/dimensions. READ (P3, P16)
- **Saved Packages** (dropdown "Package Details", with a default and a "Modify package" checkbox) and **Suggested Package** ("Similar orders shipped with: 18x12x5 - 3 lbs - Insured Value: $200 - Customs Form") which is learned from the last identical order. SEEN (viewed; P6, P8)
- Spreadsheet upload accepts any column layout (CSV/ODS/XLS/XLSX) with a mapping step; failed addresses come back as a downloadable spreadsheet to fix and re-upload. READ (P16, P21)
- Single labels created one by one cannot be bought as a batch. READ (P15)

### 1.5 Printing
- Print opens a full-screen dark overlay: a format dropdown at top ("4x6" Shipping Label – Formatted for Thermal Label Printers"), an embedded PDF preview, then **Download Label** and **Create Share Link**. SEEN [PS-09]
- Formats: 4x6, 2x7 (USPS only), 8.5x11 with 1 or 2 labels per page; ZPL file type exists in settings. No helper app – the browser's PDF print is used. Reprints are free; "Print Test Label" exists. Label size is an account setting and cannot be changed after purchase (refund and rebuy). READ (P17, P18, P19)
- Multi-print: tick rows on the Ship page → "Print x Labels"; or the Shipments grid (Created, Recipient, Email, Tracking Number with copy icon, Cost, Status; red **Refund** per row; **Export**; green **Print 4 Labels**). SEEN (viewed; source P19)
- Packing lists/gift messages only for integration orders; they print beside the label on letter paper or after each label on thermal. READ (P22)

### 1.6 After purchase, returns, tracking
- Shipment detail is a receipt-style table: service + delivery estimate, each add-on with its price, Total Cost, Ship Date, Email Recipients; buttons **File Insurance Claim, Duplicate Shipment, Export Tracking Data, Refund Label**. SEEN [PS-10]
- Unused labels are auto-refunded. READ (P1)
- Returns: pay-on-use USPS return labels, enabled only by asking support; chosen inside Extra Services as "Return Labels Only" or "Return Labels Included". No return portal. SEEN (viewed) / READ (P7)
- Tracking emails: one scheduled email with tracking number and carrier link; HTML template with merge-tag chips; no status updates, no branded tracking page. SEEN (viewed) / READ (P23, P24)

### 1.7 Onboarding, connections, settings, mobile
- Sign-up asks for email, ship-from address, password; legal name and billing address are requested; no card needed to create the account. READ (P13, P1)
- Store connection: a grid of round logo buttons ("Import from Shopify", …) plus a "Connect New Source" dropdown. Connection settings are one short form: source name, financial statuses to import, fulfillment location, a checkbox to use Pirate Ship's tracking emails instead of the store's, and "Enable Automatic Refresh". SEEN (viewed; P3, P23)
- No carrier connection step: USPS and UPS are built in. READ (P14)
- Settings pages named in docs: General Settings (label size/file type, packing lists), Saved Packages, Integrations, Tracking Emails, Ship From addresses. READ. Settings menu itself NOT SEEN.
- No automation rules feature found. INFERRED (none in the 49-article features collection; closest are Saved/Suggested Packages and default sort carrier).
- No mobile app; the site is meant to be used on any device. READ (P25)

### 1.8 Visual style
- White background, very large type and inputs, generous spacing, one saturated green for the money action, blue for secondary actions, red only for refund/cancel. Illustrated skeuomorphic icons. SEEN [PS-01..10]
- Voice is a pirate joke throughout the help center and product copy ("YARRrrr", emoji). READ. INFERRED: memorable, but would not suit every brand and costs clarity in places.

### 1.9 Why it is easy (analysis)
1. **One decision at a time, with a default already made.** The rate step shows one recommended service, not a table. SEEN [PS-04]
2. **Price is explained, not just shown**: retail strike-through, percent saved, what is included, a dated delivery promise, surcharges as named line items, and the cost of the alternative carrier in dollars. SEEN [PS-04, PS-05, PS-08]
3. **The money moment is spelled out in a sentence** and shows balance before and after. SEEN [PS-06]
4. **Nothing to configure before the first label**: no carrier accounts, no plan choice, no store required. READ (P13, P14)
5. **Same form for one label and for 500.** SEEN [PS-03, PS-08]
6. **Optional things are labelled optional or collapsed.** SEEN [PS-02]
7. **Mistakes are cheap**: drafts are free, labels refundable from the detail page, auto-refund, free reprint, Duplicate Shipment. SEEN [PS-10] / READ (P1, P10, P17)
8. **Buttons say exactly what will happen with the count** ("Get 28 Rates", "Print 4 Labels"). SEEN [PS-07]

---

## 2. Shippo

**Who / pricing.** US-centred small and mid-size merchants and developers; 40+ carriers. Starter: free, up to 30 labels/month, 1 user, 5¢/label on own carrier accounts. Pro: from $17/month (tiered by volume, up to 10,000 labels), 5 users, branded tracking, pick lists, scan-to-print. Premier: custom. READ (S1)

### 2.1 Navigation
- Top bar, not a side rail: logo, two tabs **Orders | Shipments**, and three icons on the right (analytics, settings gear, account). A floating **Help** pill bottom-left. SEEN [SH-01]
- Orders is the landing page. READ (S2)

### 2.2 Orders list
- Dense two-line rows. Columns: checkbox; **ORDER** (store icon + number, date, and a payment/fulfilment pill: "Paid", "Payment pending", "Shipped"); **CUSTOMER** (flag, name, city/state/ZIP); **ITEMS** (first item or "4 Items", weight and value); **PACKAGE** (a green "+" when missing, otherwise template name, weight and dimensions); **RATES** ("Package required", or the preselected carrier/service with price and days); a row button whose label is the next step: **View order → Buy → Shipment**; a kebab menu. SEEN [SH-01]
- Toolbar: search, "Clear all", sort ("Newest"), status dropdown ("All orders"), Date, Destination, more filters behind an arrow; then **Sync orders**, **Upload CSV**, **Create new label**. Footer: rows per page (25) and pager. SEEN [SH-01]
- Filters: All / Fulfilled / Unfulfilled, Date, Item, Destination, Weight, Store, Shipping Method; filter sets can be saved by name. Tags (icon + name, max 13 chars) are a column, a filter and an automation action. READ (S2, S10)
- Manual orders show a hippo icon and have no order number. READ (S2)

### 2.3 Opening one order
- Clicking a row opens a **right side panel** over the list ("Order details #125"), list still visible and the row highlighted. The panel is an accordion: Addresses, Items, Package, Options, Shipment date, Rates. SEEN [SH-02, SH-06]
- Rates inside the panel are grouped under small headings **CHEAPEST**, **FASTEST**, **MORE**; each row is logo, service, price, days. A sticky footer repeats the chosen service and price with a **Next** button. SEEN [SH-02]
- After Next: review → **Purchase** → choose 4x6 label PDF or 8.5x11 packing slip. READ (S3)
- When a package template is used, Shippo offers to apply it to other unfulfilled orders with the same item and then to save that as an automation rule. READ (S5, S9)

### 2.4 Selecting many
- Ticking rows replaces the toolbar with a dark green action bar: **View selected only | Edit addresses | View items | Choose package | Choose rate | Buy 3 | ⋮**; selected rows are tinted. SEEN [SH-03]
- Batch limit 100 labels; bulk side panel edits package, options, date and rates; "View selected only" lets you fix one order without losing the selection. READ (S2, S4)

### 2.5 Quick single label
- **Create new label** → page 1 addresses (sender prefilled) → "Next: Order details" → items, package (custom dimensions or "Browse all packages" for carrier boxes), weight with unit selector (g/kg/oz/lb), options (signature, return label, alcohol, dry ice, hazmat; autosaved) → rate list → **Buy** → review → **Purchase** → download. READ (S3). Screens NOT SEEN.
- INFERRED: more steps than Pirate Ship, and a manual label is modelled as an "order", so even a one-off asks for line items.

### 2.6 Shipments list
- Columns CUSTOMER, TRACK STATUS (status word + latest event), RATE, CARRIER SERVICE (logo, service, tracking number with copy icon), ORDER, SHIP DATE, and a **Download** button per row. Toolbar: search, sort, "All track status", Date, Carrier, **Export**, **Schedule pickup**, **Create manifest**. SEEN [SH-04]

### 2.7 Printing
- Default is PDF download (4x6 or 8.5x11, two per page). **Shippo Print** is a desktop helper app (Windows, macOS, Linux; not mobile/Chromebook) that enables a **Buy & print** button sending labels straight to a chosen printer; per-workstation default printer. READ (S6)
- Printing settings screen: tabs Labels | Packing slips | Pick lists (NEW); Print order, Label format, "Text on label" (two lines, "Use order number"), Print initiation "Click-to-print", Printer with a green "Online" pill, Print color, **Test print**; success toast "Success! Your printers are connected to Shippo." SEEN [SH-08]. Error state is an inline red box: "Shippo Print is connected but there are no printers available on your device. Set up a printer on your device to enable click-to-print." SEEN [SH-09]
- Pick lists (Pro) are built from selected orders in a right panel, grouped by items / orders / both. Scan-to-print exists on Pro. READ (S11, S1)

### 2.8 Returns, tracking, automation
- Returns: tick "Create a Return Label" in the order's Options, or create later from the row menu, or auto-create for every outbound label. Pay-on-use. The return panel is the same accordion with "SENDER (CUSTOMER)" and "RETURN TO" and a "PAY ON USE" heading above rates. SEEN [SH-06] / READ (S7). No customer-facing return portal found. INFERRED
- Tracking: two automatic emails ("Your order is shipping", "Your order has arrived") with a send delay; Pro adds logo/colours, custom text, a branded tracking page with product recommendations and promotions, and a mobile/desktop preview. READ (S8)
- Automations: modal "Create automation rule" – IF (Property, Operator, value, "Add condition +"; all conditions must match) THEN (Action + value), Rule name (16/200 counter), Description. Actions: package template, service level, sender address, tag. Rules run top to bottom and are reordered by drag. SEEN [SH-07] / READ (S9). Empty state: small illustration, one sentence, one button, and "Defaults" rows below ("Default package template – No default set – Set up default"). SEEN [SH-05]
- Default Shipping Option can be a category (**Best** or **Cheapest**) or a fixed service. READ (S12)

### 2.9 Onboarding, connections, settings, mobile
- Sign-up with Google or name/email/password; then store platform, preferred carrier, monthly volume; then default label, package and carrier preferences; then connect a store / CSV / manual. READ (S13). Screens NOT SEEN.
- Stores: search box and a grid of logo tiles under "Popular stores" and "More stores"; connected stores are managed in a side panel. Sync every 15 minutes or hourly depending on platform, plus manual **Sync orders**. SEEN [SH-10] / READ (S14)
- Settings is a single page with a left list grouped **Shipping** (Printing / Labels & packing slips, Carriers, Tags, Packages, Automations, Tracking, Insurance, International defaults, Rates at checkout), **Address book** (Recipients, Sender & return), **Your business** (Stores, Company info, Branding), **Account** (Billing, Plan, Profile, Users – with a PRO badge). SEEN [SH-05, SH-07, SH-08]
- Up to 25 package templates. READ (S5)
- Mobile: not researched (no official source found in the time available).

### 2.10 Visual style
- Light grey page, white cards, dark green primary buttons, small type, high row density, thin outline icons, country flags, carrier logos. Status as small grey pills with a coloured dot. SEEN [SH-01..04]

---

## 3. Easyship

**Who / pricing.** Cross-border sellers and crowdfunding campaigns; "550+ courier services". Free up to 50 shipments/month; Plus $29 (500); Premier $69 (2,500); Scale $99 (5,000); Enterprise custom; per-label fee when using own courier accounts ($0.05–$0.03). READ (E1)

### 3.1 Navigation
- Left sidebar: logo with notification badge, company name and **account balance**, then Analytics, Get a Quote, **Shipments**, Pickups, Connect (each connected store listed, "New integration", Webhooks), Product Listing, Shipping Rules, Couriers, Settings (Customer Emails, Tracking Page, Packing Slip, Insurance, Printing Options, Boxes, Notifications), Account (Company, Addresses…), Help. A newer capture groups it under INTEGRATIONS and AUTOMATION headings and adds a top bar with global search (⌘K), a "Setup Progress" pill and the balance. SEEN [ES-01, ES-02, ES-06]
- Global search finds shipments, pickups, settings pages and help articles; typing an intent such as "automate" jumps to Shipping Rules. READ (E5)

### 3.2 Shipments list
- One "Shipments" area with two big tabs: **To Ship** and **Label Purchased** (merged in 2026 from separate Create/Manage menus). READ (E3) / SEEN [ES-02]
- Label Purchased sub-filters as pills: All Purchased, Rejected, To Print, To Handover, In Transit, Claims, "…". Columns: Order (store icon, number, date), Receiver (flag, name, place), Courier (logo, service, working days), Tracking (signal-bar icon + state), Status (two lines: "Label Printed / To be Dropped Off" + "See Locations" link), Remarks (small icons). Top-right **PRINT ALL DOCUMENTS**. SEEN [ES-01]
- Selection banner: "3/19 shipments selected. Select all 19 shipments" followed by bulk actions (Bulk edit, Merge, Export, …). SEEN [ES-02, ES-08]
- A banner proactively offers "Some of your shipments share the same sender and recipient addresses. Would you like to merge them?" with **MERGE SHIPMENTS**. SEEN [ES-08]
- Table settings: show/hide and drag-reorder columns (many new columns such as Unique SKU, Total Qty, Buyer's Notes), date format options, saved per user. READ (E3)
- To Ship rows show the preselected courier, price with info icon, declared value and a red "Not Insured" flag; overdue dates are red. SEEN [ES-08]

### 3.3 Label creation
- Select orders → **Create** → courier service, dimensions and weight, insurance, pickup → **Confirm**. READ (E2)
- Historically three steps: choose courier, **Handover** (pickup vs drop-off), **Summary**. A "Label Purchase Optimization" settings modal lets you turn Handover and Summary off, auto-select handover by a drag-ordered priority (Drop-off, Pickup, Direct Handover) and reach **one-click "Get Label"**; the top-right button then reads "GET 3 LABELS - $590.20". SEEN [ES-07] / READ (E4)
- An **Add-Ons** modal still interrupts uninsured shipments: "Yes – Add only $13.71 to cover the goods up to $335.00…" vs "No – I am willing to risk the goods being lost or damaged", with the button "INSURE + GET 3 LABELS $603.91". SEEN [ES-08]
- Rates table (Get a Quote): columns Courier (logo, service, "Cheapest" tag), Delivery Time (bar + working days), **Tracking** quality (dots: Excellent/Regular/Basic), **Rating** (stars and vote count), Service Options (Drop-off / Free Pickup / Paid Pickup), Remarks, Import Tax, Total Cost with "You save" badge; sortable. SEEN [ES-04]
- Manual shipment: "+" on To Ship; receiver address is a single autofill line with a green verified checkmark, or manual entry. READ (E6)

### 3.4 Packages, automation
- **Saved Boxes** with an "Auto Selection" toggle: the algorithm picks the smallest saved box that fits the items; courier boxes listed separately. SEEN [ES-06]
- **Shipping Rules**: full-page builder; left side conditions ("Destination country – When the destination is in United States", "Add another condition") and actions (dropdowns); right side a live plain-language summary ("Shipments that meet ALL of these conditions… should trigger the following actions"); a "Recalculate all shipments affected by this shipping rule" checkbox. Conditions include buyer-selected shipping option, category, country/state/ZIP, SKU, item count, tag, value, weight, store. Actions include ship-from address, declare residential, choose/exclude boxes, prefer/only use/exclude courier, cheapest/fastest/best value. SEEN [ES-05] / READ (E7)

### 3.5 Errors
- Failed labels go to a **Rejected** filter. The fix view shows the offending fields outlined in red with a notice, **CANCEL AND RECREATE** and **UPDATE** buttons, and a "report this to our support team" link. SEEN (viewed; source E8). The help article maps each carrier error to a fix with examples. READ (E8)

### 3.6 Printing, returns, tracking, mobile
- Settings > Printing Options with a live preview; A4/Letter or 4x6 thermal; documents downloaded as PDF. No helper app mentioned. READ (E9)
- Branded tracking page and tracking emails; pickups managed in-app. READ (E10, E1). Return-label flow not researched.
- iOS/Android app with bottom tabs **Shipments, Billing, Scan, Support, More**; swipe actions on a shipment, long-press to copy, barcode scan to open a shipment, bulk select. SEEN [ES-10] / READ (E11)

### 3.7 Onboarding, connections
- Sign-up wizard with a progress bar: email → "How can we help you ship better?" (role, name, phone, password, ship-from country; each field has a reason underneath, e.g. "Many couriers require this") → Company Info (company, platforms, monthly volume, features of interest) → address. SEEN [ES-09] / READ (E12)
- A "Setup Progress" percentage pill stays in the top bar after sign-up. SEEN [ES-01]
- Identity/email verification articles exist. READ (E13)
- Store connect: a grid of logo tiles; choosing one opens a small modal ("To connect your Shopify store… use the installation flow from the app store" + START). SEEN (viewed; source E14)

### 3.8 Visual style
- Light grey canvas, white rounded cards with soft shadows, teal/green gradient buttons with UPPERCASE labels, wide letter-spaced font, lots of whitespace per row, many small icon glyphs. SEEN [ES-01..08]

---

## 4. Sendcloud

**Who / pricing.** European e-commerce shippers (EU/UK carriers; prices in EUR). €0 up to 20 parcels/month; Lite €28/month + €0.10/label; Growth €87 + €0.09; Premium €175 + €0.08; Pro €639 + €0.07; Enterprise custom. Plans cap users, integrations and number of shipping rules. READ (C1). INFERRED: not a direct US competitor, but the most developed post-purchase and packing workflow of the four.

### 4.1 Navigation
- Top bar organised by job stage: **Checkout, Shipping, Tracking, Returns, Analytics**. SEEN (stylized app-store art; source C2). Inside Shipping > Orders, a row of tabs: **Incoming orders, Created labels, Shipped, Cancelled, Action required, Reports**. SEEN [SC-02]
- Other Shipping sub-pages named in docs: Shipping rules, Shipping defaults, Pack & Go. READ (C4, C5, C6)

### 4.2 Orders list
- Stylized listing art shows: **Create label** primary button above the table, filter chips ("All integrations", "Last 14 days", "+ add filter"), columns Processing status ("Ready to process"), Order nr., Name, Country (flag), Shipping method (carrier logo + name), round checkboxes. SEEN [SC-01] (stylized – real density NOT SEEN)
- The status model follows the parcel: Incoming orders → Created labels (until first carrier scan) → Shipped; plus Cancelled and **Action required**. READ (C7) / SEEN [SC-02]
- A pen icon opens the "Edit order" view; an eye icon opens the parcel detail. READ (C7, C8)

### 4.3 Label creation
- From the list: select rows → Create label; with the print client installed the labels print immediately. READ (C9)
- Edit order view header: order number, "Price breakdown" link with "Indicative prices, surcharges may apply", the **Outbound price** live, Delete, **Save**, close; errors as a red banner directly under the header with an expander and an **"I don't understand this"** help button. SEEN (viewed; source C8)
- Manual shipment (**+ New shipment**, next to **Upload file**): one page of collapsible cards – Your shipment (sender, order number), Customer information (with saved-contact search), parcels and items, shipping option, Shipment details (Optional), **Shipment Protection (Optional)** – then review and create. Defaults prefill weight and shipping method. SEEN [SC-02, SC-03, SC-04] / READ (C3)
- Protection card forces an explicit choice between "Add shipment protection" and "No thanks, I'll risk it", and shows the arithmetic: Sendcloud protection + Carrier protection = Total protection, and the premium. SEEN [SC-04]
- Carrier education at activation: a modal "Shipping with DPD – What to know before you ship" with three requirement cards and a table of the most common surcharges with prices. SEEN [SC-10]

### 4.4 Parcel detail
- Full page with an action bar (back, **Print label**, Actions, Cancel label, Customer service) and a line stating who announced it and the **cancellation deadline**; three cards: **Shipping details** (sender, method, contract, weight, dimensions, protection, "Indicative total prices", "View price breakdown"), **Customer details**, **Status** (vertical timeline with green dots, main status in bold plus the carrier's wording). Below: **Notification history** table (status × Email / SMS / WhatsApp with ticks), Items, and which shipping rules were applied. SEEN [SC-05] and viewed C7 images

### 4.5 Batch and packing
- CSV/bulk import and multi-select label creation. READ (C3, C9)
- **Pack & Go**: a packing-station mode. Chronological queue (orders shown one by one, oldest or newest first), "Load from picking list" (scan the picking-list barcode to open the order, then scan each item to verify), and single-scan mode; label and packing slip print automatically when the order is verified; orders can be skipped. READ (C6). Stylized art shows an order with item photos, SKU, quantity and a per-item packed tick. SEEN (stylized; C2)

### 4.6 Printing
- **Print Client App** (desktop helper) prints labels and documents automatically on "create labels", no PDF step; printer and format chosen per document type. Picking-list settings: printer ("Save as PDF"), layout options, sort by Name/SKU/EAN/location, show SKU/EAN/images/location, "Highlight item quantities above 1", show customer notes, **Preview your picking list**. SEEN [SC-08] / READ (C9)

### 4.7 Automation
- **Shipping rules**: full-page builder with Name, **Conditions (if)** with an and/or toggle, **Actions (then)**, and a right-hand **Summary** panel rendering IF / and / THEN chips. Rules apply only to imported orders, not manual ones; number of rules is limited by plan. SEEN [SC-06] / READ (C5, C1)
- **Shipping defaults**: default weight, method, delivery note source (order number / customer notes / item SKUs) with automatic trimming. READ (C4)
- Protection defaults: insure a % of value, a fixed amount, or manually; plus a table of protection rules. SEEN [SC-07]

### 4.8 Returns, tracking
- Branded **return portal** per brand (Growth plan and up); customer picks items, a reason, and a return method (Drop off point / Pick Up / In store). SEEN (stylized; C2) / READ (C10)
- **Return requests** tab with count badge; table columns Status (Pending/Rejected pills), Order number, Delivered on, Requested on, Name, Country, Refund method, Images; per-row approve (✓), reject (✗), view; approve with or without a label; return rules. SEEN [SC-09] / READ (C11)
- Tracking: branded emails, SMS and WhatsApp on up to 15 triggers, branded tracking page with promotions, tracking widget, analytics. READ (C1, C12)

### 4.9 Onboarding, connections
- Getting-started guide is five steps: choose carriers, connect shop, … (first two read). Connect via Settings > Integrations > search > Connect; the last 30 days of orders are imported; webhook integrations import in seconds, others every ~5 minutes while the account is active. READ (C13, C14, C15)
- 14-day trial of paid plans, no card. READ (C1). Sign-up screens NOT SEEN.
- Mobile: not researched.

### 4.10 Visual style
- White cards on pale grey, navy text and navy primary buttons, a single light blue accent, medium density, clear section headings with "(Optional)" suffixes, pill status tags. SEEN [SC-02..09]

---

## 5. Patterns common to all four

1. **Orders/To-ship list is the home screen**; purchased labels live in a second list or tab (Shippo Orders|Shipments, Easyship To Ship|Label Purchased, Sendcloud Incoming|Created|Shipped, Pirate Ship Import grid vs Ship page). SEEN
2. **Checkbox multi-select with a counted primary button** ("Buy 3", "Get 28 Rates", "GET 3 LABELS - $590.20"). SEEN [SH-03, PS-07, ES-07]
3. **Saved package presets** with a default (Saved Packages, Package Templates, Saved Boxes; Sendcloud uses default weight). SEEN/READ
4. **Rate tags** Cheapest / Fastest / Best (Best Value). SEEN [PS-05, SH-02, ES-04]
5. **If/then rule builders** in three of four (not Pirate Ship). SEEN [SH-07, ES-05, SC-06]
6. **Store connection as a logo grid**, then hand-off to the platform's own install flow. SEEN [SH-10] and viewed PS/ES images
7. **Insurance offered at the moment of purchase** as an explicit yes/no. SEEN [ES-08, SC-04] and Pirate Ship checkbox
8. **Pay-on-use return labels** as an option on the outbound label (Pirate Ship, Shippo). READ
9. **A manual "new shipment" path beside CSV upload** on the same screen as the order list. SEEN [SH-01, SC-02, PS-01]
10. **PDF label by default; direct printing needs a helper app** (Shippo Print, Sendcloud Print Client). READ

## 6. What each does better than the others

| Product | Best-in-class detail | Evidence |
|---|---|---|
| Pirate Ship | One recommended rate with the price explained (retail, % saved, included cover, dated ETA) and the alternative carrier priced as a delta | SEEN [PS-04, PS-05] |
| Pirate Ship | Batch total broken into named line items including averaged surcharges | SEEN [PS-08] |
| Pirate Ship | Payment sentence and before/after balance on the buy screen | SEEN [PS-06] |
| Pirate Ship | Paste Address; Suggested Package learned from the last identical order | SEEN [PS-02], viewed P8 |
| Pirate Ship | Share link for a label (no account needed to print) | SEEN [PS-09] |
| Shippo | Order side panel that keeps the list visible; row button that names the next step | SEEN [SH-01, SH-02] |
| Shippo | Missing data shown in the row itself ("Package required", green +) | SEEN [SH-01] |
| Shippo | Selection action bar that turns bulk editing into ordered steps | SEEN [SH-03] |
| Shippo | Offer to apply a package to similar orders and save it as a rule | READ (S5, S9) |
| Shippo | Printer status and error shown inline in settings; Test print | SEEN [SH-08, SH-09] |
| Easyship | Rate table with tracking-quality and courier rating columns and handover type | SEEN [ES-04] |
| Easyship | Configurable purchase flow down to one click | SEEN [ES-07] |
| Easyship | Global search across shipments, settings and help; persistent setup-progress pill; proactive merge banner | READ (E5), SEEN [ES-01, ES-08] |
| Easyship | Auto box selection; rule builder with live sentence summary and "recalculate affected shipments" | SEEN [ES-05, ES-06] |
| Easyship | Mobile app with scan and swipe actions | SEEN [ES-10] |
| Sendcloud | Parcel detail: timeline, cancellation deadline, price breakdown, notification history per channel, applied rules | SEEN [SC-05] |
| Sendcloud | "Action required" tab and error banner with "I don't understand this" | SEEN [SC-02], viewed C8 |
| Sendcloud | Pack & Go scan-to-verify packing with auto-print | READ (C6) |
| Sendcloud | Return portal, return requests approve/reject, WhatsApp/SMS notifications | SEEN [SC-09], READ |
| Sendcloud | Surcharge education per carrier before the first shipment | SEEN [SC-10] |

## 7. What looks weak or confusing

**Pirate Ship**
- No order detail, no status tabs, no merge/split, no automation rules; one package type per batch. READ (P3, P15, P20); INFERRED for rules
- Label size is a global setting that cannot be changed after purchase; with 2x7 selected, UPS rates silently disappear. READ (P18)
- Recipient email cannot be added after purchase; tracking email has no status updates. READ (P23)
- Return labels require contacting support and are USPS only. READ (P7)
- Two different places list purchased labels (Ship page list and a "Shipments grid" behind a magnifier icon). SEEN (viewed P19). INFERRED: discoverability problem.
- Heavy horizontal scrolling in the import grid; multi-line address cells make rows tall. SEEN [PS-07]

**Shippo**
- A one-off label is an "order" with items, and the purchase takes Next → Buy → review → Purchase → choose document. READ (S3). INFERRED: slow for a casual label.
- Free tier capped at 30 labels and 1 user; branded tracking, pick lists and custom email text are paid. READ (S1, S8)
- Very dense rows with small grey text and icon-only cues (green "+", hippo icon) that need learning. SEEN [SH-01]
- Rule order silently decides outcomes ("the second rule never runs"). READ (S9)
- Help docs describe a left navigation while screenshots show top tabs; two help articles for different tasks have identical text. READ/SEEN. INFERRED: documentation drift.
- Direct printing requires installing software on every workstation. READ (S6)

**Easyship**
- The default flow had enough mandatory screens (Handover, Summary) that the vendor built a settings panel to skip them. READ (E4)
- Insurance upsell modal interrupts bulk purchase with loaded wording ("I am willing to risk the goods being lost or damaged"). SEEN [ES-08]
- Sidebar is long and mixes stores, rules, products and settings; navigation was reorganised more than once (screenshots show three variants). SEEN [ES-01, ES-02, ES-06]
- Rows spend three lines on little information; status wording is stacked ("Label Printed / To be Dropped Off / See Locations"). SEEN [ES-01]
- Sign-up asks role, phone, platforms, volume and feature interests before any value. SEEN [ES-09]
- Prepaid balance model and identity verification add steps. SEEN [ES-02] / READ (E13)

**Sendcloud**
- Europe-first: carriers, currency and compliance content are EU/UK. READ (C1)
- Per-label fee on top of subscription, and plan limits on rules (5/10), integrations and users. READ (C1)
- Shipping rules do not apply to manually created shipments. READ (C5)
- Many label errors are raw carrier strings ("Failed to parse carrier response with the: Routing not possible"). READ (C8)
- Return portal needs direct debit enabled and a paid plan. READ (C10)
- Insurance choice is mandatory to continue in the manual flow. SEEN [SC-04]

## 8. Ten highest-value ideas for a new product

1. **Show one recommended rate, explain it, and price the alternative as a delta.** Retail strike-through, % saved, included cover, dated delivery promise, and "Switch to UPS for $0.50 more"; full list one click away with Cheapest/Fastest/Best tags and sort. Evidence: [PS-04, PS-05]; Shippo's grouped panel [SH-02]; Shippo default option "Best/Cheapest" (S12).
2. **Order side panel over the list, with the row's button naming the next step.** Keep context, show missing data in the row ("Package required"), and let the button progress View → Buy → Shipment. Evidence: [SH-01, SH-02].
3. **One package form for one order or many, prefilled from memory.** Saved packages with a default, a suggestion learned from the last identical order, auto-box choice, and after any manual choice an offer to "apply to N similar orders and save as a rule". Evidence: P6, P8, [PS-08], [ES-06], S5/S9.
4. **Counted, priced primary button and an itemised batch total.** "Buy 28 labels – $412.60", with surcharges as named lines, balance before/after and a one-sentence statement of what will be charged. Evidence: [PS-06, PS-07, PS-08], [ES-07].
5. **Zero-setup first label.** Built-in carrier rates, no plan choice, no store required; ask only email, password and ship-from address; make the single-label form one page with Paste Address and "(optional)" markers; show a setup-progress pill afterwards instead of a long wizard. Evidence: P13, [PS-02], [ES-01]; counter-example [ES-09].
6. **Make errors a queue with fixes, not a toast.** An "Action required" tab with a count; the bad field highlighted in place; plain-language cause and example fix; "I don't understand this" help; fix-and-retry in one click, including in bulk. Evidence: [SC-02], C8 image, E8, P21.
7. **Let users tune the purchase flow, defaulting to short.** Optional review step, remembered handover/pickup choice, non-blocking insurance (a default rule, not a modal). Evidence: [ES-07]; anti-patterns [ES-08], [SC-04]; Sendcloud protection defaults [SC-07].
8. **Rule builder with a live sentence summary, visible effects and no artificial limits.** If/then with and/or, a right-hand summary, "recalculate affected orders", and on each order a line saying which rules fired; warn when a rule can never run. Evidence: [SC-06], [ES-05], [SH-07], C7 "rules applied", S9 ordering pitfall.
9. **Printing that just works, with visible printer state.** Format picker with preview at print time (not a global setting that forces a refund), free reprint and test print, share link/QR for someone else to print, optional helper app for direct print showing an Online pill and inline error, and scan-to-verify packing that prints on completion. Evidence: [PS-09], P17/P18, [SH-08, SH-09], C6, C9.
10. **A real shipment detail page and post-purchase loop.** Timeline in plain words plus the carrier's wording, cancellation/refund deadline, cost breakdown, notification history per channel, Duplicate / Refund / Return actions, pay-on-use returns and an approve/reject return queue, branded tracking page; add global search (⌘K) across orders, settings and help. Evidence: [SC-05], [SC-09], [PS-10], S7, S8, E5.

---

## 9. Saved screenshots

All under `/home/user/shipping/docs/arastirma/rakip-ekranlari/`. Images were converted to JPG and downscaled to at most 1600 px wide.

**pirate-ship/**
| ID | File | Source |
|---|---|---|
| PS-01 | 01-ship-page-three-entry-points.jpg | P4 |
| PS-02 | 02-single-label-ship-to-paste-address.jpg | P2 |
| PS-03 | 03-package-type-dimensions-weight.jpg | P2 |
| PS-04 | 04-rate-collapsed-best-with-switch-carrier.jpg | P2 |
| PS-05 | 05-rate-list-expanded-best-cheapest-retail-strikethrough.jpg | P5 |
| PS-06 | 06-finish-purchase-balance-buy-label.jpg | P2 |
| PS-07 | 07-import-grid-select-all-get-28-rates.jpg | P3 |
| PS-08 | 08-batch-rates-domestic-and-international-totals.jpg | P3 |
| PS-09 | 09-print-dialog-format-download-share-link.jpg | P26 |
| PS-10 | 10-shipment-detail-cost-breakdown-refund.jpg | P1 |

**shippo/**
| ID | File | Source |
|---|---|---|
| SH-01 | 01-orders-list.jpg | S15 |
| SH-02 | 02-order-details-side-panel-rates.jpg | S15 |
| SH-03 | 03-bulk-selection-action-bar.jpg | S15 |
| SH-04 | 04-shipments-list.jpg | S15 |
| SH-05 | 05-settings-nav-automations-empty-state.jpg | S15 |
| SH-06 | 06-return-label-side-panel-accordion.jpg | S7 |
| SH-07 | 07-automation-rule-modal-if-then.jpg | S9 |
| SH-08 | 08-printing-settings-shippo-print-connected.jpg | S6 |
| SH-09 | 09-printing-settings-error-no-printers.jpg | S6 |
| SH-10 | 10-stores-connect-grid.jpg | S14 |

**easyship/**
| ID | File | Source |
|---|---|---|
| ES-01 | 01-shipments-label-purchased-global-search.jpg | E5 |
| ES-02 | 02-shipments-to-ship-tabs-selection-bar.jpg | E2 |
| ES-03 | 03-marketing-create-shipments-rows-courier-rating.jpg (stylized) | E15 |
| ES-04 | 04-get-a-quote-rate-table.jpg | E16 |
| ES-05 | 05-shipping-rule-builder-conditions-actions.jpg | E7 |
| ES-06 | 06-saved-boxes-auto-box-selection.jpg | E17 |
| ES-07 | 07-label-purchase-optimization-settings.jpg | E4 |
| ES-08 | 08-insurance-addon-modal-on-bulk-buy.jpg | E4 |
| ES-09 | 09-signup-step-about-you.jpg | E12 |
| ES-10 | 10-mobile-app-transactions-bottom-tabs.jpg | E11 |

**sendcloud/**
| ID | File | Source |
|---|---|---|
| SC-01 | 01-marketing-incoming-orders-list.jpg (stylized) | C2 |
| SC-02 | 02-orders-tabs-new-shipment-upload-file.jpg | C3 |
| SC-03 | 03-create-new-shipment-accordion.jpg | C3 |
| SC-04 | 04-shipment-protection-forced-choice.jpg | C3 |
| SC-05 | 05-parcel-detail-view-three-cards.jpg | C7 |
| SC-06 | 06-shipping-rule-builder-with-summary.jpg | C5 |
| SC-07 | 07-shipment-protection-defaults.jpg | C5 |
| SC-08 | 08-picking-list-print-settings.jpg | C9 |
| SC-09 | 09-return-requests-table-approve-reject.jpg | C11 |
| SC-10 | 10-carrier-requirements-surcharges-modal.jpg | C13 |

## 10. Sources

**Pirate Ship** (base `https://support.pirateship.com/en/articles/`)
- P1 4677884-getting-started-with-pirate-ship
- P2 10617807-how-to-create-a-single-label
- P3 10624292-how-to-import-from-integrations
- P4 2360098-how-do-i-create-a-label
- P5 6654371-what-does-the-best-label-mean
- P6 2208546-can-i-save-my-package-for-repeated-use
- P7 1068457-can-i-create-return-labels-with-pirate-ship
- P8 2937807-what-is-a-suggested-package
- P9 2357368-how-does-the-paste-address-feature-work
- P10 3691750-what-does-input-needed-mean
- P11 3509764-how-does-the-ignore-order-button-work
- P12 1480303-can-i-customize-the-data-shown-on-the-import-page
- P13 1067817-how-do-i-sign-up-for-pirate-ship-and-start-shipping
- P14 1067822-how-much-does-pirate-ship-cost ; 1860717-how-does-pirate-ship-make-money ; https://www.pirateship.com/
- P15 1068423-can-i-buy-batches-of-multiple-labels-at-one-time
- P16 1068428-how-do-i-upload-address-spreadsheets-into-pirate-ship
- P17 2350724-how-do-i-print-a-label
- P18 4140701-how-can-i-change-the-size-of-my-label
- P19 1822973-can-i-print-multiple-labels-at-once
- P20 2340176-can-i-merge-or-split-an-order
- P21 1068471-how-do-i-correct-address-errors-on-my-spreadsheet-upload
- P22 1760118-how-do-i-print-packing-lists-or-gift-messages-with-pirate-ship
- P23 1068458-does-pirate-ship-email-the-tracking-number-to-my-recipient
- P24 2360929-tracking-emails-can-i-customize-my-tracking-emails
- P25 2765950-does-pirate-ship-have-a-mobile-app
- P26 4224710-how-can-i-send-a-label-to-someone-else
- Also read: 2889887 (choose a service), 1804193 (Rubber Stamps), 1068472 (Shopify integration)

**Shippo** (base `https://support.goshippo.com/hc/en-us/articles/`)
- S1 https://goshippo.com/pricing
- S2 360020308732-Orders-Page-Overview
- S3 4403206353051-How-to-Create-and-Purchase-a-One-Off-Label-in-Shippo ; 360033153591-How-to-Create-and-Purchase-a-Label-for-an-Existing-Order-in-Shippo
- S4 360046583651-How-to-Create-Multiple-Labels-at-Once-in-Shippo
- S5 115001019523-Creating-Package-Templates-For-Faster-Shipping
- S6 51200824834971-How-to-set-up-and-use-Shippo-Print
- S7 360035826412-How-to-Create-Return-Labels-in-Shippo
- S8 360003398532-Set-Up-Tracking-Notification-Emails-in-Shippo
- S9 360042880691-Automation-Rules-Overview
- S10 27673184350107-How-to-Use-Tags-in-Shippo
- S11 47969213605275-How-to-Create-Pick-Lists-in-Shippo
- S12 47924476399259-How-to-Set-a-Default-Shipping-Option
- S13 4403014150299-Creating-your-Shippo-Account
- S14 4403047372699-How-to-Connect-Your-E-Commerce-Store-to-Shippo
- S15 https://apps.shopify.com/shippo (listing screenshots)

**Easyship** (base `https://support.easyship.com/hc/en-us/articles/`)
- E1 https://www.easyship.com/plans
- E2 19257088097042-How-to-Create-Shipments-on-Easyship
- E3 32873419139858-Unified-Shipments-Tab-Table-Enhancements
- E4 33254187604882-Skip-Handover-Summary-One-Click-Label-Generation
- E5 39771541883794-How-to-Find-Shipments-Pickups-Settings-and-Help-Articles-with-Global-Search
- E6 38343218650514-How-Does-Address-Autofill-and-Verification-Work-When-Creating-a-Shipment
- E7 19236239297938-How-to-Automate-Tasks-with-Shipping-Rules
- E8 19255746642322-Manage-Rejected-Shipments
- E9 19255210896530-Label-Printing-Options
- E10 19262283280146-How-Does-Easyship-Work
- E11 19262762726162-How-to-Use-Easyship-s-Mobile-App
- E12 19262155956626-How-to-Create-an-Easyship-Account
- E13 21589036468242-Identity-Verification-on-Easyship ; 36521017169298-Email-Verification (titles only)
- E14 19224078074258-Connect-Your-Shopify-Store
- E15 https://apps.shopify.com/easyship (listing screenshots)
- E16 19262324074130-Get-a-Shipping-Quote-from-Easyship
- E17 19245571083282-Saving-Shipping-Boxes

**Sendcloud** (base `https://support.sendcloud.com/hc/en-us/articles/`)
- C1 https://www.sendcloud.com/pricing/
- C2 https://apps.shopify.com/sendcloud (listing screenshots, stylized)
- C3 360041316951-How-to-manually-create-a-shipment
- C4 12213808740116-How-to-set-up-your-default-shipping-settings
- C5 10274470454292-How-to-create-shipping-rules
- C6 26015547617297-Understanding-Pack-Go
- C7 360041954971-Shipment-status-and-parcel-detail-view
- C8 36286743408529-Label-creation-troubleshooting-How-to-resolve-the-most-common-errors
- C9 360025142471-Print-labels-in-one-click
- C10 360025142691-How-do-I-set-up-my-return-portal
- C11 19661156590865-How-to-manage-your-return-requests
- C12 360024841232-Send-branded-Tracking-emails-to-your-customers
- C13 360025133311 (Choose your carriers)
- C14 360025141331 (Connect your online shop with Sendcloud)
- C15 48586022354577-How-orders-are-imported-into-Sendcloud

## 11. What could not be accessed or was not verified

- **No logged-in product was used.** Everything comes from help-center screenshots, pricing pages and Shopify App Store listings; live behaviour (speed, hover states, keyboard use, empty states of most screens, responsive layouts) is unverified.
- **Pirate Ship**: `https://www.pirateship.com/pricing` returns 404 (pricing read from the home page and help articles). The Settings menu, Reports page and Rates (quick quote) page were not seen. Several flows are documented only as GIF/video, which were not reviewed frame by frame.
- **Shippo**: the Zendesk help center answered 403 (bot check) when several pages were requested in parallel; pages were then loaded one at a time and no challenge was bypassed. The one-off label screens, onboarding screens, Shipments detail, Scan-to-print and "Managing your Shipments" articles were not seen/read. Help text mentions a "left navigation panel" while all screenshots show top tabs – current layout unconfirmed. Mobile not researched.
- **Easyship**: `https://www.easyship.com/pricing` is 404 (`/plans` used). The courier-selection step of shipment creation, return labels, tracking page and store-side checkout were not seen as real captures. ES-03 is stylized marketing art.
- **Sendcloud**: no real capture of the Incoming orders table was found (SC-01 is stylized); `https://www.sendcloud.com/features/` is 404. Pack & Go, return portal and tracking page were read, with only stylized images. Getting-started steps 3–5, sign-up and mobile were not reviewed.
- A direct request to the Zendesk help-center JSON API was blocked by this environment's permission policy and was not retried.
