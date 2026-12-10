# ShipStation product picture (researched 2026-12-10)

## 0. Method and reliability caveats (read first)

- **Primary pages could not be fetched directly.** `www.shipstation.com`, `help.shipstation.com`, `docs.shipstation.com` (and web.archive.org) are outside this session's network allowlist. Everything below comes from web-search result extracts of those pages plus third-party pages. To verify directly, those hosts must be allowed in the session's network settings.
- Consequences: (a) no complete verbatim copy of the pricing table or the integration directory; (b) several search extracts were of crawled copies 6-24 months old; (c) dollar figures for volume tiers come from third-party sites that claim to have read the pricing page.
- Labels used: **[P]** = extract of a ShipStation primary page (help center / shipstation.com / docs); **[3P]** = third-party source only; **[unconfirmed]** = could not confirm from a primary or recent source; **[GK]** = my general knowledge, not verified in this session.

---

## 1. Feature inventory

### 1.1 Order import and management
- Orders import automatically from connected stores; manual "import/refresh" is also recommended; unlimited stores can be connected. [P] https://help.shipstation.com/hc/en-us/articles/360026156871-Connect-a-Store
- **Statuses:** Awaiting Payment (no labels allowed; auto-moves when store reports paid, or mark paid manually), On Hold (manual or via automation rule), Awaiting Shipment (default view), Shipped (auto on label creation). [P] https://help.shipstation.com/hc/en-us/articles/360025869712-Understanding-Order-Statuses . Cancelled status also exists [GK].
- **Search/filters:** advanced search by status, store, order number, recipient, SKU, order date; default 3-month window, unlimited lookback. [P] https://help.shipstation.com/hc/en-us/articles/360025869052-View-Search-and-Sort-Orders
- **Tags:** order tags (usable as automation criteria/actions) and customer tags. [P] https://help.shipstation.com/hc/en-us/articles/360045435532
- **Hold Until** (date-based hold) exists as an automation action. [P] https://help.shipstation.com/hc/en-us/articles/360047475631-Advanced-Automation-Rules
- **Combine / split orders:** "combined and auto-split orders" are listed as a Standard-plan-and-up feature on the pricing page. [P via extract] https://www.shipstation.com/pricing/ . Mechanics of manual split/combine: [unconfirmed in this session; GK says manual split and combine of same-recipient orders exist].
- Assign orders to users; internal notes; custom fields 1-3; alerts. [P] (automation article above)
- Saved filter views: [unconfirmed].

### 1.2 Label creation
- **Single label** from order details with real-time multi-carrier rates. [P] https://www.shipstation.com/fulfillment/shipping/create-shipping-label/
- **Batch:** process orders within a batch or multiple batches; runs in background. Limit cited as up to 500 labels at once in one ShipStation blog and 200 per click in another (inconsistent). [P] https://help.shipstation.com/hc/en-us/articles/4405148104603-Print-Labels-with-a-Batch
- **Barcode scan workflows:** Scan to Print, Scan to Verify, Scan to Verify & Print (packing-slip barcode). [P] https://help.shipstation.com/hc/en-us/articles/360031021831-Verify-Print-Shipments-with-Barcode-Scan . "Barcode scan - verify & print" is gated to Standard and above per pricing-page extract.
- **Rate shopping:** real-time rate comparison across carriers, highlighting cheapest/fastest/best value; rate calculator. [P] https://www.shipstation.com/fulfillment/shipping/print-labels/ . The "Rate Browser" name was not confirmed. Automatic "best rate" service selection: [unconfirmed here].
- **Shipping presets** and preset hotkeys. [P] (blog extracts) https://www.shipstation.com/blog/how-to-automate-shipping-and-label-printing/
- **Custom package types** (API docs; UI presumed). [P] https://docs.shipstation.com/getting-started
- **International:** auto-generated customs forms when item/recipient data is complete; customs details stored on product records; batch errors flag missing declarations. [P] (label pages above)
- Third-party billing (bill recipient/3rd party), insurance, return labels, carrier pickups (USPS, UPS, FedEx, DHL Express). [P] https://www.shipstation.com/blog/schedule-a-carrier-pickup/
- Checkout rates (live rates at store checkout) for some platforms. [P] https://help.shipstation.com/hc/en-us/articles/4410971840923-Configure-Checkout-Rates-in-ShipStation
- End of Day / manifest forms. [P] https://help.shipstation.com/hc/en-us/articles/360025853692-ShipStation-Mobile-Features
- Auto-routing and Cubiscan (dimensioner) support: Premium only. [P via extract] https://www.shipstation.com/pricing/

