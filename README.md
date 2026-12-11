# Builtraa — Dual-Track Interactive Pitch & Sales Deck

A responsive, dual-track React 18 presentation application for **Builtraa** (and **UXDLab**), built with **Vite 5**, **Tailwind CSS 3**, **Framer Motion 11**, and **Lucide React**.

It powers two tailored presentations from a single codebase:
- **Investor Deck (`15` Slides):** Market opportunity, business model, product proof, GTM roadmap, financial model, and investment ask.
- **Sales Deck (`14` Slides):** Practical jobsite workflows, live ERP walkthroughs, role-based access, comparisons, onboarding, and demo booking.

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Configured in `vite.config.js` to run on **`http://localhost:3000/`** (with `host: true` for local network testing).

### 3. Production Build & Preview
```bash
npm run build
npm run preview
```
Outputs the production bundle to `dist/`.

### 4. Print / Export to PDF
- Press `Ctrl + P` (`Cmd + P` on macOS), choose **Landscape**, **Margins: None**, and enable **Background Graphics**.
- Print styles in `src/index.css` format each `.slide-stage` to `1280×720` with page breaks and hide interactive navigation controls.

---

## Navigation & Controls

| Feature | How It Works |
| :--- | :--- |
| **Track Switching** | Top-right `AudienceSelector` toggles between **Investor Deck** and **Sales Deck** and always resets to **Page 01**. |
| **Home Button** | Home icon on the bottom floating `NavControls` bar jumps directly to **Page 01** from any slide. |
| **Slide Navigation** | `<` / `>` buttons, `ArrowLeft` / `ArrowRight`, `Space`, `PageUp` / `PageDown`, `Home` / `End`, or touch swipe on mobile. |
| **Fullscreen** | `F` key or Fullscreen icon in `NavControls`. |
| **Deep Linking** | URL hash syncs automatically: `#track=investor&slide=1` .. `#track=investor&slide=15` and `#track=sales&slide=1` .. `#track=sales&slide=14`. |

---

## Slide Structure

### Investor Deck (`15` Slides — `DECK_CONTENT.investor`)

| Page | Section Tag | Component | Purpose & Visuals |
| :---: | :--- | :--- | :--- |
| **01** | `01 / Title: Builtraa` | `Slide01Title.jsx` | Hero cover with typewriter eyebrow, masked word-by-word headline (`Building the Digital Backbone of Construction.`), pink gradient shimmer + self-drawing underline, capability chips, text-only CTAs, fading blueprint grid, and split laptop/phone mockup. |
| **02** | `02 / The Problem` | `Slide02Problem.jsx` | 2×3 problem cards paired with a minimal "Fragmentation Gap" symbol diagram (Investor view only). |
| **03** | `03 / The Solution` | `Slide03Solution.jsx` | Card-free 3×2 editorial grid with hairline dividers and inline stat strip (`52 Modules`, `13 Trackers`, `Ctrl+K • 17 Roles`). |
| **04** | `04 / How It Works` | `Slide04HowItWorks.jsx` | 4-phase interactive cycle diagram (`CycleDiagram.jsx`) from site request to payroll. |
| **05** | `05 / Product Proof` | `SlideA1ProductProof.jsx` | Interactive 4-pillar product walkthrough with real workflow proof. |
| **06** | `06 / Key Benefits` | `Slide05KeyBenefits.jsx` | 6 minimal selector rows paired with an open, card-free 3-step vertical outcome timeline (`Trigger` → `Process` → `Outcome`). |
| **07** | `07 / Who It Serves` | `Slide06WhoItServes.jsx` | Coverage across 17 built-in roles and external stakeholders. |
| **08** | `08 / Business Model` | `Slide07BusinessModel.jsx` | Proposed dual-engine revenue options (`Core ERP Licensing`, `Modular Expansion`, `Network Directory Tiers`, `Enterprise Onboarding`) with a clean vector symbol diagram. |
| **09** | `09 / Market & Traction` | `Slide08Proof.jsx` | Compact left readiness summary paired with a 5-node circular radial infographic (`Global Cloud Shift` → `Investor Data Room`). |
| **10** | `10 / Market Opportunity` | `SlideMarketOpportunity.jsx` | Concentric `TAM` / `SAM` / `SOM` diagram (`$11.7B+` → `$24.7B` by 2034, `~10.2%` CAGR, `31%–40%` North America share, `52 + 51` live scope) using sourced industry data. |
| **11** | `11 / Go-to-Market & Roadmap` | `SlideA2GtmRoadmap.jsx` | Land-and-expand GTM strategy and product/market expansion phases. |
| **12** | `12 / Alternatives` | `Slide09Alternatives.jsx` | Feature comparison matrix: Spreadsheets/WhatsApp, Legacy ERPs, Point Apps vs. Builtraa. |
| **13** | `13 / Financial Model` | `SlideA3Financials.jsx` | B2B ERP licensing levers and 3-stage scaling path. |
| **14** | `14 / The Ask & Use of Funds` | `SlideA4TheAsk.jsx` | Partnership overview and capital allocation focus areas (exact terms in Investor Data Room). |
| **15** | `15 / Next Step` | `Slide11NextStep.jsx` | Live walkthrough & Investor Data Room call-to-action with contact modal. |

### Sales Deck (`14` Slides — `DECK_CONTENT.sales`)

