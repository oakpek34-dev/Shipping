# ShipStation product picture (researched 2026-12-10, verification pass 2026-12-10)

## Doğrulama durumu

Verification pass on 2026-12-10: primary pages were loaded in full (headless Chromium, `document.body.innerText`, plus the pages' own embedded data). Claims confirmed this way are tagged **[V]** with the URL and "read on 2026-12-10".

### (a) Now verified from primary pages
- **Pricing** (https://www.shipstation.com/pricing/): plan names, every shipment tier and price for all three plans, annual prices, included users, the full per-plan feature matrix (80 rows), own-carrier-fee FAQ, add-ons, trial terms. See section 2.
- **API gating and limits** (https://docs.shipstation.com/plans/shipstation-free-starter , https://docs.shipstation.com/plans/shipstation-standard-premium , https://docs.shipstation.com/rate-limits , https://docs.shipstation.com/apis/docs/guides/webhooks-overview).
- **Integration directory** (https://www.shipstation.com/partners/): all 484 entries (187 carriers, 297 others) were retrieved from the directory's own listing feed and searched for every channel in the gap list. See 3.1 and 4.
- **Carriers** listed in the directory (91 tagged United States) and the built-in "ShipStation Carrier Services" page (https://www.shipstation.com/carrier-services/). See 3.2.
- **Whatnot Seller API** (https://developers.whatnot.com/ : introduction, authentication, rate limits, webhooks, shipments reference, changelog). See section 4.
- Partner pages for TikTok Shop, Temu, SHEIN, Michaels, Mirakl Connect, Acenda, BackerKit, Walmart, Wayfair; community threads for Whatnot, Poshmark, Target Plus; automation feature page.

### (b) What changed versus the earlier version
1. **Starter cannot connect own parcel carrier accounts** (was "sources conflict"). The pricing matrix shows "Bring your existing carrier account" and "International shipping (bring your own carrier account)" as not included on Starter, included on Standard/Premium. Starter may only bring an LTL Worldwide Express / Unishippers account.
2. **No own-carrier connection fee on current plans** (was "unconfirmed"). Pricing FAQ: "you won't pay an additional fee for connecting carriers"; fees may apply only to plans registered before July 8, 2025. Every tier on the page also carries a per-label fee of $0.000.
3. **Intermediate price tiers were wrong or missing.** Third-party figures are replaced by the page's own table (2.1). Notably Starter has 100/500/1,000/2,000 tiers ($29.99/$39.99/$79.99/$119.99) that the earlier report lacked; Standard 10,000 is $449.99 (not $599.99); Standard and Premium have 15 tiers up to 100,000.
4. **Returns tiering resolved:** standard returns portal, branded returns and exchanges portal, No Box No Label returns, RMA workflows and returns analytics are all Standard and Premium, none on Starter (earlier: "full branded returns and exchanges portal appears to be Premium").
5. **Branded tracking page and branded notification emails are Standard+**, not available on Starter (earlier report implied all tiers).
6. **Inventory Sync is a Standard+ included feature** on the current matrix, not a paid add-on (earlier: contradictory). The only à-la-carte add-ons listed are Fulfillment, 3PL manager and Dropship manager.
7. **User permissions and buying extra users are Standard+**; Starter has neither. Google SSO is on all plans.
8. **Automation rules can be re-run:** the automation page describes "Reprocess Automation Rules", which re-applies rules and product defaults in bulk to orders still awaiting shipment. The earlier statement that rules only ever fire on import was too strong.
9. **Whatnot API is no longer a GraphQL private beta.** Seller API v2 is REST, generally available since Oct 29, 2026, with self-serve personal access tokens. See section 4.
10. **Webhooks and the QuickBooks/Zapier/Mailchimp integrations are on all plans**, while API access is Standard+.
11. New since the earlier report's sources: LTL freight (rate comparison, booking, BOLs) is included on all plans.
12. Carriers: Veho, UniUni, Sendle and Pitney Bowes do not appear in the directory (Veho has only a press-release page). GlobalPost and SEKO LTL are confirmed.

### (c) Pages that remained inaccessible
- **help.shipstation.com (all articles)**: every page returns a Cloudflare bot-verification interstitial (HTTP 403, "Performing security verification") to both a plain HTTP client and the headless browser. No attempt was made to defeat it. Consequence: the help-center "Stores" A-Z article list (~131 articles), the automation criteria/actions list, the user-permissions article, batch-size limits, order statuses, the add-ons and legacy "Shipment Fees by Plan" articles are **still not verified from the primary page**. All claims below that cite help.shipstation.com keep their earlier status (search-extract only).
- An attempt to read the same articles through the help center's JSON API was blocked by this session's permission policy after one test request; that content was not used.
- `www.shipstation.com/partners/faire/` and `/partners/whatnot/` return 404 (no such directory pages).
- WebFetch could not resolve shipstation.com hosts at all; the browser was used instead.
- Not attempted: logged-in app screens (in-account add-on prices, the in-app store-connection list).

---

## 0. Method and reliability caveats (read first)

- **Earlier pass:** primary pages could not be fetched; everything came from web-search result extracts plus third-party pages. Those claims keep the labels below unless re-tagged [V].
- Labels used: **[V]** = verified on a primary page read in full on 2026-12-10 (URL given); **[P]** = search-result extract of a ShipStation primary page, not re-verified (mostly help-center articles, see (c) above); **[3P]** = third-party source only; **[unconfirmed]** = could not confirm from a primary or recent source; **[GK]** = general knowledge, not verified.
- The shipstation.com partner directory is a marketing directory, not the in-app store list: Faire, for example, has no directory page although a help article for it was seen in the earlier pass. "Not in the directory" therefore means "not marketed as an integration", which is strong but not absolute evidence of no native connector.

---

## 1. Feature inventory

### 1.1 Order import and management
- Orders import automatically from connected stores; manual "import/refresh" is also recommended; unlimited stores can be connected. [P] https://help.shipstation.com/hc/en-us/articles/360026156871-Connect-a-Store
- **Statuses:** Awaiting Payment (no labels allowed; auto-moves when store reports paid, or mark paid manually), On Hold (manual or via automation rule), Awaiting Shipment (default view), Shipped (auto on label creation). [P] https://help.shipstation.com/hc/en-us/articles/360025869712-Understanding-Order-Statuses . Cancelled status also exists [GK].
- **Search/filters:** advanced search by status, store, order number, recipient, SKU, order date; default 3-month window, unlimited lookback. [P] https://help.shipstation.com/hc/en-us/articles/360025869052-View-Search-and-Sort-Orders
- **Tags:** order tags (usable as automation criteria/actions) and customer tags. [P] https://help.shipstation.com/hc/en-us/articles/360045435532
- **Hold Until** (date-based hold) exists as an automation action. [P] https://help.shipstation.com/hc/en-us/articles/360047475631-Advanced-Automation-Rules
- **Combine / split orders:** "Combine and auto-split orders & shipments" and "Auto-Split" are Standard and Premium only; custom-store order import is also Standard+. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10). Mechanics of manual split/combine: [unconfirmed; help center inaccessible].
- Assign orders to users; internal notes; custom fields 1-3; alerts. [P] (automation article above)
- Saved filter views: [unconfirmed; help center inaccessible].

### 1.2 Label creation
- **Single label** from order details with real-time multi-carrier rates. [P] https://www.shipstation.com/fulfillment/shipping/create-shipping-label/
- **Batch:** process orders within a batch or multiple batches; runs in background. Limit cited as up to 500 labels at once in one ShipStation blog and 200 per click in another (inconsistent). [P] https://help.shipstation.com/hc/en-us/articles/4405148104603-Print-Labels-with-a-Batch . **Batch size limit: still unverified.** The help article is inaccessible; the batch blog (https://www.shipstation.com/blog/how-to-print-labels-in-batches-faster/) and the API batch guide (https://docs.shipstation.com/batch-labels), both read on 2026-12-10, state no numeric limit.
- **Barcode scan workflows:** Scan to Print, Scan to Verify, Scan to Verify & Print (packing-slip barcode). [P] https://help.shipstation.com/hc/en-us/articles/360031021831-Verify-Print-Shipments-with-Barcode-Scan . "Barcode scan – verify & print" and "Barcode actions & custom hot keys" are Standard+; basic hot keys on all plans. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- **Rate shopping:** real-time rate comparison across carriers, highlighting cheapest/fastest/best value; rate calculator. [P] https://www.shipstation.com/fulfillment/shipping/print-labels/ . The "Rate Browser" name was not confirmed. Automatic service selection exists: "Automated Rate Shopper" on all plans, "Customized Rate Shopper" on Standard+. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- **LTL freight** on all plans: rate comparison, quote and book, track and void, BOLs and freight documents, density calculator, cargo insurance, saved quotes, freight invoices; bring your own Worldwide Express or Unishippers account. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- **Shipping presets** and preset hotkeys. [P] (blog extracts) https://www.shipstation.com/blog/how-to-automate-shipping-and-label-printing/
- **Custom package types** (API docs; UI presumed). [P] https://docs.shipstation.com/getting-started
- **International:** auto-generated customs forms when item/recipient data is complete; customs details stored on product records; batch errors flag missing declarations. [P] (label pages above)
- Third-party billing (bill recipient/3rd party), insurance, return labels, carrier pickups (USPS, UPS, FedEx, DHL Express). [P] https://www.shipstation.com/blog/schedule-a-carrier-pickup/
- Checkout rates (live rates at store checkout) for some platforms. [P] https://help.shipstation.com/hc/en-us/articles/4410971840923-Configure-Checkout-Rates-in-ShipStation
- End of Day / manifest forms. [P] https://help.shipstation.com/hc/en-us/articles/360025853692-ShipStation-Mobile-Features
- Auto-routing (inventory and destination-based) and Cubiscan (dimensioner) support: Premium only. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- Address validation, discounted carrier rates, insurance for purchase, and guaranteed prepaid duties and taxes: all plans. [V] same page.

### 1.3 Automation rules
Source: https://help.shipstation.com/hc/en-us/articles/360047475591-Introduction-to-Automation-Rules and https://help.shipstation.com/hc/en-us/articles/360047475631-Advanced-Automation-Rules [P]. **Not re-verified: both articles are behind the help-center bot check (2026-12-10).** The criteria list, actions list and the single-line-item limitation below remain search-extract only; no exhaustive list was obtained.
- Model: IF criteria THEN actions. Multiple criteria are ANDed; multi-value criteria are ORed. [P]
- **Trigger timing limitation:** rules run only when an order first imports or first moves into Awaiting Shipment / On Hold. Edits to existing orders do not re-trigger. [P] **Correction:** rules can be re-run on demand. "Reprocess Automation Rules lets you reapply updated rules and product defaults to orders that are still awaiting shipment. ShipStation re-runs the relevant automation in bulk." [V] https://www.shipstation.com/fulfillment/automation/ (read on 2026-12-10). So the weakness is "no automatic re-trigger on edit", not "no way to re-apply".
- The same page describes rules triggering on "destination, order value, item, tag, or sales channel", assigning orders to users/teams/fulfillment partners, SmartFill (learned weight/dimension defaults), and rate-shopper rules per marketplace. [V] same URL.
- **Criteria named:** Ship To State, Country, Order Weight, Order Tags, Total Quantity, Order Total, Marketplace/Store, Carrier/requested service, Residential vs Commercial, Item Name, Item SKU, Warehouse Location.
- **Notable weakness:** Item Name / Item SKU / Warehouse Location criteria apply only to single-line-item orders.
- **Actions named:** set carrier/service/package, add tag, set Ship From Location, assign user, add internal note, create alert, send email (template required), Hold Until, set tax identifier, adjust order weight, set fulfillment provider, charge shipping to 3rd party, set custom field, Don't Import the Order (permanent).
- Plan gating: Starter = "Basic automations"; Standard/Premium = "Unlimited automations". The matrix defines the Starter level as "Label gen automation rules & preconfigured rate shopping" plus "Automated Rate Shopper"; "Unlimited automation rules types", "Customized Rate Shopper" and "Auto-Split" are Standard+; "Auto-Routing" is Premium. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10). A numeric cap on rules for Starter is not stated on the page [unverified].
- Related: product-level defaults (weight/dimensions/presets) and service mapping. [P] https://help.shipstation.com/hc/en-us/articles/360045435492

### 1.4 Inventory
- **Internal inventory:** stock by inventory warehouse linked to Ship From Locations, deduct on ship, committed/available stock, locations (aisle/row/bin), non-pickable locations, locations on packing slips. [P] https://help.shipstation.com/hc/en-us/articles/360026158531-Set-Up-Manage-ShipStation-Internal-Inventory
- **Inventory Sync** (push stock counts to channels; supported platforms vary, Faire and Etsy named). [P] https://help.shipstation.com/hc/en-us/articles/25902328295323-Inventory-Sync . **Gating resolved for current plans:** Inventory Sync is included on Standard and Premium, not on Starter, and is not in the add-on list. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10). The add-on wording in the help article presumably concerns legacy plans [unverified]. A $30/month figure is [3P, stale].
- All plans: product catalog, inventory grid (CSV uploads), units of measure. Standard+: bundles, lot tracking, Inventory Sync, serial number tracking. **Premium only:** purchase orders, scan to receive, forecasting / reorder assist, transfers. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- Low-stock, out-of-stock, audit and status reports. [P] https://help.shipstation.com/hc/en-us/articles/4403822819483-Analytics-Reports-Inventory

### 1.5 Branding: tracking page, returns, emails
- Branded tracking page (templates, color palette, desktop/mobile); advanced layouts and promo images on Standard/Premium. [P] https://www.shipstation.com/fulfillment/shipping/custom-branding/ , https://help.shipstation.com/hc/en-us/articles/360025870252-What-is-Branding
- Branded shipment/delivery confirmation emails via templates with logo and social links. [P] same.
- **Plan gating for branding:** customer notification emails on all plans; **branded notification emails and the branded tracking page are Standard+ only**. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- **Returns:** return labels (pay-on-use, prepaid) on all plans. Standard returns (non-branded portal), branded returns and exchanges portal, No Box No Label returns, returns reporting and analytics, and RMA workflows are all **Standard and Premium**; none on Starter. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10). This corrects the earlier guess that the exchanges portal was Premium-only. The 2026-04-30 Branded Returns Portal cut-over date is [P], not re-verified (help center inaccessible).

### 1.6 Packing slips and pick lists
- Custom packing slip templates (logo, company details, barcode for scan workflows, warehouse location). [P] https://help.shipstation.com/hc/en-us/articles/360057378051-Create-Custom-Packing-Slips
- Pick lists and packing slips on all tiers; document customization (pick lists, packing slips, barcodes), mobile picking, and the "Analytics and Performance Dashboard" on Standard+; Pick to Tote and Cubiscan on Premium. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- Mobile picking in the app. [P] https://help.shipstation.com/hc/en-us/articles/49132708040347-Introduction-to-Mobile-Picking

### 1.7 Reporting
Source: https://help.shipstation.com/hc/en-us/articles/360026158191-Introduction-to-Analytics-Reports [P]
- Analytics Pages (dashboards) plus 20+ canned reports; export PDF/CSV/Excel/text.
- Orders: Order Details, Buyer Comments, Country Comparison. Products: Item Demand Summary, Returned Products, Product Sales. Shipments: Shipment Count by User, Shipping Manifest, Shipped Items, Shipping Cost, Batch Detail. Accounting: Account Balance History. Inventory: Low Stock, Out of Stock Shipments, Audit, Status. Raw exports: Customers, Shipped Items, Orders, Shipped Orders, Product Aliases.
- Dashboards such as Carrier Performance, Profit Optimization, Order Processing start on Standard; custom analytics and ODBC access on Premium. [P] https://help.shipstation.com/hc/en-us/articles/360026158131-Get-Started-with-ShipStation-Analytics
- Matrix: all plans get view-only dashboards and prebuilt reports; Standard+ adds data export of pre-built dashboards and advanced dashboards (profitability, warehouse, inventory); Premium adds custom dashboards and favorites, full data export, ODBC, and "AI Copilot (coming soon)". [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- Shipping Cost Dashboard and Return Shipment analytics exist. [P] https://help.shipstation.com/hc/en-us/articles/51298600515099-Shipping-Cost-Dashboard

### 1.8 Users, roles, permissions
Source: https://help.shipstation.com/hc/en-us/articles/360025870172-Set-User-Permissions-and-Restrictions [P]
- No named roles other than Administrator; per-user **permissions** (purchase postage, manage carriers/stores, export reports, basic/advanced insights, etc.) and **restrictions** (only assigned orders, only own shipments, block QuickShip, workstation approval).
- Adaptive MFA. [P] https://help.shipstation.com/hc/en-us/articles/30776076492699-Adaptive-Multi-Factor-Authentication
- The permissions/restrictions detail above is [P] only; the help article is inaccessible (2026-12-10), so the exact permission list is not re-verified.
- Included users: Starter 3, Standard 10, Premium 15. "Purchase additional users" and "User permissions" are Standard+ only (Starter has neither); Google SSO on all plans. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10). The price of an extra seat is not published on the page (the FAQ only says extra users cost extra) [unverified].

### 1.9 Mobile app
Source: https://help.shipstation.com/hc/en-us/articles/360025853692-ShipStation-Mobile-Features [P, extract ~16 months old]
- iOS and Android: order and shipment management, label creation, returns, fulfillment, End of Day forms, inventory, barcode scanning, mobile picking, insights. iOS cannot add postage funds. English/French; US, UK, CA, AU, NZ, FR.

### 1.10 API and webhooks
- **API access requires Standard or Premium**; "ShipStation Free and Starter plans do not include API access." [V] https://docs.shipstation.com/plans/shipstation-free-starter (read on 2026-12-10; page last updated "3 months ago"). The pricing matrix agrees: "API access" Starter no, Standard/Premium yes. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- Standard/Premium API scope: V2 endpoints for batches, carriers, checkout rates, delivery predictions, documents, freight, fulfillments, inventory (levels, warehouses, locations), labels (purchase, return, void, track), mailing, manifests, pickups, package types, products, purchase orders, and more. [V] https://docs.shipstation.com/plans/shipstation-standard-premium (read on 2026-12-10)
- API V2 base URL `https://api.shipstation.com/v2`; default rate limit **200 requests per minute**, 429 with `Retry-After`; higher limits on request. [V] https://docs.shipstation.com/rate-limits (read on 2026-12-10). V1 details (Basic auth, ssapi.shipstation.com, 40 req/min, "deprecated") remain [3P].
- Webhooks: V2 events (batch_processed_v2, track_event_v2, shipment_created_v2, and others) can only be created via `POST /v2/environment/webhooks`; the platform UI creates V1-style events only. [V] https://docs.shipstation.com/apis/docs/guides/webhooks-overview (read on 2026-12-10). The pricing matrix lists "Webhooks" under Other Integrations as included on all three plans, alongside QuickBooks, Return Rabbit, Google, Mailchimp, Zapier. [V] https://www.shipstation.com/pricing/
- API was restricted to higher legacy plans (Gold/Scale) effective May 2025, before the July 2025 restructure. [3P] https://1teamsoftware.com/documentation/shipstation-shipping/using/shipstation-api-access-limited-to-gold-amp-scale-plans-effective-may-2025/
- Custom Store integration and ODBC (Premium). "Order import (custom store)" is a current feature, Standard+ only. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10). The XML-endpoint mechanics are [GK], not re-verified.

### 1.11 Warehouse, multi-location, fulfillment
- Multiple Ship From Locations and inventory warehouses; automation can set Ship From Location. [P]
- "Basic warehouse management" on Standard; "advanced warehouse management" (pick to tote, Cubiscan, auto-routing) on Premium. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- **Fulfillment providers:** Send to Fulfillment workflow; FBA (Amazon.com/.ca/.co.uk) as a fulfillment provider for non-Amazon orders, i.e. MCF, with tracking returned to the origin channel; 3PL provider integrations. [P] https://help.shipstation.com/hc/en-us/articles/360026141951-Fulfillment-by-Amazon-FBA , https://help.shipstation.com/hc/en-us/articles/360051515892-3PL-Fulfillment-Provider-Integrations
- Add-ons on the pricing page: "Fulfillment", "3PL manager", "Dropship manager", each marked "Add-On Fee" on all three plans; no prices shown. [V] https://www.shipstation.com/pricing/ (read on 2026-12-10). The "$50/mo + $0.03/shipment after 1,000" 3PL figure stays [3P, unverified].

---

## 2. Pricing

### 2.1 Current plans (US), monthly billing
Source: https://www.shipstation.com/pricing/ **[V] read on 2026-12-10** (plan cards, the tier selector's option list for each plan, the "Show All Features" comparison matrix, and the FAQ). The US page was read.

Three plans are sold: **Starter, Standard, Premium**. Price depends on plan and monthly shipment tier. Every tier shows a per-label fee of $0.000.

| Shipments / month | Starter | Standard | Premium |
|---|---|---|---|
| 50 | $14.99 | $29.99 | $349.99 |
| 100 | $29.99 | $59.99 | $399.99 |
| 500 | $39.99 | $89.99 | $449.99 |
| 1,000 | $79.99 | $149.99 | $599.99 |
| 2,000 | $119.99 | $174.99 | $699.99 |
| 5,000 | $174.99 | $249.99 | $799.99 |
| 7,500 | not offered | $349.99 | $949.99 |
| 10,000 | not offered | $449.99 | $1,099.99 |
| 15,000 | not offered | $649.99 | $1,349.99 |
| 20,000 | not offered | $799.99 | $1,499.99 |
| 30,000 | not offered | $1,149.99 | $2,249.99 |
| 40,000 | not offered | $1,499.99 | $2,999.99 |
| 50,000 | not offered | $1,849.99 | $3,749.99 |
| 75,000 | not offered | $2,799.99 | $5,699.99 |
| 100,000 | not offered | $3,599.99 | $7,499.99 |

- Starter tops out at 5,000 shipments/month. The 100,000 tier is the highest listed for Standard and Premium.
- **Annual billing: "20% savings"**; the page's annual figures are 12 x monthly x 0.8 (e.g. Starter 50 = $143.90/yr, Standard 1,000 = $1,439.90/yr).
- "30-day free trial", "No credit card required", "Cancel anytime"; 90-day money-back "ShipStation Promise".
- Downgrades take effect at the start of the next billing cycle; volume tier can be raised or lowered inside a plan.
- What happens when a tier is exceeded (auto-bump vs overage) is not stated on the page; the "moves to next tier" claim remains [3P].

**Per-plan gating (from the comparison matrix, [V] same URL and date):**

| Feature | Starter | Standard | Premium |
|---|---|---|---|
| Users included | 3 | 10 | 15 |
| Purchase additional users / user permissions | no | yes | yes |
| Google SSO | yes | yes | yes |
| Store connections | unlimited | unlimited | unlimited |
| Order import: CSV + store integrations | yes | yes | yes |
| Order import: custom store | no | yes | yes |
| Combine and auto-split orders | no | yes | yes |
| Discounted (ShipStation) carrier rates, address validation, insurance | yes | yes | yes |
| **Bring your existing (parcel) carrier account** | **no** | yes | yes |
| International shipping on your own carrier account | no | yes | yes |
| LTL freight (compare, book, BOL), bring own Worldwide Express/Unishippers | yes | yes | yes |
| Return labels | yes | yes | yes |
| Returns portal, branded returns and exchanges, RMA, No Box No Label | no | yes | yes |
| Branded tracking page, branded notification emails | no | yes | yes |
| Automation | basic (label-generation rules, preconfigured rate shopping) | unlimited rule types, customized rate shopper, auto-split | plus auto-routing |
| **API access** | **no** | yes | yes |
| Webhooks, QuickBooks, Zapier, Mailchimp, Return Rabbit | yes | yes | yes |
| Inventory Sync, bundles, lot and serial tracking | no | yes | yes |
| Purchase orders, scan to receive, forecasting | no | no | yes |
| Barcode scan verify and print, mobile picking, document customization | no | yes | yes |
| Pick to tote, Cubiscan, ODBC, custom dashboards, data export | no | no | yes |
| Support | chatbot, email, chat | plus phone | plus phone (FAQ: dedicated account management) |
| Add-ons: Fulfillment, 3PL manager, Dropship manager | add-on fee | add-on fee | add-on fee |

- **Free plan:** the pricing page shows no Free plan card or price, but its support FAQ lists "Free Plan: Chatbot support", and the API docs page is titled "ShipStation Free and Starter Plans" (no API access). [V] https://www.shipstation.com/pricing/ and https://docs.shipstation.com/plans/shipstation-free-starter (read on 2026-12-10). So a Free plan exists by name; **its shipment cap, feature set and how to get it are not published on any page read** [unverified]. Third-party caps of 10/25/50 stay [3P].
- "High Volume" (US) / "Enterprise" (UK) custom plans still referenced in help articles. [P] https://help.shipstation.com/hc/en-us/articles/22354433862555-Shipment-Fees-by-Plan (inaccessible on 2026-12-10). The pricing page lists no plan above Premium.
- Postage and insurance are billed separately from the subscription. [V] pricing FAQ.

### 2.2 Add-ons
- The pricing page lists three à-la-carte add-ons, each "Add-On Fee" on every plan, with no price: **Fulfillment, 3PL manager, Dropship manager**. FAQ: no fees beyond the subscription "unless you are adding additional users or accessing certain add-ons"; connecting extra selling channels is free except for a "Premium Integration" (not defined on the page). [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- "Your Carriers" and "Inventory Sync" as paid add-ons come from the help article [P] https://help.shipstation.com/hc/en-us/articles/25805178393243-Manage-Account-Add-Ons (inaccessible); neither appears as an add-on on the current pricing page.

### 2.3 Fees for using your own carrier accounts (the main complaint area)
- **Current plans: no fee.** FAQ, verbatim: "Is there a fee to connect my own carrier accounts through ShipStation? Not at all! Whether you choose to use the discounted rates we provide through our carrier integrations or bring your own negotiated rates, you won't pay an additional fee for connecting carriers. *Note: Plans with a registration date before July 8, 2025, may incur additional fees to connect carriers." [V] https://www.shipstation.com/pricing/ (read on 2026-12-10)
- **But the capability is plan-gated:** "Bring your existing carrier account" is not included on Starter; Standard or Premium is required. Starter can only bring an LTL Worldwide Express or Unishippers account. [V] same page. This confirms the earlier third-party claim.
- The help-center extract that seemed to say new accounts pay a monthly "Your Carriers" fee could not be re-read (help center inaccessible); the pricing page contradicts it for plans registered on/after July 8, 2025. Legacy add-on amounts (Starter $5, Bronze $20, Silver $30, Gold $40, ... Enterprise $95) and the High Volume per-shipment fee remain [P], not re-verified.
- Labels bought on ShipStation's own carrier accounts carry no ShipStation per-label fee (per-label fee $0.000 at every tier). [V] same page.

### 2.4 Price-change timeline
- **2023 (approx. May-June):** legacy plan prices raised (e.g. Silver $49 to $59) and a new monthly fee introduced for connecting your own carrier accounts; community thread "50% increase in price in 30 days?" and EcommerceBytes coverage. https://www.ecommercebytes.com/2023/06/05/sellers-look-for-the-exits-as-shipstation-hikes-fees/ , https://community.shipstation.com/t5/Carrier-Integrations/50-increase-in-price-in-30-days/m-p/23932
- **May 2025:** API access limited to higher plans (Gold/Scale). [3P] (1teamsoftware link above); "API price jumps 10x" complaints. [3P] https://www.4seller.com/blog/en/article/197-ShipStation-s-API-Price-Jumps-10x-Why-4Seller-Is-a-Smarter-Choice-for-Small-and-Medium-sized-Sellers
- **July 8/9, 2025:** legacy lineup (Starter/Bronze/Silver/Gold/Platinum/Enterprise, etc.) replaced by Starter/Standard/Premium with volume-based billing. Cited effect: 1,000 shipments/mo went from $59.99 (Silver) to $149.99 (Standard), about +150%. [3P for the legacy price; the $149.99 Standard figure is [V] https://www.shipstation.com/pricing/ , read on 2026-12-10] https://tekpon.com/software/shipstation/pricing/ , https://ship-audit.com/shipstation-review/
- **April 30, 2026:** new Branded Returns Portal for accounts created on/after this date. [P]
- Any forced migration of legacy accounts or further 2026 price change: **not found / unverified** (nothing on the pricing page read on 2026-12-10 beyond the July 8, 2025 cut-off note).

---

## 3. Integrations

### 3.1 Selling channels

**Status of the "complete list" request: not achievable from the help center.** The ~131-article "Stores" A-Z list lives on help.shipstation.com, which was inaccessible on 2026-12-10 (bot verification). The partial help-center list from the earlier pass is kept below as [P]. In its place, the full shipstation.com integration directory was retrieved and is authoritative for what ShipStation markets.

**3.1.a shipstation.com directory [V]** https://www.shipstation.com/partners/ (read on 2026-12-10; 484 entries, of which 187 carriers and 297 others; duplicates per country merged below).

- **Marketplaces (directory category "Marketplaces" plus top-level pages):** Acenda (integrator), Alibaba, Amazon (US, Canada, UK, Australia, Germany, Italy, Spain, Mexico), Back Market, Bandcamp, Best Buy Canada, Bonanza, Cdiscount, Coupang, Cratejoy, Darty, Discogs, eBay (US, Canada, UK, Australia), Etsy (US, UK), Fnac, GroopDealz, Groupon / Groupon Goods, Houzz, Jane, Kaufland, Michaels, Mirakl Connect, MoreCommerce, Newegg (US, Business, Canada), Notonthehighstreet, OnBuy, Rakuten (and Rakuten FR), Reverb, Sears, SHEIN, Shop Premium Outlets (Simon), SimplePart, Spartoo, Storenvy, Tanga, Temu (US, UK), TikTok Shop (US, UK), Tophatter, Walmart (US, Canada), Wayfair, Wish, Yumbles.
- **Carts / online stores:** Adobe Commerce (Magento), AmeriCommerce, AmmoReady, Big Cartel, BigCommerce, Bluepark, CoreCommerce, CS-Cart, Ecwid by Lightspeed, EKM, FoxyCart, Handshake, InkSoft, Lightspeed, MijoShop, Miva Merchant, Mozu, Neto by Maropost, New Oxatis / Oxatis, OpenCart, PayPal, PrestaShop, RevolutionParts, Salesforce Commerce Cloud, Shift4Shop, Shopify / Shopify Plus, Shopit, Shopware, ShopWired, Sophio, Square, Squarespace, UltraCart, VisualSoft, Volusion, VTEX, Webflow, Weebly, Wix, WooCommerce, X-Cart, Zen Cart, Zoey.
- **Multichannel / feed / OMS connectors:** Base.com, ChannelAdvisor / Rithum, ChannelEngine, ChannelSale, Feedonomics, GeekSeller, Idealo, Lengow, Linnworks, Listing Mirror, Logicbroker, Sellbrite, SellerActive, Shoppingfeed, SPS Commerce, SureDone, Volo, Brightpearl, Cin7, Ecomdash, Extensiv, Finale Inventory, SkuVault, Order Time, TradeGecko, Zenventory.
- **ERP / accounting:** Acumatica, Oracle NetSuite, QuickBooks, SAP Business One / ByDesign, Salesforce (AppExchange, Essentials), ApparelMagic, AIMS360, My Office Apps, Webgility, xentral.
- **Crowdfunding:** BackerKit (page says backer data syncs "in one click" and tracking numbers are sent back through BackerKit). Kickstarter itself has no directory entry; a blog post describes fulfilling Kickstarter orders (https://www.shipstation.com/blog/fulfilling-kickstarter-orders-with-shipstation/).
- **Other:** Amazon Multi-Channel Fulfillment, Fulfillment by Amazon (FBA), JD.com (fulfillment), Printful, Zapier, Make, Klaviyo, Gorgias, Zendesk, Mailchimp, Google, Snapchat, "Create your own Integration" (custom store / API).
- **Absent from the directory (searched all 484 entries and the site's page, post, press and partner sitemaps):** Whatnot, Faire, Target / Target Plus, Poshmark, Mercari, Depop, Grailed, StockX, Vinted, Kickstarter, Facebook / Instagram Shops, Macy's, Lowe's, Best Buy US, Kohl's, Ankorstore, Lazada, Shopee, Chewy, Home Depot. (Macy's, Target Plus and Kohl's are named only as channels reachable through Acenda; Macy's is named on the Mirakl Connect page as a Mirakl customer.)
- Marketing counts on pages read: "200+ other sales channels" (TikTok Shop page), "Connect 100+ channels" (site llms.txt summary of the implementation page), "200+ parcel carriers and 50+ LTL freight carriers".

**3.1.b Help-center "Stores" sections (earlier pass, NOT re-verified)**
Source: https://help.shipstation.com/hc/en-us/categories/360001537892-Integrations-Help-Guide and https://help.shipstation.com/hc/en-us/articles/4408945427739-Store-Marketplace-Integrations [P via extract; crawl ~14 months old]. Section article counts: A-C 29, D-I 16, J-R 35, S 25, T-Z 26 = ~131 articles. About 95 names were recovered; **"D-I" and "S" are still incomplete because the help center is inaccessible.** Names below that also appear in the directory are confirmed by 3.1.a; those that do not (for example Faire, Joom, Mercado Libre US, Overstock.com, Turbify, Shop.com, Amazon Vendor Central) rest on the extract only.

- **A-C (partial):** Acumatica, Alibaba, Amazon Marketplace, Amazon Business, Amazon Merchant Fulfilled Prime, Amazon Vendor Central, AmeriCommerce, AmmoReady, Back Market, Bandcamp, Best Buy CA, Big Cartel, BigCommerce, Bluepark, Bonanza, Cratejoy, CS-Cart
- **D-I (partial):** Darty, Discogs, eBay, Ecwid, EKM, Etsy, Faire, Groupon, Handshake
- **J-R (near complete):** Jane, Joom, Kaufland, Lengow, Liftoff, Lightspeed Retail (X-Series), Linnworks, Listing Mirror, Marketplacer, Magento, Mercado Libre US, Michaels, MijoShop, Mirakl Connect, Miva Connect, Miva Legacy, Modern Retail, MoreCommerce, Neto by Maropost, NetSuite, Newegg, notonthehighstreet.com, OnBuy, OpenCart, Order Time, Overstock.com, Oxatis, PayPal, PrestaShop, Rakuten, Reverb, RevolutionParts, Rithum (ChannelAdvisor)
- **S (partial, 11 of 25):** Salesforce, Sears, Sellbrite, SellerActive, Shein, Shift4Shop (3dcart), Shop.com, Shopify, Shopware v6, Square Online Store, Squarespace. The directory adds these "S" names: Shopit, Shoppingfeed, ShopWired, SimplePart, SkuVault, Sophio, Spartoo, SPS Commerce, Storenvy, SureDone, Shop Premium Outlets. No Shopee or StockX entry.
- **T-Z (appears complete):** Tanga, Temu, TikTok Shop, TikTok Shipping, Tophatter, Turbify, UltraCart, Volo Commerce, Visualsoft, Volusion, VTEX, Walmart (US), Walmart Canada, Wayfair, Web Shop Manager, Webflow, Weebly, Wish, Wix, WooCommerce, xentral, X-Cart, Yumbles, Zoey, Zen Cart, Zonos
- **Via partners, not direct:** "Integration Solutions Providers" build EDI/ERP links for Amazon Vendor Central, Target.com, Costco.com, Wayfair, NetSuite, Sage, Dynamics. [P] https://help.shipstation.com/hc/en-us/articles/360026142371-Integration-Solutions-Providers . BackerKit as API partner is confirmed [V] https://www.shipstation.com/partners/backerkit/ (read on 2026-12-10).

### 3.2 Carriers (US)

**Built-in "ShipStation Carrier Services" (ShipStation's own discounted accounts) [V]** https://www.shipstation.com/carrier-services/ (read on 2026-12-10): the page names **USPS, UPS, DHL Express, GlobalPost** and **SEKO LTL** (freight), with pickups for UPS, USPS and DHL Express, one postage balance, and "up to 84% off" retail. FedEx is not named on that page; the pricing-page menu lists FedEx among discounted carriers ("exclusive discounts from UPS, USPS, FedEx, and more"). DHL eCommerce as a built-in account is [P] only (help article inaccessible).

**Directory carriers tagged United States [V]** https://www.shipstation.com/partners/ (read on 2026-12-10; 91 US-tagged of 187 carrier entries). The directory does not distinguish built-in from bring-your-own:
- **Parcel / regional / cross-border:** Amazon Shipping, APC, Asendia, Better Trucks, CIRRO E-Commerce, DAI Post, DCL Logistics, DHL Express, ECMS, Endicia, ePost Global, FedEx, FedEx International Connect (FIC), FirstMile, Global E, GlobalPost, GLS US, Intelcom, IntelliQuick, International Bridge, Landmark Global, LaserShip, Loomis Express, LSO, Maersk E-Delivery / Maersk eCommerce, NetParcel, Newgistics, OnTrac, ParcelGuard (insurance), PostNord, Pro Carrier, Rakuten Super Logistics, SEKO / SEKO Logistics, Seller Fulfilled Prime (SFP), ShipX, SkyPostal, Stamps (Stamps.com), Swyft, Tusk Logistics, UPS, US Special Delivery, USPS, Wizmo. Also listed without a country tag: DHL eCommerce, Globegistics, Yamato.
- **LTL / freight:** A. Duie Pyle, AAA Cooper, ABF Freight, ACI Motor Freight, Averitt Express, Best Overnite Express, Central Freight Lines, Central Transport, CRH Transportation, CrossCountry Freight Solutions, Daylight Transport, Dayton Freight Lines, Dependable Highway Express, Dohrn Transfer, Double D Express, Dugan Truck Line, Estes Express Lines, Forward Air, Hercules Freight, Holland, Land Air Express, Magnum Logistics, Metropolitan Warehouse & Delivery, Midwest Motor Express, N&M Transfer, New Penn, Oak Harbor, Old Dominion, Peninsula Truck Lines, Pitt-Ohio, R+L Carriers, Reddaway, Roadrunner, SAIA, SEKO LTL, Southeastern Freight Lines, Southwestern Motor Transport, Standard Forwarding, TForce Freight, UPS Freight, US Road Freight Express, Valley Cartage, Ward Trucking, XPO Logistics, YRC Freight.
- **Channel-provided label programs [V]:** TikTok Shop shipping labels at TikTok's pre-negotiated rates (https://www.shipstation.com/partners/tiktok-shop/); "Ship with Walmart" with Walmart-negotiated USPS and FedEx rates and $100 automatic insurance (https://www.shipstation.com/partners/walmart/). Amazon Buy Shipping remains [P].
- **Not in the directory:** Veho (only a press release, https://www.shipstation.com/press/shipstation-partners-with-veho/), UniUni, Sendle (appears only in the API-product carrier docs), Pitney Bowes. Their availability inside the ShipStation app is [unverified].
- Bring-your-own parcel accounts need Standard or Premium (see 2.3).
- The help-center US carrier article (https://help.shipstation.com/hc/en-us/articles/4408953242395--Carrier-Integrations-United-States) was inaccessible; the built-in vs bring-your-own split there remains [P].

---

## 4. Gap list (explicit check)

Re-checked on 2026-12-10 against the full shipstation.com directory (484 entries) and the site sitemaps. Status = native ShipStation store integration. "Directory: yes" means a shipstation.com/partners page exists and was read [V]. "Directory: no" means absent from all 484 entries; because the help-center store list and the in-app list could not be read, "no" is strong evidence, not proof (Faire shows the directory can omit a real connector).

| Channel | Status | Source / note | Seller API for orders + tracking |
|---|---|---|---|
| Amazon (US and 7 other marketplaces) | Supported. Directory: yes [V] | https://www.shipstation.com/partners/ ; Business / MFN Prime / Vendor Central detail remains [P] | - |
| Amazon FBA / MCF | Supported as fulfillment provider. Directory: yes [V] ("Fulfillment by Amazon (FBA)", "Amazon Multi-Channel Fulfillment") | region list (US/CA/UK) remains [P] | - |
| eBay | Supported. Directory: yes [V] (US, CA, UK, AU) | https://www.shipstation.com/partners/ebay/ | - |
| Etsy | Supported. Directory: yes [V] (Etsy, Etsy UK) | https://www.shipstation.com/partners/etsy/ | - |
| Walmart Marketplace (US, CA) | Supported. Directory: yes [V]; adds "Ship with Walmart" labels | https://www.shipstation.com/partners/walmart/ ; WFS / Drop Ship Vendor detail [P] | - |
| TikTok Shop | Supported. Directory: yes [V] (US and UK); "official TikTok shipping provider", TikTok Shop labels | https://www.shipstation.com/partners/tiktok-shop/ ; 90-day re-auth and no-void details remain [P] | - |
| Temu | Supported. Directory: yes [V] (US and UK) | https://www.shipstation.com/partners/temu/ ; 90-day token detail [P] | - |
| SHEIN Marketplace | Supported. Directory: yes [V] | https://www.shipstation.com/partners/shein/ | - |
| Faire | Supported per help-article extract [P]; **Directory: no** (https://www.shipstation.com/partners/faire/ is 404). Not re-verified | https://help.shipstation.com/hc/en-us/articles/6630163838875-Faire (inaccessible) | - |
| Wayfair | Supported. Directory: yes [V] | https://www.shipstation.com/partners/wayfair/ | - |
| Michaels | Supported. Directory: yes [V]. The page says "Michaels Marketplace" on Michaels.com, tracking passed back automatically, invite/approval to sell required. MakerPlace is not mentioned | https://www.shipstation.com/partners/michaels/ | - |
| Newegg | Supported. Directory: yes [V] (Newegg, Business, Canada) | https://www.shipstation.com/partners/ | - |
| Wish, Bonanza, Reverb, Discogs | Supported. Directory: yes [V] | https://www.shipstation.com/partners/ | - |
| Mirakl marketplaces (general) | Partial. "Mirakl Connect" is in the directory [V]; the page describes Mirakl Connect generically ("sell across hundreds of marketplaces") and names Macy's only as a Mirakl customer. It does not state which retailer marketplaces deliver orders into ShipStation | https://www.shipstation.com/partners/mirakl-connect/ | Mirakl seller API: per-operator key from each retailer's portal [GK] |
| Macy's marketplace | **Gap (no native entry).** Directory: no. Reachable via Acenda (partner page names Macys.com) or possibly Mirakl Connect [unverified] | https://www.shipstation.com/partners/acenda/ | Yes (Mirakl), invite-based [GK] |
| Best Buy US marketplace | **Gap.** Directory lists Best Buy Canada only | https://www.shipstation.com/partners/ | Yes (Mirakl), approval required [3P] |
| Lowe's marketplace | **Gap.** Directory: no | same | Yes (Mirakl), invite-only [3P] |
| Target Plus | **Gap (not native).** Directory: no. Named only as a channel served by the partner Acenda ("Target Plus's #1 partner and integrator"). Community manager reply (about 1 year old): "I checked in with our development team, and Target Plus is not currently on our integration roadmap." [V] | https://www.shipstation.com/partners/acenda/ ; https://community.shipstation.com/order-source-integrations-4/target-plus-intergration-2426 (read on 2026-12-10) | Invite-only program; partner API [GK] |
| Whatnot | **Gap.** Directory: no (https://www.shipstation.com/partners/whatnot/ is 404). Community idea "Whatnot Integration" (about 1 year old, 1 upvote): a community manager wrote about a month before the read date "there has been no progress on request" and moved it from NEW to "NO STATUS" [V] | https://community.shipstation.com/ideas/whatnot-integration-5707 (read on 2026-12-10) | **Yes, see "Whatnot Seller API" below** |
| Poshmark | **Gap.** Directory: no. Community idea "Poshmark added to Shipstation" is "UNDER REVIEW", opened 8 years ago, 13 upvotes, 27 replies [V] | https://community.shipstation.com/ideas/poshmark-added-to-shipstation-5745 (read on 2026-12-10) | No official API (one 3P source); Poshmark issues its own labels [unverified] |
| Mercari | **Gap.** Directory: no | https://www.shipstation.com/partners/ | No public US seller API [GK, unverified] |
| Depop | **Gap.** Directory: no | same | Partner-only "Selling API" [3P, unverified] |
| Grailed | **Gap.** Directory: no | same | No public API found [unverified] |
| StockX | **Gap.** Directory: no (the "S" entries were fully listed this time) | same | Developer API with approval [3P, unverified] |
| Vinted | **Gap.** Directory: no | same | Vinted Pro API for allowlisted businesses [3P]; limited US relevance |
| Facebook / Instagram Shops | **Gap.** Directory: no. A ShipStation blog says ShipEngine powers label printing inside Facebook Marketplace; that is not a store integration | https://www.shipstation.com/blog/shipengine-helps-simplify-shipping-for-facebook-marketplace-and-shops/ (read on 2026-12-10) | Largely moot: Meta ended native Shops checkout in the US around Aug-Sep 2025 [3P] |
| Kickstarter | **Gap (no connector).** Directory: no; only a guest blog post on fulfilling Kickstarter orders | https://www.shipstation.com/blog/fulfilling-kickstarter-orders-with-shipstation/ | No order API [GK]; CSV backer export |
| BackerKit | Covered via partner. Directory: yes [V]: backer data synced in one click, tracking numbers sent back through BackerKit | https://www.shipstation.com/partners/backerkit/ | n/a |
| Ankorstore | **Gap.** Directory: no | https://www.shipstation.com/partners/ | Public API exists [GK, unverified] |
| Lazada / Shopee | **Gap.** Directory: no | same | Open-platform APIs, registration required [GK]; low US relevance |
| Shop app (Shopify) | Covered indirectly via Shopify [GK] | - | via Shopify Admin API |
| Chewy, Home Depot | Not native. Directory: no. Not open third-party marketplaces [GK] | - | Partner/supplier-only |
| Tundra | N/A: marketplace shut down in mid-2023 [3P] | https://resolvepay.com/blog/tundra-shut-down | - |
| Abound | Directory: no; status of the marketplace itself unconfirmed [3P] | - | Unverified |

### Whatnot Seller API (Whatnot's own documentation, [V] read on 2026-12-10)
Sources: https://developers.whatnot.com/ , /getting-started/introduction , /getting-started/authentication , /getting-started/rate-limits , /getting-started/webhooks , /api-reference/tag/shipments , /changelog .
- **What it is:** "Seller API", a REST API, base URL `https://api.whatnot.com/seller-api/rest/v2`. The older GraphQL docs moved to developers.old.whatnot.com. Changelog: "Seller API v2 is generally available" (Oct 29, 2026), "launched globally". The earlier report's "GraphQL, developer preview / private beta by application" is out of date.
- **Orders:** `GET /orders`, `GET /orders/{order_id}`, `GET /orders/{order_id}/items`, `GET /orders/{order_id}/items/{item_id}` (scope `read:orders`); `POST /orders/{order_id}/cancel` for unshipped orders (`write:orders`).
- **Shipments and tracking updates:** `GET /shipments/{shipment_id}` (`read:shipments`); `POST /shipments/add_tracking_code` (`write:shipments`) takes `carrier` (enum of supported carriers, e.g. usps, canada_post, australia_post), `tracking_code`, and 1-100 `order_item_ids`, returns 204; `POST /shipments/{shipment_id}/generate_label` requests a Whatnot label. So a third-party tool can both pull orders and push its own label's tracking.
- **Also:** products, inventory (batch set/adjust), merchandising, shows, show analytics, reports, dimension profiles.
- **Webhooks:** Standard Webhooks format; topics include `orders.created`, `orders.updated`, `shipments.created`, `shipments.label_generated`, `shipments.tracking_code_added`, `shipments.replaced`, `products.*`, `shows.*`. Subscriptions are configured per client app in the developer dashboard; there is no REST endpoint for managing them.
- **How access is granted:** (1) a seller creates a **personal access token** in the "Personal access tokens" tab of their developer dashboard (account owner only; scoped; 7/30/60/90-day, custom, or no expiry; prefix `wn_pat_tk_`); (2) apps receive **OAuth** tokens (prefix `wn_access_tk_`) when a seller installs/authorizes the app. No application or waitlist step is described for the API itself.
- **Restriction that matters for shipping tools:** customer data (`Order.buyer`, `Shipment.recipient`, destination address, documents) requires the `read:customers` scope, and webhook payloads "include customer data only if Whatnot has approved your app for access. Otherwise, those fields are null." The approval process and criteria are not documented on the pages read [unverified]. How to register an OAuth client app is likewise not described on the public pages [unverified].
- **Rate limit:** 10 requests per second per seller per connected app.

### Most credible opportunity gaps (US)
1. **Whatnot**: public GA REST API with orders, tracking write-back and webhooks; ShipStation has no integration and its community idea has no status. Open question: Whatnot's app approval for buyer address data.
2. **Target Plus, Macy's, Best Buy US, Lowe's**: no native ShipStation entries; reachable only through partners (Acenda) or, undocumented, through Mirakl Connect.
3. **Resale apps** (Poshmark, Mercari, Depop, Grailed, StockX, Vinted): unsupported; constrained by missing or partner-only APIs and platform-issued labels (API facts for these remain unverified).
4. **Friction on supported channels** (TikTok Shop and Temu re-auth, Temu missing weights, Faire token by email): still [P] only, help center inaccessible.
5. **Plan gating as a wedge** [V]: Starter ($14.99 to $174.99) has no API, no own parcel carrier accounts, no branded tracking, no returns portal, no user permissions, no Inventory Sync; the cheapest plan with these is Standard at $29.99 (50 shipments) / $149.99 (1,000) / $449.99 (10,000).
6. Automation: no automatic re-trigger on edits [P], though bulk "Reprocess Automation Rules" exists [V]; SKU criteria limited to single-line orders [P, unverified].
