# Reusable Frontend Features Spec (Tripzy Pattern)

Use this document as a master reference or prompt whenever you want an AI or developer to build a new project using the "Tripzy" feature architecture. It enforces a strict frontend-only blueprint utilizing smart deterministic logic.

---

## 🏗️ Core Application Architecture
- **Framework & Deployment:** Pure React (or Vite + React). No backend frameworks, no database, no external data APIs.
- **Data Persistence:** Use `localStorage` exclusively for all saving and data caching behaviors.
- **State Flow:** React Functional Components heavily utilizing `useState` to move between views and calculate prices.

## 🧭 The Progressive 2-Step Hero Flow
Do not show a massive form immediately. Use "Progressive Disclosure":
1.  **Step 1:** Render a single, large, clean Search Bar requesting a "Destination".
    -   *Logic:* It must feature Auto-suggest triggered by an `onChange` event matching against a hard-coded static array of strings.
2.  **Step 2:** Once the destination is selected, smoothly fade/slide in the rest of the inputs: Dates, number of guests, travel mode dropdowns, and any filter checkboxes (e.g. Budget Friendly).

## 🧮 The Deterministic "AI" Simulator Engine
The core of the app's intelligence comes from static JSON arrays simulating backend decisions. Every project utilizing this spec must contain a `dummyData.ts` file formatted exactly like this:
1.  **Static Grouping:** Map at least 3 "destinations" (or product themes).
2.  **Tiered Options:** Inside each destination, hardcode exactly three tiers of items: **Budget**, **Mid-range**, and **Premium** (including price, rating, and placeholder images).
3.  **The Calculator Logic:** 
    -   Triggered on the "Generate" button click.
    -   *Formula:* `(Item Price × Duration) + (Per Person Fees × People) + Flat Costs`.
    -   *Sorting:* If the UI "Budget" filter is checked -> filter the array for cheapest. If "Highest Rated" -> sort the array for the highest rating.

## 💳 Simulated Auth & Subscription Gate
Create a global `AuthContext` to make the frontend feel like a fully managed SaaS application without using real servers.
1.  **The OTP Login Fake:** 
    -   Render a Modal asking for a Phone Number (or Email) and a Name.
    -   When "Send OTP" is clicked, show an input.
    -   *Logic:* Only accept OTPs that are `>= 4 digits` in length. Once accepted, save the user object to `localStorage.setItem('currentUser', JSON.stringify(userData))`.
2.  **The Subscription Paywall:**
    -   Create 3 static tiers: Basic, Pro, Premium.
    -   *Logic:* When the user attempts the final action (e.g. "Finalize Booking"), check `localStorage.getItem('activePlan')`. 
    -   If false, block the action and show the Subscription Pricing Modal.

## 📋 Summary Card & Export Data Flow
The final view must synthesize all user choices into a beautiful "Receipt" or "Summary" card.
-   **Display:** Include the calculated totals side-by-side with an image of the selected item.
-   **Inline Editing:** Allow the user to "Change" the item (e.g., switch the Hotel) via a dropdown *inside* the summary page, instantly recalculating the total if the price changes.
-   **Clipboard Share:** Provide a "Copy to Clipboard" button utilizing the `navigator.clipboard.writeText()` browser API to convert the visual summary into a formatted raw text string (perfect for WhatsApp/Messages).

---
*By handing this file to any developer or LLM, they will instantly understand exactly how to simulate backend logic, auth, and pricing flows entirely on the frontend.*