| Page | Section Tag | Component | Purpose |
| :---: | :--- | :--- | :--- |
| **01** | `01 / Title: Builtraa` | `Slide01Title.jsx` | Sales-focused cover view (`Build together, deliver on time.`) with track switcher and split devices mockup. |
| **02** | `02 / The Problem` | `Slide02Problem.jsx` | Daily jobsite challenges across approvals, logs, materials, payroll, and hiring. |
| **03** | `03 / The Solution` | `Slide03Solution.jsx` | 6-node horizontal alternating circle-chain diagram in plain everyday language. |
| **04** | `04 / How It Works` | `Slide04HowItWorks.jsx` | 4-step operational workflow from site request to payroll. |
| **05** | `05 / Project & Material Walkthrough` | `SlideB1ProjectProcurement.jsx` | Daily logs, RFIs, material requests, RFQs, POs, and GRNs on one screen. |
| **06** | `06 / HR, Admin & Network` | `SlideB2HrNetwork.jsx` | Internal HR/payroll automation and public contractor sourcing. |
| **07** | `07 / Key Benefits` | `Slide05KeyBenefits.jsx` | Six practical outcomes for site, store, HR, and finance teams. |
| **08** | `08 / Who It Serves` | `Slide06WhoItServes.jsx` | Role-specific views for all 17 built-in roles and external partners. |
| **09** | `09 / Business Model` | `Slide07BusinessModel.jsx` | Modular adoption path tailored to active sites and team size. |
| **10** | `10 / Product Proof` | `Slide08Proof.jsx` | Interactive 4-workflow selector (`ProofFlowDiagram.jsx`) covering PM, Procurement, HR, and CAD/Network. |
| **11** | `11 / Use Cases & Security` | `SlideB3UseCaseSecurity.jsx` | Real construction use cases, 17-role RBAC permissions, audit trails, and `Ctrl+K` search. |
| **12** | `12 / Alternatives` | `Slide09Alternatives.jsx` | Before & After comparison against spreadsheets, legacy ERPs, and point apps. |
| **13** | `13 / Onboarding & FAQ` | `SlideB4OnboardingFaq.jsx` | Low-disruption rollout steps and common buyer questions. |
| **14** | `14 / Next Step` | `Slide11NextStep.jsx` | 30-minute personalized demo walkthrough booking. |

---

## Verified Product Fixtures & Data Integrity

All product counts and workflow details in `src/data/slides.js` reflect verified Builtraa platform capabilities:
- **52 Live ERP Modules:** `8` Administration + `17` HR Management + `13` Material Management + `14` Project Tools (`9` Management + `5` Financials & Quality).
- **Daily Field & Access Controls:** `13` Daily Site Log trackers, `17` built-in RBAC roles, `11` work division cost codes, `Ctrl+K` global module search, and in-browser DWG/DXF CAD Viewer.
- **Builtraa Network:** Public B2B contractor directory mapped across `51` US regions.
- **Sourced Industry Market Data (Investor Slide 10):** `$11.7B+` global construction management software market projected to reach `$24.7B` by 2034 at `~10.2%` CAGR, with North America holding `31%–40%` share (*Grand View Research & Fortune Business Insights, 2025–2034*).
- **No Fabricated Company Metrics:** Unconfirmed founder bios, billing cycles, revenue figures, and investment terms are never invented; commercial specifics are referenced to the Investor Data Room.

---

## Project Structure

```text
PitchDeckBuiltraa/
├── index.html                  # App entry HTML & Google Fonts
├── vite.config.js              # Vite config (dev server on port 3000)
├── tailwind.config.js          # Brand tokens (brand, ink, charcoal, font families)
├── public/
│   ├── logo.png                # Builtraa brand logo
│   ├── uxdlab-logo.png         # UXDLab transparent wordmark logo
│   ├── images/
│   │   ├── hero-laptop-clean.png   # Isolated MacBook Pro ERP mockup
│   │   ├── hero-phone-clean.png    # Isolated iPhone mobile mockup
│   │   └── ...                     # Supporting photography & cutouts
│   └── screens/                # Real Builtraa dashboard & network captures
└── src/
    ├── App.jsx                 # Root app & component registry (COMPONENT_MAP)
    ├── index.css               # Blueprint grid, hatched tracks, print & Sales Deck heading rules
    ├── data/
    │   └── slides.js           # Single source of truth for TRACKS & DECK_CONTENT (investor + sales)
    ├── hooks/
    │   └── useDeck.js          # Track state, hash routing, keyboard/touch nav, fullscreen, drawer
    ├── components/
    │   ├── Deck.jsx            # Full-viewport stage & Framer Motion slide transitions
    │   ├── Slide.jsx           # Master slide wrapper (header, main content, footer, grid)
    │   ├── Header.jsx          # Dual logos (Builtraa | uxdlab) & AudienceSelector
    │   ├── Footer.jsx          # Metadata footer with optional Page number hiding
    │   ├── NavControls.jsx     # Floating bottom bar (Home, Prev, Counter, Next, Fullscreen)
    │   ├── CycleDiagram.jsx    # 4-phase interactive cycle diagram
    │   ├── presentation/       # AudienceSelector, SlideOverviewDrawer, ContactModal
    │   └── visuals/            # ProofFlowDiagram & supporting visualizers
    └── slides/                 # Slide01Title..Slide11NextStep, SlideA1..A4, SlideB1..B4, SlideMarketOpportunity
```