### 1.3 Automation rules
Source: https://help.shipstation.com/hc/en-us/articles/360047475591-Introduction-to-Automation-Rules and https://help.shipstation.com/hc/en-us/articles/360047475631-Advanced-Automation-Rules [P]. No single exhaustive list was retrievable; these are the ones named in the articles.
- Model: IF criteria THEN actions. Multiple criteria are ANDed; multi-value criteria are ORed.
- **Trigger timing limitation:** rules run only when an order first imports or first moves into Awaiting Shipment / On Hold. Edits to existing orders do not re-trigger.
- **Criteria named:** Ship To State, Country, Order Weight, Order Tags, Total Quantity, Order Total, Marketplace/Store, Carrier/requested service, Residential vs Commercial, Item Name, Item SKU, Warehouse Location.
- **Notable weakness:** Item Name / Item SKU / Warehouse Location criteria apply only to single-line-item orders.
- **Actions named:** set carrier/service/package, add tag, set Ship From Location, assign user, add internal note, create alert, send email (template required), Hold Until, set tax identifier, adjust order weight, set fulfillment provider, charge shipping to 3rd party, set custom field, Don't Import the Order (permanent).
- Plan gating: Starter = "Basic" automations; Standard/Premium = unlimited. [P] https://help.shipstation.com/hc/en-us/articles/38800795536027-Learn-About-ShipStation-Subscription-Plans . What "Basic" means exactly: [unconfirmed].
- Related: product-level defaults (weight/dimensions/presets) and service mapping. [P] https://help.shipstation.com/hc/en-us/articles/360045435492

### 1.4 Inventory
- **Internal inventory:** stock by inventory warehouse linked to Ship From Locations, deduct on ship, committed/available stock, locations (aisle/row/bin), non-pickable locations, locations on packing slips. [P] https://help.shipstation.com/hc/en-us/articles/360026158531-Set-Up-Manage-ShipStation-Internal-Inventory
- **Inventory Sync** (push stock counts to channels; supported platforms vary, Faire and Etsy named). [P] https://help.shipstation.com/hc/en-us/articles/25902328295323-Inventory-Sync . Gating is contradictory in ShipStation's own pages: the plans article lists it as a standard feature, the add-ons article says paid add-on except High Volume. [P] https://help.shipstation.com/hc/en-us/articles/25805178393243-Manage-Account-Add-Ons . A $30/month figure is [3P, stale].
- **Premium only:** advanced inventory (scan to receive, purchase orders, forecasting). [P via extract] https://www.shipstation.com/pricing/
- Low-stock, out-of-stock, audit and status reports. [P] https://help.shipstation.com/hc/en-us/articles/4403822819483-Analytics-Reports-Inventory

### 1.5 Branding: tracking page, returns, emails
- Branded tracking page (templates, color palette, desktop/mobile); advanced layouts and promo images on Standard/Premium. [P] https://www.shipstation.com/fulfillment/shipping/custom-branding/ , https://help.shipstation.com/hc/en-us/articles/360025870252-What-is-Branding
- Branded shipment/delivery confirmation emails via templates with logo and social links. [P] same.
- **Returns:** legacy "Standard Returns" portal requires Standard or Premium; accounts created on/after 2026-04-30 get a newer Branded Returns Portal (contents not retrieved). Full branded returns **and exchanges** portal appears to be Premium. [P] https://help.shipstation.com/hc/en-us/articles/360026158371-Branded-Returns-Portal , https://www.shipstation.com/fulfillment/returns/ . Exact tier: [unconfirmed, sources conflict].

### 1.6 Packing slips and pick lists
- Custom packing slip templates (logo, company details, barcode for scan workflows, warehouse location). [P] https://help.shipstation.com/hc/en-us/articles/360057378051-Create-Custom-Packing-Slips
- Pick lists and packing slips on all tiers; dashboard and picker reports on Standard+; Pick to Tote on Premium. [P via extract] https://www.shipstation.com/pricing/
- Mobile picking in the app. [P] https://help.shipstation.com/hc/en-us/articles/49132708040347-Introduction-to-Mobile-Picking

