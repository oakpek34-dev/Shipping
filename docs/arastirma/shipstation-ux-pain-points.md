# ShipStation user pain points and competitor strengths: input for a simpler US multi-carrier shipping SaaS

Research date: 2026-12-10 (second pass: review pages read directly). Scope: 2024-2026 material; older material is marked and excluded from counts.

## Doğrulama durumu

Verification pass on 2026-12-10. Pages were loaded with plain HTTP (Shopify) or a headless Chromium browser (everything else) and the full review text was read. No CAPTCHA or login wall was bypassed.

| Site | Access | What was read in full | In scope (2024-2026) and counted |
|---|---|---|---|
| Shopify App Store, ShipStation | Read (HTTP 200) | 4 pages of 1-2 star reviews, newest first (40 reviews, 2025-03-26 to 2026-09-18); the 3-star page (10 reviews, only 2 from 2024-2025); newest-first page 1 (10 reviews, 2026-09 to 2026-11) | 51 reviews (42 low or mid rating, 9 recent positive) |
| Trustpilot, shipstation.com | Read via browser (server answers 403 to plain clients but the page renders) | 4 pages of 1-2 star reviews (80 reviews, 2026-02-11 to 2026-12-02); 3-star page (20 reviews, 2025-01-29 to 2026-09-02); newest-first page 1 (20 reviews, 8 of them duplicates of the low-star set) | 112 unique reviews |
| Capterra, ShipStation | Read via browser | 2 pages, "most helpful" order (43 full reviews; 32 dated 2025-2026, the rest 2017-2024) | 32 reviews |
| community.shipstation.com | Read via browser. Forum has moved to a new platform; old `/t5/...` links redirect. Forum search returns 403, so threads were picked from board listings and the old report's links | 34 threads (29 from 2024-2026, 5 from about 2023). Dates on the forum are relative ("4 months ago"); months given below are approximations | 29 threads |
| shipstation.com/pricing | Read via browser | Current plan table and FAQ | used for pricing facts |
| Competitors | Read | Pirate Ship: Trustpilot, 34 unique reviews (2026-09 to 2026-12). Easyship: Trustpilot, 20 (2026-10 to 2026-12). Veeqo: Trustpilot, 20 (2026-03 to 2026-12). Shippo: Shopify App Store, 18 unique (2025-07 to 2026-11). ShippingEasy: Capterra, 25 (mostly 2018-2022, 4 from 2024-2025). Ordoro: Capterra, 25 (mostly 2013-2022, 1 from 2025) | see section 3 |
| **G2** | **Inaccessible** | Browser gets HTTP 403 with an empty page; the fetch tool cannot resolve the host | none. All G2 statements from the earlier version are unverified and were removed or marked |
| **Reddit** | **Inaccessible** | old.reddit.com redirects to a login wall; www.reddit.com shows "blocked by network security"; `.json` endpoints return 403; the fetch tool refuses reddit.com; web search surfaced no Reddit threads | none. No r/ecommerce, r/shopify, r/EtsySellers, r/smallbusiness, r/Flipping or r/FulfillmentByAmazon thread was read |
| Two forum threads from the earlier version | Not found | "The worst Price Increase I have ever experienced" and "Feedback: ShipStation Connect printing defaults" now redirect to the forum home page; "Automation Rules based on line items" returns Access Denied | claims sourced only to these were removed |

Totals: 224 in-scope ShipStation reviews/threads read; 183 of them contain at least one complaint and were coded by theme (one item can carry several themes). Shopify and Trustpilot samples were deliberately filtered to low ratings, so counts show **what unhappy users complain about**, not how common unhappiness is. Aggregates seen on the pages: Shopify 4.3 (72% five-star, 18% one-star); Trustpilot 3.5 from 741 reviews; Capterra 4.6 from 974 (ease of use 4.5, customer service 4.3).

Raw page text and the theme coding are in `/tmp/claude-0/s/614410779937/scratchpad/research/verify/` (temporary).

## 0. How to read this report

