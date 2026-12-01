# Builtraa — Construction Project Delivery & Professional Network Pitch Deck

A premium, projector-readable React 18 presentation deck for **Builtraa**, custom engineered with **Vite**, **Tailwind CSS**, and **Framer Motion**, inspired by the **Cakrawala** construction presentation architecture.

---

## 🚀 Quick Start

### 1. Installation
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
```bash
npm run build
```
Generates a static distribution in `/dist/` ready to be hosted on Vercel, Netlify, Cloudflare Pages, or AWS S3.

### 4. Print / Export to PDF
- Click the **Print** button (printer icon) on the floating bottom dock, or press `Ctrl + P` / `Cmd + P`.
- Select **Landscape**, **Save as PDF**, **Margins: None**, and enable **Background Graphics**.
- The print stylesheet ensures:
  - Exact 1280×720 aspect ratio per page.
  - Page breaks between slides (`break-after: page`).
  - Animations and interactive navigation docks hidden.
  - Crisp typography and vibrant vector accents preserved.

---

## ⌨️ Navigation & Controls

| Action | Controls |
| :--- | :--- |
| **Next Slide** | `Right Arrow` (`→`), `Space`, `Page Down`, or click `>` |
| **Previous Slide** | `Left Arrow` (`←`), `Page Up`, or click `<` |
| **First / Last Slide** | `Home` / `End` |
| **Toggle Fullscreen** | `F` key or click Fullscreen icon |
| **Touch Swiping** | Swipe left / right on mobile or touchscreens |
| **Direct Deep Link** | Navigate directly via URL hashes, e.g. `#slide-1` to `#slide-11` |

---

## 🎨 Design System & Cakrawala Architecture

- **Primary Brand Accent**: Pink-red `#F5155A` (from official Builtraa logo).
- **Secondary Dark**: Charcoal `#595959` and near-black `#1F1F23`.
- **White Dominance**: Clean white (`#FFFFFF`, `#FFFDFA`, `#F4F4F5`) with a 4% subtle blueprint construction grid for 85%+ of the deck.
- **Alternating Rhythm**: Full-bleed `#F5155A` accent band slides specifically placed on **Slide 02 (Problem)** and **Slide 11 (Next Step)** for dynamic pacing.
- **Signature Notched-Corner Language**: Cards and image frames use diagonal notched corners (`clip-path: polygon(...)`) with an offset accent-colored frame behind them.
- **Header & Footer**: Real Builtraa logo top-left, 3 rounded window dots top-right in accent color, thin hatched progress track and `"Page 03"` counter at bottom.
- **Projector Readability**: Headings sized 44–56px, body text 20–24px on a 1280×720 stage, clearly legible from 5+ meters.

---

## 🖼️ Complete AI Image Prompt List

Every image slot is powered by the `<Photo slot="..." />` component. Drop your generated image into `/public/images/<slot>.png` (or `.jpg`). If absent, a tasteful grey architectural placeholder displaying the slot name and recommended dimensions is shown automatically.

> **Global Style Guide for Image Generation**: Photorealistic, 8k resolution, natural daylight, real-world active commercial jobsites across India/Middle East/US mix, diverse professionals wearing white hardhats and high-visibility safety vests, shallow depth of field, clean uncluttered backgrounds, no text, no synthetic watermarks.