### 1.7 Reporting
Source: https://help.shipstation.com/hc/en-us/articles/360026158191-Introduction-to-Analytics-Reports [P]
- Analytics Pages (dashboards) plus 20+ canned reports; export PDF/CSV/Excel/text.
- Orders: Order Details, Buyer Comments, Country Comparison. Products: Item Demand Summary, Returned Products, Product Sales. Shipments: Shipment Count by User, Shipping Manifest, Shipped Items, Shipping Cost, Batch Detail. Accounting: Account Balance History. Inventory: Low Stock, Out of Stock Shipments, Audit, Status. Raw exports: Customers, Shipped Items, Orders, Shipped Orders, Product Aliases.
- Dashboards such as Carrier Performance, Profit Optimization, Order Processing start on Standard; custom analytics and ODBC access on Premium. [P] https://help.shipstation.com/hc/en-us/articles/360026158131-Get-Started-with-ShipStation-Analytics
- Shipping Cost Dashboard and Return Shipment analytics exist. [P] https://help.shipstation.com/hc/en-us/articles/51298600515099-Shipping-Cost-Dashboard

### 1.8 Users, roles, permissions
Source: https://help.shipstation.com/hc/en-us/articles/360025870172-Set-User-Permissions-and-Restrictions [P]
- No named roles other than Administrator; per-user **permissions** (purchase postage, manage carriers/stores, export reports, basic/advanced insights, etc.) and **restrictions** (only assigned orders, only own shipments, block QuickShip, workstation approval).
- Adaptive MFA. [P] https://help.shipstation.com/hc/en-us/articles/30776076492699-Adaptive-Multi-Factor-Authentication
- Included users: Starter 3, Standard 10, Premium 15. Price of extra seats is not published [unconfirmed].

### 1.9 Mobile app
Source: https://help.shipstation.com/hc/en-us/articles/360025853692-ShipStation-Mobile-Features [P, extract ~16 months old]
- iOS and Android: order and shipment management, label creation, returns, fulfillment, End of Day forms, inventory, barcode scanning, mobile picking, insights. iOS cannot add postage funds. English/French; US, UK, CA, AU, NZ, FR.

### 1.10 API and webhooks
- **API access requires Standard or Premium**; Free and Starter have none. [P] https://docs.shipstation.com/plans/shipstation-free-starter
- API V2 (ShipEngine-derived; API key header) is current; V1 (Basic auth, ssapi.shipstation.com, 40 req/min) is described as deprecated/legacy by third parties. V2 limit 200 req/min by default. [3P] https://sellenvo.com/glossary/shipstation-api/ , https://hookdeck.com/webhooks/platforms/guide-to-shipstation-webhooks-features-and-best-practices
- Webhooks: V1 order/shipment events (payload is a resource_url to fetch); V2 batch, tracking, shipment, label, fulfillment events. [3P] same.
- API was restricted to higher legacy plans (Gold/Scale) effective May 2025, before the July 2025 restructure. [3P] https://1teamsoftware.com/documentation/shipstation-shipping/using/shipstation-api-access-limited-to-gold-amp-scale-plans-effective-may-2025/
- Custom Store integration (merchant-hosted XML endpoint) and ODBC (Premium). Custom Store current status: [GK/unconfirmed].

### 1.11 Warehouse, multi-location, fulfillment
- Multiple Ship From Locations and inventory warehouses; automation can set Ship From Location. [P]
- "Basic warehouse management" on Standard; "advanced warehouse management" (pick to tote, Cubiscan, auto-routing) on Premium. [P via extract] https://www.shipstation.com/pricing/
- **Fulfillment providers:** Send to Fulfillment workflow; FBA (Amazon.com/.ca/.co.uk) as a fulfillment provider for non-Amazon orders, i.e. MCF, with tracking returned to the origin channel; 3PL provider integrations. [P] https://help.shipstation.com/hc/en-us/articles/360026141951-Fulfillment-by-Amazon-FBA , https://help.shipstation.com/hc/en-us/articles/360051515892-3PL-Fulfillment-Provider-Integrations
- A 3PL add-on priced "$50/mo + $0.03/shipment after 1,000" is [3P, unconfirmed].