- **[R]** = read directly on the page in this pass. **[3P]** = third-party blog/aggregator claim, still unverified. **[I]** = my inference.
- Examples are paraphrases. No usernames. Do not present them as quotes.
- Source keys used below:
  - **SH-n** = Shopify 1-2 star list, page n: https://apps.shopify.com/shipstation/reviews?ratings%5B%5D=1&ratings%5B%5D=2&sort_by=newest&page=n
  - **TP-n** = Trustpilot 1-2 star list, page n: https://www.trustpilot.com/review/shipstation.com?sort=recency&stars=1&stars=2&page=n
  - **TP3** = Trustpilot 3-star list: https://www.trustpilot.com/review/shipstation.com?sort=recency&stars=3
  - **CAP-n** = Capterra page n: https://www.capterra.com/p/155621/ShipStation/reviews/?page=n
  - Forum threads are given as full URLs.
- Counts are "number of distinct in-scope reviews/threads that mention the theme" out of the 183 coded. Coding was done by one reader in one pass; treat numbers as plus or minus a few.

---

## 1. ShipStation pain points, ranked by number of reviews/threads read

| # | Theme | Count | Shopify | Trustpilot | Capterra | Forum |
|---|---|---|---|---|---|---|
| 1 | Support unreachable or ineffective | 90 | 18 | 53 | 6 | 13 |
| 2 | Billing: carrier adjustments, cancellation, refunds, wallet, duplicate charges | 54 | 12 | 38 | 2 | 2 |
| 3 | Pricing, price increases, feature paywalls | 31 | 6 | 14 | 6 | 5 |
| 4 | UI complexity, clutter, "new version" | 24 | 3 | 10 | 8 | 3 |
| 5 | Known bugs left unfixed for weeks or months | 23 | 5 | 13 | 1 | 4 |
| 6 | Order sync failures, stuck imports, outages | 18 | 6 | 8 | 0 | 4 |
| 7 | Login, lockouts, account suspension, security friction | 13 | 6 | 2 | 2 | 3 |
| 8 | Printing and ShipStation Connect | 12 | 2 | 6 | 0 | 4 |
| 9 | Carrier connection and coverage problems | 10 | 5 | 4 | 1 | 0 |
| 9 | International: customs documents, duties (DDP), AES | 10 | 6 | 3 | 1 | 0 |
| 11 | Onboarding and setup friction | 6 | 3 | 2 | 1 | 0 |
| 12 | Claims and insurance handling | 5 | 0 | 5 | 0 | 0 |
| 12 | Silent default changes and upsell prompts | 5 | 1 | 1 | 0 | 3 |
| 12 | Reporting gaps | 5 | 0 | 3 | 0 | 2 |
| 15 | Batch, combine, split, multi-package | 4 | 1 | 1 | 0 | 2 |
| 16 | Speed | 3 | 0 | 1 | 2 | 0 |
| 16 | Inventory | 3 | 0 | 0 | 3 | 0 |
| 16 | Unwanted sales calls | 3 | 0 | 3 | 0 | 0 |
| 19 | Automation rules | 2 | 0 | 0 | 0 | 2 |
| 19 | Mobile app | 2 | 0 | 0 | 0 | 2 |

### 1. Support unreachable or ineffective (90)

The dominant complaint, and usually attached to another problem: something breaks, then nobody resolves it.