| Slide | Slot Name | Aspect Ratio | Dimensions | Transparent / Cut-Out? | Ready-to-Paste AI Prompt |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **01** | `s01-hero` | 1:1 or 4:3 | 800 × 800 px | No | `Cinematic medium shot of a modern high-rise commercial construction site at golden hour, tower cranes in soft-focus background, clean steel framing, atmospheric natural sunlight, hyper-realistic, 8k photography, Hasselblad --ar 1:1` |
| **03** | `s03-hero` | 3:4 | 600 × 800 px | **Yes (Cut-out PNG)** | `Full-body cutout on transparent background of a confident female lead structural engineer in blue safety overalls and yellow hard hat holding an open modern laptop, looking towards viewer, studio lighting, photorealistic, no background, isolated on alpha transparent PNG --ar 3:4` |
| **05** | `s05-col1` | 4:3 | 500 × 380 px | No | `Macro detail photo of an architect and site manager reviewing blue architectural blueprints and digital tablet on a clean wooden jobsite worktable, natural daylight, photorealistic --ar 4:3` |
| **05** | `s05-col2` | 4:3 | 500 × 380 px | No | `Commercial construction site superintendent in white hardhat using a rugged smartphone on active site, background blurred concrete columns, photorealistic, 8k --ar 4:3` |
| **05** | `s05-col3` | 4:3 | 500 × 380 px | No | `Organized construction logistics yard with delivery truck unloading structural steel rebar, site foreman checking digital inventory clipboard, photorealistic --ar 4:3` |
| **05** | `s05-col4` | 4:3 | 500 × 380 px | No | `Two commercial trade contractors in high-visibility safety gear shaking hands on an engineered building floor, trusted partnership, bright daylight --ar 4:3` |
| **06** | `s06-tile1` | 1:1 | 400 × 400 px | No | `Portrait of a senior male project director in grey suit jacket wearing a white executive construction hardhat, standing in front of glass high-rise, photorealistic --ar 1:1` |
| **06** | `s06-tile2` | 1:1 | 400 × 400 px | No | `Portrait of a young female civil engineer wearing a safety vest and yellow helmet holding measuring instruments on a jobsite, smiling, realistic --ar 1:1` |
| **06** | `s06-tile3` | 1:1 | 400 × 400 px | No | `Portrait of a warehouse and materials procurement manager holding a digital barcode scanner in a modern construction supply depot, realistic --ar 1:1` |
| **06** | `s06-tile4` | 1:1 | 400 × 400 px | No | `Portrait of a corporate construction accounts specialist in a bright modern office overlooking urban development, photorealistic --ar 1:1` |
| **06** | `s06-tile5` | 1:1 | 400 × 400 px | No | `Portrait of a specialty MEP trade contractor wearing protective goggles and work gear, confident stance on site, photorealistic --ar 1:1` |
| **06** | `s06-tile6` | 1:1 | 400 × 400 px | No | `Portrait of a commercial real estate developer in professional attire overlooking an architectural development model, realistic --ar 1:1` |
| **07** | `s07-image` | 4:5 | 700 × 900 px | No | `Low angle architectural view of a soaring glass-and-steel skyscraper under construction against clean blue sky, geometric crane silhouette, ultra-sharp detail --ar 4:5` |
| **10** | `s10-member1` | 4:5 | 500 × 600 px | No | `Executive portrait of a corporate executive in professional dark attire, neutral studio lighting, subtle construction architectural motif in background, high contrast --ar 4:5` |
| **10** | `s10-member2` | 4:5 | 500 × 600 px | No | `Executive portrait of a technology lead and software architect, smart casual attire, confident modern look, professional studio lighting --ar 4:5` |
| **10** | `s10-member3` | 4:5 | 500 × 600 px | No | `Executive portrait of an operations and logistics director, professional posture, neutral clean background --ar 4:5` |
| **10** | `s10-member4` | 4:5 | 500 × 600 px | No | `Distinguished senior construction industry advisor with grey hair, warm professional demeanor, studio portrait --ar 4:5` |

---

## 💻 Real Product Screenshot Slots

Product screenshots are strictly separated from marketing photography and must be real platform captures. Place your PNG/JPG files in `/public/screens/`:

| Slot | File Path | Workspace Screen | Recommended Resolution |
| :--- | :--- | :--- | :--- |
| `dashboard` | `/public/screens/dashboard.png` | Project Command Hub & KPIs | 1200 × 750 px |
| `materials` | `/public/screens/materials.png` | Material Procurement, RFQs & POs | 1200 × 750 px |
| `daily-logs` | `/public/screens/daily-logs.png` | Daily Jobsite Activity, Manpower & Weather Log | 1200 × 750 px |
| `network` | `/public/screens/network.png` | 51-Region Trade Directory & Contractor Profiles | 1200 × 750 px |

---

## ⚠️ `[NEEDS CONFIRMATION]` Matrix