---

## 2. Pricing

### 2.1 Current plans (US/CA), monthly billing
Sources: https://www.shipstation.com/pricing/ [P via extract], https://help.shipstation.com/hc/en-us/articles/38800795536027-Learn-About-ShipStation-Subscription-Plans [P via extract]

| Plan | Entry price (50 shipments/mo) | Users | Automations | Key gates |
|---|---|---|---|---|
| Starter | $14.99 | 3 | Basic | No API. Own-carrier connection: sources conflict (see 2.3) |
| Standard | $29.99 | 10 | Unlimited | Adds combined/auto-split orders, returns and exchanges, basic warehouse mgmt, barcode verify and print, shipping API, phone support, more analytics dashboards |
| Premium | $349.99 | 15 | Unlimited | Adds advanced inventory (scan to receive, POs, forecasting), advanced warehouse (pick to tote), custom analytics, auto-routing, Cubiscan, ODBC, full returns/exchange portal |

- Price scales with monthly shipment volume inside each plan. Primary-extract endpoints: Standard $1,849.99 at 50,000 and $3,599.99 at 100,000; Premium $7,499.99 at 100,000.
- Intermediate tiers **[3P only, treat as approximate]**: Starter up to $174.99 at 5,000; Standard $89.99 (500), $149.99 (1,000), $174.99 (2,000), $249.99 (5,000), 10,000 = $449.99 or $599.99 (sources disagree). https://sellenvo.com/compare/shipstation-pricing/ , https://ship-audit.com/how-much-does-shipstation-cost/
- Exceeding a tier moves you to the next tier's price rather than a per-label overage. [3P]
- Annual billing discount of 20%. [3P]
- 30-day free trial, no credit card. [P, ShipStation blog extract]
- **Free plan:** docs.shipstation.com has a page titled "ShipStation Free and Starter Plans", so a Free plan exists in some form, but ShipStation's blog says there is no permanent free plan. Shipment cap reported as 10, 25 or 50 by different third parties. **[unconfirmed]**
- "High Volume" (US) / "Enterprise" (UK) custom plans still referenced in help articles. [P] https://help.shipstation.com/hc/en-us/articles/22354433862555-Shipment-Fees-by-Plan
- Postage is billed separately from the subscription.

### 2.2 Add-ons
- Add-ons exist ("Customize your plan with add-on features"): Your Carriers, Inventory Sync, others. Prices are shown in-account, not reliably published. [P] https://help.shipstation.com/hc/en-us/articles/25805178393243-Manage-Account-Add-Ons

### 2.3 Fees for using your own carrier accounts (the main complaint area)
- Pricing-page extract: "you won't pay an additional fee for connecting carriers. Plans with a registration date before July 8, 2025, may incur additional fees to connect carriers." [P via extract] https://www.shipstation.com/pricing/
- Help-center extract appears to say the opposite for new accounts ("accounts that signed up after July 9, 2025 ... incur a monthly fee for the Your Carriers add-on") while another extract says "Add-On Fees Apply to Legacy Plans Only". **ShipStation's own pages are inconsistent in the extracts I got; treat current-plan own-carrier fee as [unconfirmed].** https://help.shipstation.com/hc/en-us/articles/22354433862555-Shipment-Fees-by-Plan , https://help.shipstation.com/hc/en-us/articles/360045863991-Can-I-use-my-own-carrier-rates
- Legacy-plan "Your Carriers" monthly add-on: Starter $5, Bronze $20, Silver $30, Gold $40, ... Enterprise $95. [P via extract]
- High Volume plans: no add-on, but a **per-shipment fee** on every shipment using own carrier accounts/negotiated rates (label, fulfillment, or mark-as-shipped), invoiced monthly; Amazon Shipping labels exempt; amount "based on usage" (not published). [P via extract]
- Whether Starter can connect own parcel carrier accounts at all: third parties say no (Standard needed). [3P, unconfirmed] https://ship-audit.com/shipstation-review/
- Labels bought on ShipStation's own carrier accounts ("ShipStation Carriers") carry no ShipStation per-label fee. [P]

