# RENTZA — Project Memory & Architecture Log
*Last Updated: 13 November 2026, 02:05 AM IST*
*Purpose: Persistent record of client requirements, investor round preparation, architectural decisions, completed work, and action items.*

---

## 1. Project Overview & Platform Identity
**RENTZA** is an integrated dual-marketplace web application operating across prime micro-markets of **Pune & Mumbai**:
1. **Bespoke Wedding & Event Rentals:** German clear-span marquee tents, banquet furniture, ambient crystal chandeliers, sound, and commercial catering with guaranteed 15-minute digital quotations.
2. **Luxury Residential Living & Direct Leasing:** Curated furnished 1/2/3 BHK flats, penthouses, and serviced co-living suites with direct landlord connect, verified concierge tours, and sustainable 2%–3% tenant wallet cashbacks.
3. **Rent-to-Buy (Lease-to-Own) Program:** Proprietary equity accumulation allowing tenants to convert their monthly rent into a legally registered home purchase down payment corpus held in locked escrow for 1 year.

---

## 2. Investor Round Preparation & Realized Unit Economics

### A. Realistic 2% to 3% Property Cashback Economics
* **Context:** High double-digit cashback claims (15%–30%) undermined investor credibility regarding sustainable unit economics and burn rates.
* **Standard:** Standardized property cashback strictly between **2.0% and 3.0%** across:
  * Database schema: Modified `Properties` and `PropertyLeases` tables to `DECIMAL(5, 2)` with `2.50` default.
  * Static datasets & UI: Synchronized `propertiesData.js`, `Home.jsx`, `Properties.jsx`, `PropertyDetails.jsx`, `AdminPropertyForm.jsx`, and `UserVisits.jsx`.
  * Live examples:
    - Worli 3 BHK (₹1,45,000/mo) &rarr; **2.5% = ₹3,625**
    - Bandra Sea View (₹68,000/mo) &rarr; **2.0% = ₹1,360**
    - Powai Lake View (₹72,000/mo) &rarr; **3.0% = ₹2,160**
    - Hinjawadi Executive (₹19,500/mo) &rarr; **3.0% = ₹585**
* **Distinction:** **Rent-to-Buy** 20% equity accumulation is an **Escrow Down Payment Credit** (retained towards final asset purchase buyout), not a discount expense.

### B. Rich Investor-Grade Enterprise Dataset (`seed-data.js`)
* **10 Verified Accounts:** Admins, Corporate Event Planners, High-Net-Worth Residents, Staff Specialists, and Verified Vendors.
* **12 High-Profile Event Bookings:** Aditya Birla Capital Leadership Summit (₹1.45L), Poonawalla Stables & Charity Gala (₹2.10L), Mehra-Kapoor Sangeet (₹1.85L), Tata Consultancy Services Tech Day (₹92k), Godrej Properties Launch (₹2.40L), Zomato Live Festival (₹1.65L), etc.
* **6 Luxury Leases:** Active registered leases generating steady recurring monthly rent roll across Mumbai & Pune.
* **6 Enterprise Quotations:** High-conversion pipeline from Reliance Retail, Veritas, and wedding planners.
* **7 Concierge Property Visits:** Scheduled, confirmed, and completed tours with assigned local area concierges.

### C. Executive Command Center (`/admin`)
* **6 Top-Level Investor KPIs:**
  - **Annualized Platform GMV:** ₹69.43 Lakhs
  - **Net Platform Revenue:** ₹2.93 Lakhs (~20% blended take rate)
  - **Residential MRR:** ₹4.60 Lakhs/month
  - **Event Rental Volume:** ₹14.23 Lakhs
  - **Escrow Reserves Held in Trust:** ₹12.23 Lakhs
  - **Resident Cashback Tier:** 2.5% Avg Verified Proptech Tier
* **Compounding Growth Trajectory AreaChart:** 7-Month revenue ramp from May 2026 to Nov 2026.
* **Market Breakdown Panels:**
  - Geographic Split: Mumbai (64%) vs Pune (36%)
  - Vertical Split: Event Rentals (58%) vs Residential Leases (42%)
* **Dual Operational Pipelines:** Interactive tabs between **Active Event Orders** and **Concierge Property Tours** with one-click **Order Inventory Inspection Modal**.

---

## 3. Platform Policies & Completed UX Polishing

### A. Zero Native Alerts & Smooth Glass Modals
* Pinned headers, sleek dismiss, custom translucent scrollbars, and accessible keyboard shortcuts.

### B. Complete Removal of "Society Gate Pass"
* All legacy gate pass codes (`RNZ-PASS-...`) removed in favor of **Assigned Concierge Executives** with direct Call and WhatsApp channels.