- A premium-plan user describes a repeating cycle: issue reported with evidence, "escalated", no ETA, no owner, replies that read as AI-generated; some issues take months or are never fixed. [R] https://community.shipstation.com/shipstation-features-3/shipstation-support-has-become-nearly-unusable-even-on-a-premium-plan-6232 (about Oct 2026)
- A ticket escalated to senior support got no update for over three weeks; chat agents said they cannot act on escalated tickets. [R] TP-4, 2026-03-16
- Each chat reply took 13-24 minutes, so one conversation consumed a day and ended with help-article text. [R] SH-3, 2025-10-10
- Also read: no phone support any more and chat staffed at a lower level (TP-3, 2026-06-04); a user had to ask the AI assistant about ten times to reach a person (TP-2, 2026-07-30); support chat disabled and the cases link dead (forum, about Jun 2026, https://community.shipstation.com/shipstation-features-3/support-chat-is-shipstation-is-disabled-again-6060); cases created by the AI bot vanish from the case list (forum, about Aug 2026, https://community.shipstation.com/order-source-integrations-4/shopify-stuck-for-3-weeks-is-support-gone-6166).
- Counterpoint [R]: 14 of the 20 newest Trustpilot reviews (2026-11-12 to 2026-12-09) and all 9 other reviews on Shopify's newest page are positive; most of these (6 of the 9 on Shopify) praise a named onboarding or support person. One 4-star review notes a chat wait of over an hour (2026-11-19). The pricing page states Starter has email and chat only; phone support starts at Standard. [I] Human help at onboarding is good; help after something breaks is where reviews turn negative.

### 2. Billing: adjustments, cancellation, refunds, wallet (54)

Sub-counts (approximate): carrier adjustments 16; cancellation or charges after cancelling 10; duplicate or unexplained charges, wallet balance and refund problems about 28.

- Adjustments: a long-time user asked about a $103 charge shown as a "Purchase"; support could not name the shipment, adjustment ID, measured dimensions or breakdown. [R] TP-2, 2026-08-04. Another lost over half the account balance to adjustments that were not communicated or visible on the dashboard. [R] TP-4, 2026-03-19. A forum user says adjustment lists cannot be exported and must be copied by hand into a spreadsheet. [R] https://community.shipstation.com/shipstation-features-3/we-are-suddenly-receiving-adjustments-from-ups-for-incorrect-carton-dimensions-dim-6289 (about Nov 2026)
- Late adjustments: charged for a shipment from six months earlier, then told it was past the dispute window. [R] SH-3, 2025-12-04. A -$117 adjustment appeared two months after shipping. [R] TP-4, 2026-03-13
- Cancellation: only the admin user sees the cancel option, phone unanswered, chat is a bot, and the cancellation was processed after the renewal charge. [R] TP-1, 2026-10-05. Cancelling online returned an error; refund refused because the cancel was "late". [R] TP-4, 2026-04-25. Charged for a non-existent account after cancelling. [R] SH-2, 2026-02-28
- Duplicate charges and wallet: a $550 top-up was charged three times. [R] SH-3, 2025-10-06. Charged $250 (three times) for a label that never printed, called a "ghost label". [R] TP-2, 2026-08-09. Minimum wallet top-up larger than the label needed, hard to get the remainder back. [R] SH-4, 2025-06-03
- Vendor position [R]: community manager replies say these charges are post-delivery carrier adjustments passed through. https://community.shipstation.com/shipstation-features-3/misleading-ups-pricing-6262 (about Oct 2026)

### 3. Pricing, price increases and paywalls (31)

Facts read first-hand:
- Current plans at 50 shipments/month: Starter $14.99 (3 users, email support), Standard $29.99 (10 users; adds combine and auto-split, bringing your own carrier accounts, Shipping API, phone support), Premium $349.99. FAQ: no fee to connect carriers, but plans registered before 2025-07-08 "may incur additional fees". [R] https://www.shipstation.com/pricing/ (read 2026-12-10)
- May 2025: API access moved to Gold and above. Users report $19.99 to $139.99, $49.99 to $119.99, and "nearly triple", with about a month's notice and copy-paste support replies. [R] https://community.shipstation.com/shipstation-features-3/shipstation-tripling-fees-starting-may-25-1869 , https://community.shipstation.com/shipstation-features-3/shipstation-s-announcement-of-policy-changes-api-super-disappointing-1892 (2025)
- Fee for using your own carrier account on legacy plans: $5 Starter, $20 Bronze, $30 Silver, $40 Gold, $60 Platinum, $95 Enterprise, per a support answer relayed in the forum. [R, about 2023, outside the count] https://community.shipstation.com/shipstation-features-3/extra-20-month-to-add-fedex-to-my-list-of-carrier-accounts-862

Examples:
- Costs went from about $500 to $2,100 a year through carrier fees, API fees and user fees; moving to Shippo. [R] TP-2, 2026-08-19
- Features moved to the premium tier over four years; the new structure takes them from $90 to over $500 a month; migrating after more than a million shipments. [R] TP-3, 2026-04-29
- Combine orders is no longer in Starter; a seasonal plant seller with no use for other Standard features is leaving after almost ten years. The community manager confirmed the gating and offered a manual copy-the-tracking-number workaround. [R] https://community.shipstation.com/shipstation-features-3/combine-orders-now-a-standard-feature-6191 (about Sep-Nov 2026)
- Also read: rate shopping not on the base plan, so the reviewer switched (CAP-1, 2025-07-14); label rates higher than Shopify's or USPS Click-N-Ship (TP3, 2025-05-10; TP-1, 2026-09-21); packing-slip fields moved behind a higher tier after a forced plan change (TP-4, 2026-04-16).
- Destinations named by leavers [R]: EasyPost, Shippo, Easyship, Pirate Ship, ShipRush, Veeqo. https://community.shipstation.com/shipstation-features-3/who-to-ditch-shipstation-for-now-that-fees-are-tripling-1899 (2025); SH-4, 2025-08-05
- Still unverified [3P]: the "eight legacy plans replaced" detail and the $59.99 to $149.99 example at 1,000 shipments.

### 4. UI complexity and the "new version" (24)

- The interface changed, is less user-friendly, and making labels takes longer. [R] TP-2, 2026-08-17. "Version 3" called unusable by a long-time user. [R] TP-1, 2026-10-22
- Features buried behind menus; advanced tools need non-intuitive setup; complicated when first learning with multiple stores or carriers. [R] CAP-2, 2026-05-05. Multiple clicks to reach things. [R] CAP-1, 2026-11-13
- Creating a single manual shipment not tied to a store is too hard. [R] TP3, 2025-10-24; similar on TP3, 2025-02-10 and CAP-2, 2026-01-09 (quick labels "a little clunky")
- Easy-to-misclick buttons next to the ones users need ("save by using this other method", "Flag Address"). [R] https://community.shipstation.com/shipstation-features-3/another-button-to-try-not-to-click-6064 (about Jun 2026)
- Counterpoint [R]: several positive reviews call label creation a one- or two-click job (Trustpilot, 2026-12-08), and one 1-star review says the label dashboard is fast and easy "when it functions" (TP-2, 2026-07-13).

### 5. Known bugs left unfixed (23)

- An integration double-counts tax on every order and corrupts accounting data; reported August 2025, unresolved nine months later. [R] TP-4, 2026-04-24 (same case on CAP-1, 2026-04-28)
- Shopify shipping-notification emails stopped being triggered because of a wrong field in the API call; root cause supplied by the customer; unfixed for weeks. [R] TP-3, 2026-07-09
- Missing product images blocked volume shipping; told it is a known issue and fixes ship on two-week cycles. [R] TP-4, 2026-04-16
- Every Shopify line item shows a stray "fulfillment_status: unfulfilled" option for about a year. [R] https://community.shipstation.com/order-source-integrations-4/fix-fulfillment-status-bug-in-shopify-sync-6231 (about Oct 2026)

### 6. Order sync failures, stuck imports, outages (18)

- The orders page does not pick up new orders for roughly 4-6 hours; store status must be refreshed manually and takes 30+ seconds. [R] SH-1, 2026-09-18
- Order updates and location changes made in Shopify are not synced, leading to double shipments and unpaid orders going out (a $550 order cited). [R] SH-1, 2026-09-15
- Sync stops with no alert; the merchant finds out the next day. [R] SH-3, 2025-10-28
- Stores stuck: BigCommerce import stuck for three days; two Shopify stores stuck for three weeks; a full day of Shopify orders not importing with nothing on the status page. [R] https://community.shipstation.com/shipstation-features-3/bigcommerce-connected-store-stuck-all-day-6143 , https://community.shipstation.com/order-source-integrations-4/shopify-stuck-for-3-weeks-is-support-gone-6166 , https://community.shipstation.com/order-source-integrations-4/shopify-integration-not-importing-orders-6291 (about Aug-Nov 2026)
- Status page lag: an outage was not shown until the user phoned. [R] TP3, 2026-08-21. A decade-long customer mentions the service going down for 3+ days. [R] SH-2, 2026-04-21
- Ship-from location no longer written back to Shopify after a September update. [R] https://community.shipstation.com/order-source-integrations-4/shipstation-shopify-integration-broken-5978 (about Apr 2026)
- Tracking not updating in Amazon Seller Central for six weeks. [R] TP-1, 2026-11-24
- Unverified [3P]: the dated 2026 outage timeline (April 8 and 14, etc.) from status-tracker blogs. The earlier version's "40+ minutes" and "working as intended" items were not found on the pages read.

### 7. Login, lockouts, suspension, security friction (13) - new theme

- Periodic account lockouts ("unknown error", then "account locked") stop hundreds of orders until support restores access; leaving after ten years. [R] SH-4, 2025-05-23
- Has to log in about five times every morning, for months. [R] https://community.shipstation.com/shipstation-features-3/always-being-logged-out-6114 (about Jul 2026)
- Mobile app requires a browser login first and often still fails or blocks the account; several users say they are looking for another platform; staff said in-app MFA was being built. [R] https://community.shipstation.com/shipstation-features-3/mobile-app-disaster-1873 , https://community.shipstation.com/shipstation-features-3/you-broke-the-mobil-app-1891 (2025)
- Also read: wrong password leads to a lockout with money stuck in the account (TP-3, 2026-05-26); accounts closed "for security reasons" with no explanation (SH-2, 2026-02-17; SH-4, 2025-06-26); login harder than a bank (CAP-1, 2025-05-30).

### 8. Printing and ShipStation Connect (12)

- Connect must be refreshed daily after a few minutes of inactivity and re-logged weekly. [R] SH-1, 2026-09-18. Must reconnect at least once a day and re-enter shipping settings after a shutdown. [R] TP3, 2026-07-02
- Batches printed through Connect pause between labels; the downloaded PDF prints continuously. [R] https://community.shipstation.com/shipstation-features-3/shipstation-connect-issue-6219 (about Sep 2026)
- Sometimes a label silently does not print and the alert is too easy to miss. [R] TP3, 2026-09-02
- Also read: "Printing Error - problem downloading the document" from March 2024 with several users affected for a week (https://community.shipstation.com/shipstation-features-3/label-printer-is-still-not-printing-printing-error-1286); Connect not starting, not finding the printer, printing tiny labels (https://community.shipstation.com/shipstation-features-3/shipstation-connect-not-working-2122 , 2025); bulk label printing broke for ten days (SH-4, 2025-03-26); support claimed a low-cost printer was incompatible and steered to $200-380 models, though it worked (TP-3, 2026-05-26).
- Older background (about 2023, outside the count): printer assignments lost daily, confirmed by several users; staff tie it to sleep mode. [R] https://community.shipstation.com/shipstation-features-3/shipstation-connect-unstable-774
- Removed: the "wireless and Rollo printers not supported" staff statement (not re-read).

### 9. Carrier connection and coverage (10)

- A carrier account can look connected while failing to authenticate, rate or label; the reviewer reports hundreds of hours lost on recurring re-authentication. [R] TP-1, 2026-09-04
- Default UPS account greyed out for three weeks with no fix. [R] SH-2, 2026-02-03
- Carrier apps disconnect on their own and must be reconnected constantly. [R] CAP-1, 2025-05-30
- Also: Canada Post manifests broken for six weeks (Shopify 3-star, 2025-08-15); international FedEx integration down 3.5 weeks (TP-3, 2026-06-12).

### 9. International: customs documents and duties (10) - new theme

- No way to attach USMCA/CUSMA or Section 232 forms or name your own broker. [R] SH-2, 2026-04-29; SH-3, 2025-11-18
- A default was changed so the shipper pays duties and taxes; nobody was notified for 19 days. [R] SH-3, 2025-11-24. Back-charged $500 in duties although the option was unchecked. [R] SH-2, 2026-03-02
- DDP guarantee terms changed without notice; nearly $1,000 billed for shipments delivered 12 weeks earlier. [R] SH-2, 2026-02-17
- Also: no option for the carrier to file AES (TP-2, 2026-08-22); no bulk update of customs forms (CAP-1, 2026-11-12).

### 11. Onboarding and setup friction (6)

- A month spent trying to set up; "overly complex, unintuitive"; billed anyway. [R] SH-2, 2026-01-03
- Needed multiple calls and tutorials; a small seller judged it not worth the time. [R] SH-4, 2025-06-02
- Subscribed hoping for a setup call-back that never came. [R] TP-1, 2026-09-16
- Counterpoint [R]: the newest positive reviews are mostly about guided onboarding calls; one says the software is "pretty deep", so a live person sped setup up (Shopify, 2026-09-17). [I] The product does not self-explain.

### 12. Claims and insurance handling (5)

- Carrier says only the label purchaser (ShipStation) can request the refund; ShipStation would not. [R] TP-3, 2026-07-10
- Insurance provider switched without notice of exclusions; 275 insured packages turned out uninsurable. [R] TP-3, 2026-06-12
- No process for tracking claims; never paid on any claim. [R] TP3, 2025-05-14

### 12. Silent default changes and upsell prompts (5) - new theme

- Insurance switched on for all orders by default without the user's knowledge. [R] TP-1, 2026-11-30
- An insurance prompt on every shipment that cannot be disabled; another user calls it a dark pattern; the community manager confirmed there is no setting. [R] https://community.shipstation.com/shipstation-features-3/how-do-i-get-rid-of-this-insurance-request-on-every-shipment-make-it-stop-6126 (about Aug 2026)
- A yellow warning icon on every uninsured order; a user training a new employee has to explain which warnings are real. [R] https://community.shipstation.com/shipstation-features-3/upset-with-new-warnings-on-insurance-6010 (about Apr 2026)

### 12. Reporting gaps (5)

- Monthly numbers require merging several reports. [R] TP3, 2025-04-16
- Request for a transaction-history export with tax breakdown. [R] https://community.shipstation.com/shipstation-features-3/export-transaction-history-with-cost-breakdown-6332 (Dec 2026)
- No receipt showing shipping cost; hard to reconcile each transaction. [R] TP3, 2025-02-10 and 2025-01-30

### 15-19. Low-count themes

- **Batch, combine, split, multi-package (4)**: combine/split paywalled (above); the API wipes the remaining quantity after a partial shipment (TP-1, 2026-11-19); the new multi-package screen does not print which item goes in which box unless a specific template is used (https://community.shipstation.com/shipstation-features-3/multi-package-shipments-breakdown-is-missing-from-the-packing-slip-how-to-know-what-goes-where-6293 , about Nov 2026). [R]
- **Speed (3)**: labels sometimes take very long to process (CAP-1, 2025-04-07); heavy on low-spec workstations (CAP-2, 2026-04-06); "slow, clunky" (TP-2, 2026-07-20). [R] The 2023 "slow since update" threads are outside the window.
- **Inventory (3)**: inventory never accurate (CAP-1, 2025-01-20); SKUs cannot be edited after saving (CAP-2, 2026-02-19). [R]
- **Unwanted sales calls (3)**: repeated calls after signing up or after asking to stop (TP-1, 2026-11-23, 2026-10-10, 2026-10-07). [R]
- **Automation rules (2)**: a rule fails with "product default did not apply due to multi-qty/multi-sku order" and nobody at support can explain it (https://community.shipstation.com/shipstation-features-3/automation-rules-not-working-6082 , about Jul 2026); tag changes do not trigger rules (https://community.shipstation.com/shipstation-features-3/automation-rules-live-updates-via-tags-1381 , 2024). [R] The AND/OR and line-item limits from the earlier version were not re-verified.
- **Mobile app (2 threads, 20 replies)**: see theme 7. [R] App-store ratings were not re-checked.

---

## 2. What users say ShipStation does well (must match)

All [R] unless marked.

- **All channels in one place** with labels in one or two clicks (Trustpilot 5-star, 2026-12-08, 2026-11-30, 2026-05-06).
- **Human-guided onboarding** by a named specialist: the main subject of recent positive reviews on Trustpilot and Shopify (2026-09 to 2026-12).
- **Label workflow is fast when the back end works** (TP-2, 2026-07-13); "cut our shipping time by a lot" (SH-2, 2026-04-29).
- **Find an order by scanning a product barcode**: one merchant says no other tool offered it (SH-1, 2026-09-15).
- **Good for using your own carrier accounts** such as Royal Mail (SH-1, 2026-06-19).
- **Rate comparison** praised by a user migrating from ShippingEasy (forum, about 2023).
- **Breadth**: accurate cost references, detailed tracking, API for order integration (CAP-1, 2026-04-03 and 2026-11-20).
- Recurring framing across low-star reviews: good software, let down by sync, billing and support.

---

## 3. Competitors (one review source each, read directly)

| Product | Source read | What users praise about ease of use | Main complaint in the reviews read |
|---|---|---|---|
| **Pirate Ship** | Trustpilot, 34 reviews, 2026-09 to 2026-12 https://www.trustpilot.com/review/pirateship.com?sort=recency | Website called extremely user-friendly; account creation and first label "step by step"; low prices; support by chat praised | When a carrier problem occurs: post-shipment adjustment charges (one claims $1,875 on a $145 label), lost or late UPS packages where the carrier sends the user back to Pirate Ship, and nobody to phone. Also an identity-verification hold during peak season. **Correction:** the earlier version listed feature scope as the main complaint; in reviews read it is adjustments and claims |
| **Shippo** | Shopify App Store, 18 reviews, 2025-07 to 2026-11 https://apps.shopify.com/shippo/reviews?sort_by=newest | Easy to navigate, a few clicks per shipment, rate comparison; fits one-person shops | Support is AI-first and slow; cannot handle order changes or anything beyond simple shipments; hidden fees; insurance claims near-impossible; customs data not pulled from products |
| **Veeqo** | Trustpilot, 20 reviews, 2026-03 to 2026-12 https://www.trustpilot.com/review/www.veeqo.com?sort=recency | Free; helped a small eBay seller scale (one 4-star review) | Hard-to-dispute UPS chargebacks and billing surprises; inventory sync stops; outsourced support loops; forced logout every 48 hours with MFA; accounts closed pending document reviews; "cumbersome, confusing, buggy" |
| **ShippingEasy** | Capterra, 25 reviews (4.8 from 1,133; ease 4.7; service 4.9); mostly 2018-2022 https://www.capterra.com/p/128334/ShippingEasy/reviews/ | Intuitive UI, little learning curve, easy setup, strong support; one reviewer found ShipStation "super confusing" by comparison | 2025 reviews: no seven-day live support; security checks pausing the account; one left for Veeqo. Evidence is old |
| **Ordoro** | Capterra, 25 reviews (4.7 from 79; ease 4.6; service 4.8); mostly 2013-2022 https://www.capterra.com/p/132074/ordoro/reviews/ | Simple to use, easy setup, responsive human support, good kitting and inventory | Very little: one 2024 review alleges 26 months of overbilling with a partial refund; missing lot tracking. Evidence is thin and old |
| **Easyship** | Trustpilot, 20 reviews, 2026-10 to 2026-12 https://www.trustpilot.com/review/www.easyship.com?sort=recency | Good international rates; one 5-star praises the account manager | 18 of 20 are 1-star: post-shipment adjustments and duty charges, support taking weeks, accounts locked for verification during Black Friday week, failed pickups, slow refunds |

Not re-verified in this pass (kept only as pointers): ShipHero, ShipWorks, Sendcloud, and all competitor pricing figures. [3P]

Cross-competitor patterns [I]:
1. **Carrier adjustments and claims hurt every reseller of carrier labels**, including the best-loved one. Whoever makes adjustments explainable and claims owned has a real differentiator.
2. **Account holds and aggressive security** (lockouts, forced logouts, verification freezes) appear at ShipStation, Veeqo, Easyship, Pirate Ship and ShippingEasy. It is a category problem.
3. Products praised for ease (Pirate Ship, ShippingEasy, Ordoro) pair a simple UI with a reachable human.
4. Free does not buy forgiveness (Veeqo).

---

## 4. UX/product opportunities, revised and ordered by evidence

All opportunity statements are my inference [I]; evidence refers to section 1 counts.

1. **Support as a product promise.** A human reachable in chat on every paid plan, published response times, and a ticket page that shows owner, status and next update date, so "escalated" is never a black hole. Evidence: theme 1 (90).
2. **Adjustment ledger.** Every carrier adjustment tied to its shipment with entered vs carrier-measured weight and dimensions, reason, date, and one-click dispute; notify when it posts; exportable. Evidence: theme 2 (16 adjustment items); same complaint at Pirate Ship, Veeqo, Easyship.
3. **Prevent adjustments up front.** Scale integration, saved package presets, dimensional-weight and surcharge warnings (residential, delivery area) before purchase. Evidence: theme 2; vendor replies.
4. **Clean money handling.** Self-serve cancel visible to the account owner with instant confirmation; no charges after cancel; pay-per-label or exact-amount top-ups; idempotent charges; automatic refund of unused balance; instant credit for voided labels. Evidence: theme 2 (cancellation 10, wallet/duplicate about 28).
5. **Flat, public pricing with the basics included.** Own carrier accounts, API, combine/split and rate shopping on every paid plan; a 12-month price lock and 90-day notice. Evidence: theme 3 (31).
6. **No silent changes that cost money, no upsell dressed as a warning.** Any default that affects cost (insurance, duties payer) changes only with explicit consent and appears in a change log; optional add-ons can be switched off permanently. Evidence: themes "silent defaults" (5) and international (10).
7. **Visible, self-healing sync.** Per-store last-synced time, an alert when sync stalls, per-order refresh, explicit handling of post-import edits (address, items, location, payment status) with a "changed in store" banner, and an honest status page with in-app incident banners. Evidence: theme 6 (18).
8. **Login that never blocks shipping.** Long-lived sessions on trusted devices, MFA inside the mobile app, self-serve unlock, and a stated reason plus data export when an account is restricted. Evidence: theme 7 (13).
9. **Carrier connection health.** A status light per carrier account with a test call, a clear re-authentication prompt, and a fallback to platform rates when a connection is down. Evidence: theme 9 (10).
10. **Printing without a fragile helper.** Browser or system printing first with remembered per-document printers; if an agent is needed, make it auto-reconnecting; a loud "label did not print" alert and a reprint queue; support cheap thermal printers. Evidence: theme 8 (12). Note: silent browser printing has technical limits and needs a feasibility spike.
11. **Simple default screen and a quick single-label path.** Orders to ship, buy, print; advanced features opt-in; a one-off label from anywhere without a store. Evidence: theme 4 (24).
12. **Self-explaining onboarding.** First label in minutes without a call (OAuth store connect, built-in discounted rates, guided first label), with an optional human session. Evidence: theme 11 (6) and the onboarding praise.
13. **International shipping done properly.** Attach customs documents (USMCA, Section 232), choose the broker, explicit per-shipment duties payer with a cost preview, AES/ITN handling, bulk edit of customs lines. Evidence: international theme (10).
14. **Public known-issues board.** Confirmed bugs listed with status and a target date; customers can subscribe. Evidence: theme 5 (23).
15. **Owned claims.** File and track carrier and insurance claims inside the app, with insurability checked before the premium is charged. Evidence: claims theme (5); Pirate Ship and Shippo complaints.
16. **ShipStation importer** for stores, products, presets and rules. Evidence: leavers naming alternatives in theme 3.
17. **Finance-ready exports.** Transactions with cost and tax breakdown, adjustments, per-order shipping cost, receipts. Evidence: reporting (5).
18. **Combine, split and multi-package as standard**, with packing slips that show which item goes in which box and partial shipments that keep the remainder open. Evidence: batch theme (4).
19. **Explainable automation.** A "why did this rule not apply" trace per order, rules that can re-run on tag changes, dry-run on real orders. Evidence: automation (2); thin.
20. **Performance budget.** Fast grid and label creation on modest hardware. Evidence: speed (3); thin for 2025-2026.
21. **No sales calls without opt-in.** Evidence: 3 reviews.
22. **Mobile app with normal sign-in**, scan and label purchase. Evidence: 2 threads with about 20 replies (2025).

---

## 5. What changed versus the first version

- **Ranking**: support (90) and billing (54) now rank above pricing (31). The first version put pricing first on impression.
- **New themes** the snippet-based pass missed: login/lockout/account suspension (13), international documents and duties (10), carrier connection health (10), unfixed known bugs (23), silent default changes and upsell prompts (5), claims handling (5), unwanted sales calls (3).
- **Demoted**: speed (3), automation rules (2), batch/combine (4), inventory (3), mobile (2 threads). Their earlier evidence was mostly 2021-2024 forum threads.
- **Corrected facts**: Trustpilot is 3.5 from 741 reviews (was "3.0-3.4, about 644"); Capterra 4.6 from 974; Shopify 4.3 with 18% one-star. Sync delay evidence is "4-6 hours" (2026-09-18), not "40+ minutes". The own-carrier fee thread dates from about 2023 and the fee is tiered $5-$95 by plan. Current plan prices and the Standard-tier gating are confirmed on the pricing page.
- **Removed or downgraded**: all G2-sourced statements; Google Play and App Store ratings (not re-checked); the "working as intended" and vendor-acknowledgement claims; the Rollo/wireless statement; claims sourced to the two forum threads that no longer resolve; the third-party outage timeline stays [3P].
- **Competitors**: Pirate Ship's main complaint is adjustments and claims, not missing features. ShipHero, ShipWorks and Sendcloud were not re-verified.

## 6. Read directly vs inferred, and remaining gaps

**Read directly [R]:** everything in section 1 with a source key or forum URL; the pricing table; section 2; section 3 table.

**Still third-party [3P]:** July 2025 "eight legacy plans" detail and the $59.99 to $149.99 example; the dated 2026 outage list; competitor pricing.

**My inference [I]:** theme coding and therefore the counts' exact values; cross-competitor patterns; all opportunities; the reading that onboarding depends on human help.

**Gaps:**
- Reddit and G2 remain unread. Reddit is likely the richest source of switching stories; it needs a logged-in manual review.
- The sample is weighted to low-star reviews by design; it cannot say what share of all users hit each problem.
- Forum dates are relative; months are approximate.
- Capterra was read in "most helpful" order, not newest.
- Automation, speed, inventory and mobile have thin 2025-2026 evidence; do not over-invest on the strength of this report alone.