### 2.4 Price-change timeline
- **2023 (approx. May-June):** legacy plan prices raised (e.g. Silver $49 to $59) and a new monthly fee introduced for connecting your own carrier accounts; community thread "50% increase in price in 30 days?" and EcommerceBytes coverage. https://www.ecommercebytes.com/2023/06/05/sellers-look-for-the-exits-as-shipstation-hikes-fees/ , https://community.shipstation.com/t5/Carrier-Integrations/50-increase-in-price-in-30-days/m-p/23932
- **May 2025:** API access limited to higher plans (Gold/Scale). [3P] (1teamsoftware link above); "API price jumps 10x" complaints. [3P] https://www.4seller.com/blog/en/article/197-ShipStation-s-API-Price-Jumps-10x-Why-4Seller-Is-a-Smarter-Choice-for-Small-and-Medium-sized-Sellers
- **July 8/9, 2025:** legacy lineup (Starter/Bronze/Silver/Gold/Platinum/Enterprise, etc.) replaced by Starter/Standard/Premium with volume-based billing. Cited effect: 1,000 shipments/mo went from $59.99 (Silver) to $149.99 (Standard), about +150%. [3P] https://tekpon.com/software/shipstation/pricing/ , https://ship-audit.com/shipstation-review/
- **April 30, 2026:** new Branded Returns Portal for accounts created on/after this date. [P]
- Any forced migration of legacy accounts or further 2026 price change: **not found / unconfirmed**.

---

## 3. Integrations

### 3.1 Selling channels (help-center "Stores" sections)
Source: https://help.shipstation.com/hc/en-us/categories/360001537892-Integrations-Help-Guide and https://help.shipstation.com/hc/en-us/articles/4408945427739-Store-Marketplace-Integrations [P via extract; crawl of the main list ~14 months old]. Section article counts: A-C 29, D-I 16, J-R 35, S 25, T-Z 26 = ~131 articles (some are migration guides). **I recovered about 95 names; the list is incomplete, especially for "S" and "D-I".**

- **A-C (partial):** Acumatica, Alibaba, Amazon Marketplace, Amazon Business, Amazon Merchant Fulfilled Prime, Amazon Vendor Central, AmeriCommerce, AmmoReady, Back Market, Bandcamp, Best Buy CA, Big Cartel, BigCommerce, Bluepark, Bonanza, Cratejoy, CS-Cart
- **D-I (partial):** Darty, Discogs, eBay, Ecwid, EKM, Etsy, Faire, Groupon, Handshake
- **J-R (near complete):** Jane, Joom, Kaufland, Lengow, Liftoff, Lightspeed Retail (X-Series), Linnworks, Listing Mirror, Marketplacer, Magento, Mercado Libre US, Michaels, MijoShop, Mirakl Connect, Miva Connect, Miva Legacy, Modern Retail, MoreCommerce, Neto by Maropost, NetSuite, Newegg, notonthehighstreet.com, OnBuy, OpenCart, Order Time, Overstock.com, Oxatis, PayPal, PrestaShop, Rakuten, Reverb, RevolutionParts, Rithum (ChannelAdvisor)
- **S (partial, 11 of 25):** Salesforce, Sears, Sellbrite, SellerActive, Shein, Shift4Shop (3dcart), Shop.com, Shopify, Shopware v6, Square Online Store, Squarespace
- **T-Z (appears complete):** Tanga, Temu, TikTok Shop, TikTok Shipping, Tophatter, Turbify, UltraCart, Volo Commerce, Visualsoft, Volusion, VTEX, Walmart (US), Walmart Canada, Wayfair, Web Shop Manager, Webflow, Weebly, Wish, Wix, WooCommerce, xentral, X-Cart, Yumbles, Zoey, Zen Cart, Zonos
- **Via partners, not direct:** "Integration Solutions Providers" build EDI/ERP links for Amazon Vendor Central, Target.com, Costco.com, Wayfair, NetSuite, Sage, Dynamics. https://help.shipstation.com/hc/en-us/articles/360026142371-Integration-Solutions-Providers . API partners include BackerKit. https://help.shipstation.com/hc/en-us/articles/4408945428891-API-Partner-Integrations
- Marketing counts vary: "100+ direct store integrations", "200+", "400+ integrations".