### C. Complete Removal of "0 Brokerage"
* Zero matches across the entire codebase. Replaced with premium proptech language: *"Direct Leasing"*, *"Verified Residences"*, and *"Transparent Pricing"*.

### D. Live Staff Dropdowns & One-Time Member Assignment
* The visit confirmation modal in `AdminProperties.jsx` dynamically loads active staff from `/api/users` with 1-click pills and supports an optional `+ One-Time Member` toggle for assigning temporary escorts.

### E. Authentication Gate on Property Tours
* Guests visiting `PropertyDetails.jsx` are guided through a clear **Sign In to Schedule Visit** callout, preserving destination redirect on login.

---

## 4. Key Files & Components

| Component / File | Purpose & Implemented Capabilities |
| :--- | :--- |
| **`frontend/src/pages/admin/AdminDashboard.jsx`** | Executive Command Center with 6 Investor KPIs, Recharts Growth AreaChart, Hub splits, and toggleable operational pipeline. |
| **`backend/controllers/statsController.js`** | Enterprise analytics aggregation calculating GMV, MRR, Take Rate, and Escrow Reserves. |
| **`backend/seed-data.js`** | Investor dataset seeder with upsert logic for users, properties, inventory, orders, leases, quotes, and tours. |
| **`frontend/src/pages/PropertyDetails.jsx`** | Direct leasing & Rent-to-Buy selector, 2%–3% verified cashback calculation, and auth gate. |
| **`frontend/src/services/propertyService.js`** | Client service with automated cache-flush logic to guarantee fresh 2%–3% numbers. |
| **`frontend/src/pages/user/RentToBuyTracker.jsx`** | Customer equity accumulator tracker at `/dashboard/rent-to-buy`. |
| **`frontend/src/pages/user/UserVisits.jsx`** | Customer concierge tours tracker with 0 gate-pass references and direct concierge actions. |
| **`frontend/src/pages/admin/AdminBulkBuying.jsx`** | Admin command center at `/admin/bulk-buying`: track syndicates by property, progress toward 10-unit developer tranche discount, inspect interested buyers with contact details, live status updater, and WhatsApp links. |
| **`frontend/src/pages/user/UserBulkBuying.jsx`** | End-user portal at `/dashboard/bulk-buying`: track registered bulk buying syndicates, unit allocations, financing preferences, and developer tranche progress. |
| **`backend/models/BulkBuyingInterest.js`** | MySQL model storing buyer expressions of interest, units requested, financing mode, timeline, and status. |
| **`backend/controllers/bulkBuyingController.js`** | Endpoints for expressing interest, user tracking, admin summaries, and status management. |

---

## 5. Property Bulk Buying Syndicate Architecture
1. **Core Concept:** Collective group buying where tenants and investors pool demand on properties to unlock direct builder tranche wholesale discounts (**15% to 25% below retail market value**).
2. **Database Changes:**
   * In `Properties` table: Added `bulkBuyingEnabled` (boolean), `bulkBuyingDiscount` (18.00%), `bulkTargetUnits` (10), `bulkEstimatedPrice`.
   * Created new table `BulkBuyingInterests`: Tracks `propertyId`, `userId`, `userName`, `userEmail`, `userPhone`, `unitsInterested`, `financingMode`, `targetTimeline`, `budgetBracket`, `notes`, `status`, and `adminNotes`.
3. **Admin Capabilities (`/admin/bulk-buying`):**
   * Overview of all active syndicates and individual buyer leads.
   * "Inspect Interested Buyers" modal showing complete buyer dossier (name, email, phone, desired units, financing, notes).
   * Live status updater (`Pending Review`, `Contacted`, `Group Assembled`, `LOI Signed`, `Closed`) with instant WhatsApp and direct phone call links.
4. **End-User Experience:**
   * On every property ([PropertyDetails.jsx](file:///d:/RENTZA/frontend/src/pages/PropertyDetails.jsx)): 3rd plan option *"Bulk Buying (18% Off)"* alongside Standard Lease and Rent-to-Buy.
   * Live pool progress bar (e.g. 6/10 units committed), wholesale price calculation, and express interest form.
   * Portal tracking at `/dashboard/bulk-buying`: View all registered syndicates, units requested, and syndicate desk status.

---

## 6. Live Services & Environment Status

* **Frontend:** Vite Dev Server listening on `http://localhost:5173` (Production build compiles cleanly in 3.10s)
* **Backend:** Express API listening on `http://localhost:5000` (`/api/health` and `/api/stats/dashboard` healthy)
* **Database:** MySQL on `localhost:3306` (`rentza_db`) with `DECIMAL(5, 2)` cashback schema