To uphold institutional integrity, zero metrics, customer logos, or founder backgrounds have been fabricated. All items requiring founder sign-off are explicitly flagged in code and UI with an amber dashed `[NEEDS CONFIRMATION]` chip:

| Slide # | Slide Title | Element / Claim | Current Deck State | Action Required From Founder |
| :---: | :--- | :--- | :--- | :--- |
| **02** | Problem | Industry Waste / Cost Metrics | No synthetic statistics shown | Provide validated industry study citations if quantified metrics are desired. |
| **03** | Solution | "17 Roles" & "50+ Modules" | Flagged with `[NEEDS CONFIRMATION]` | Verify exact count of supported user roles and active platform modules. |
| **07** | Business Model | SaaS Tiers & Commission Rates | Marked as pending board approval | Finalize subscription tiers, seat limits, and directory placement pricing. |
| **08** | Proof | TAM / SAM / SOM Market Sizing | Flagged under Investor View | Insert approved market sizing model and research source citations. |
| **08** | Proof | Real Platform Screenshots | ScreenshotFrame waiting for files | Capture real dashboard, materials, site logs, and directory screens. |
| **10** | Team | Founder Names, Bios & LinkedIn Links | Flagged with `[NEEDS CONFIRMATION]` | Insert founder full names, headshots, and approved biographical summaries. |
| **11** | Next Step | Demo & Investor Email Inboxes | Marked `demo@builtraa.com` / `investors@builtraa.com` | Confirm official scheduling link (e.g. Calendly) and monitored email addresses. |

---

## 📁 Source Code Structure

```
PitchDeckBuiltraa/
├── public/
│   ├── logo.png              # Real Builtraa brand logo
│   ├── images/               # AI-generated site & portrait photos
│   └── screens/              # Real product UI screenshots
├── src/
│   ├── data/
│   │   └── slides.js         # Single source of truth for all 11 slide texts & configs
│   ├── hooks/
│   │   ├── useDeck.js        # Keyboard, touch swipe, fullscreen & URL hash sync
│   │   └── useScale.js       # 16:9 stage scaling (1280x720) & responsive stack
│   ├── components/
│   │   ├── Deck.jsx          # Stage wrapper & Framer Motion transitions
│   │   ├── Slide.jsx         # Cakrawala master layout, grid & crosshairs
│   │   ├── Header.jsx        # Logo top-left + accent window dots top-right
│   │   ├── Footer.jsx        # Hatched progress track + Page 03 counter
│   │   ├── NotchCard.jsx     # Diagonal cut corner with offset accent shadow
│   │   ├── NotchPhoto.jsx    # Image container with notched frame & offset
│   │   ├── Photo.jsx         # AI photo slot with graceful architectural fallback
│   │   ├── StatBand.jsx      # Projector-readable bold stat ribbon
│   │   ├── IconSquare.jsx    # Notched square icon badge
│   │   ├── CycleDiagram.jsx  # 4-node circular workflow diagram
│   │   ├── ScreenshotFrame.jsx # Real screenshot container with browser chrome
│   │   ├── Placeholder.jsx   # [NEEDS CONFIRMATION] amber badge
│   │   └── NavControls.jsx   # Minimal floating scrubber & controls dock
│   ├── slides/
│   │   ├── Slide01Title.jsx
│   │   ├── Slide02Problem.jsx
│   │   ├── Slide03Solution.jsx
│   │   ├── Slide04HowItWorks.jsx
│   │   ├── Slide05KeyBenefits.jsx
│   │   ├── Slide06WhoItServes.jsx
│   │   ├── Slide07BusinessModel.jsx
│   │   ├── Slide08Proof.jsx
│   │   ├── Slide09Alternatives.jsx
│   │   ├── Slide10Team.jsx
│   │   └── Slide11NextStep.jsx
│   ├── App.jsx               # App container
│   ├── main.jsx              # React DOM mounting
│   └── index.css             # Tailwind base & Cakrawala clip-paths
├── tailwind.config.js        # Brand color tokens & typography scales
├── vite.config.js            # Vite build configuration
└── package.json              # Dependencies
```