### 3.2 Carriers (US)
Source: https://help.shipstation.com/hc/en-us/articles/4408953242395--Carrier-Integrations-United-States [P via extract, ~6 months old]
- **ShipStation Carriers (built-in discounted accounts):** USPS, UPS, FedEx, DHL Express, DHL eCommerce, GlobalPost, SEKO LTL.
- **Your Carriers (bring your own), names recovered:** UPS, FedEx, DHL Express, DHL eCommerce, USPS via Stamps.com / Endicia, Amazon Buy Shipping API, Amazon Shipping (US), APC, Asendia USA, Better Trucks, FirstMile, GLS US, LaserShip, OnTrac, TikTok Shipping, Ship with Walmart, "and many others". Full list not recovered.
- Veho: partnership press release exists (https://www.shipstation.com/press/shipstation-partners-with-veho/), not seen on the US list extract. UniUni, Sendle, Pitney Bowes: [unconfirmed].
- Marketing claims: 100+ (help center) vs 200+ parcel and 50+ freight carriers globally.

---

## 4. Gap list (explicit check)

Status = native ShipStation store integration. "API" column is only filled for non-native channels.

| Channel | Status | Source / note | Seller API for orders + tracking |
|---|---|---|---|
| Amazon (FBM, MFN Prime, Business, Vendor Central) | Supported | help article "Amazon Marketplace" | - |
| Amazon FBA / MCF | Supported as fulfillment provider (US/CA/UK) | https://help.shipstation.com/hc/en-us/articles/360026141951-Fulfillment-by-Amazon-FBA | - |
| eBay | Supported | Stores D-I | - |
| Etsy | Supported | https://help.shipstation.com/hc/en-us/articles/360025855432-Etsy | - |
| Walmart Marketplace (US, CA) | Supported (not Drop Ship Vendor; WFS unconfirmed) | https://help.shipstation.com/hc/en-us/articles/360026141631-Walmart | - |
| TikTok Shop | Supported (US/UK; TikTok Shipping labels US only; re-auth every 90 days; no voids) | https://help.shipstation.com/hc/en-us/articles/23172122646683-TikTok-Shop | - |
| Temu | Supported (token re-entry every 90 days; no weights/dims) | https://help.shipstation.com/hc/en-us/articles/31547340500123-Temu | - |
| SHEIN Marketplace | Supported (article exists; details not retrieved) | help article 24710311201435; Stores S | - |
| Faire | Supported (token requested by email from Faire) | https://help.shipstation.com/hc/en-us/articles/6630163838875-Faire | - |
| Wayfair | Supported | https://help.shipstation.com/hc/en-us/articles/4405867432475-Wayfair | - |
| Michaels (MakerPlace/marketplace) | Supported ("Michaels", Seller ID + API key); whether it covers MakerPlace vs Michaels Marketplace is unconfirmed | https://help.shipstation.com/hc/en-us/articles/12930392977435-Michaels | - |
| Newegg | Supported | Stores J-R | - |
| Wish | Supported (listed) | Stores T-Z | - |
| Bonanza | Supported (listed) | Store & Marketplace Integrations | - |
| Reverb | Supported | https://help.shipstation.com/hc/en-us/articles/360026141391-Reverb | - |
| Discogs | Supported | Stores D-I | - |
| Mirakl marketplaces (general) | Partial: "Mirakl Connect" integration since 2023; per-retailer coverage unconfirmed; a third party claims Macy's/Best Buy/Lowe's orders do not flow natively | https://help.shipstation.com/hc/en-us/articles/9876638479131-Mirakl-Connect ; https://help.fulfillin.com/en/articles/61673-mirakl-kaufland-order-export-to-shipstation | Mirakl seller API: yes, per-operator key from each retailer's seller portal |
| Macy's marketplace | Unconfirmed (only via Mirakl Connect, if at all) | as above | Yes (Mirakl), invite-based seller access |
| Best Buy US marketplace | Unconfirmed (Best Buy CA has a native article; US is Mirakl, via Mirakl Connect if at all) | https://www.edesk.com/blog/mirakl-best-buy-marketplace/ | Yes (Mirakl), approval required |
| Lowe's marketplace | Unconfirmed (Mirakl, invite-only, launched Dec 2024) | https://www.zinc.com/blog/lowes-api | Yes (Mirakl), invite-only |
| Target Plus | Not native; "not on our integration roadmap" per community reply (undated); via Acenda or other partners | https://vhngr73488.lithium.com/t5/Order-Source-Integrations/Target-Plus-Intergration/m-p/28540 ; https://www.shipstation.com/partners/acenda/ | Yes, but invite-only program; partner/seller REST API [GK]; also listed on Mirakl Connect |
| Whatnot | Not supported (community idea; post ~14 months old) | https://community.shipstation.com/ideas/whatnot-integration-5707 | Yes: Seller API (GraphQL) in Developer Preview / private beta by application; covers orders, shipments, tracking codes. https://developers.whatnot.com/ |
| Mercari | Not supported (feature requests only) | https://community.shipstation.com/ideas/poshmark-added-to-shipstation-5745 | No public US seller API [GK, unconfirmed] |
| Poshmark | Not supported (long-standing request) | same | No official API (one 3P source); Poshmark also issues its own prepaid labels |
| Depop | Not supported (no mention anywhere) | absence of evidence | Partner-only "Selling API" [3P, unconfirmed] |
| Facebook / Instagram Shops | Not supported (requests since 2020; Zapier one-way workaround) | https://community.shipstation.com/t5/Feedback/Facebook-Marketplace-Integration-PLEASE/m-p/2301 | Largely moot: Meta ended native Shops checkout in the US around Aug-Sep 2025; orders now occur on the merchant's own site. https://ppc.land/meta-phases-out-facebook-and-instagram-shops-checkout-by-august-2025/ |
| Kickstarter | Not native (no mention) | absence of evidence | No order API [GK]; CSV backer export |
| BackerKit | Third-party: BackerKit is a ShipStation API partner (BackerKit pushes orders in) | https://help.shipstation.com/hc/en-us/articles/4408945428891-API-Partner-Integrations | n/a |
| Shop app (Shopify) | Covered indirectly: Shop orders are Shopify orders; no separate integration found | [GK] | via Shopify Admin API |
| Chewy | Not found; Chewy is not an open third-party marketplace (vendor/EDI model) [GK, unconfirmed] | no results | No public seller API [GK] |
| Home Depot | Not native. No open 3P marketplace; drop-ship supplier program; reachable via EDI/solution providers | https://www.acenda.com/sell-on-the-home-depot | Partner/supplier-only |
| StockX | Not supported (no mention) | absence of evidence | Public developer API for selling exists per 3P source; approval required; StockX-issued labels [unconfirmed] |
| Grailed | Not supported (no mention) | absence of evidence | No public API found |
| Vinted | Not supported (no mention) | absence of evidence | Vinted Pro API for allowlisted businesses only [3P]; limited US relevance |
| Tundra | N/A: marketplace shut down in mid-2023 | https://resolvepay.com/blog/tundra-shut-down | - |
| Abound | Not found; one 3P source says its marketplace operations have closed or changed substantially | https://plottdata.com/blogs/tundra-wholesale-guide | Unconfirmed |
| Ankorstore | Not found in any list (EU wholesale) | absence of evidence | Public API exists [GK, unconfirmed] |
| Lazada / Shopee | Not found in any list | absence of evidence | Open-platform APIs exist, registration/approval required [GK]; low US relevance |

"Absence of evidence" rows mean the channel did not appear in any recovered part of ShipStation's lists or search results; because I recovered only ~95 of ~131 store articles (the "S" section is the big hole, relevant to Shopee and StockX), a live check of the Stores S and D-I sections is needed before treating those as definitive.

### Most credible opportunity gaps (US)
1. Whatnot (API now exists, in preview) - no ShipStation integration.
2. Target Plus, Macy's, Best Buy US, Lowe's (retailer marketplaces, mostly Mirakl) - ShipStation coverage is partner-mediated or unclear.
3. Resale apps (Poshmark, Mercari, Depop, Grailed, StockX) - unsupported, but constrained by missing/partner-only APIs and platform-issued labels.
4. Friction on channels ShipStation does support: TikTok Shop and Temu 90-day re-auth, Temu missing weights, Faire token by email, Walmart onboarding.
5. Product weaknesses: automation only fires on import; SKU criteria ignore multi-item orders; API paywalled to Standard+; own-carrier fees and the July 2025 repricing.
