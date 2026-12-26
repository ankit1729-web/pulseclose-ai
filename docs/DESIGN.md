# PulseClose AI — Design System (`DESIGN.md`)

> **Source:** Stitch Project `PulseClose AI Lead Dashboard` (`projects/6386958495649412134`)  
> **Design System:** `Precision Slate & Indigo` (`assets/1fbdaf9412a94f02a86df722de219fef`)  
> **Screens Audited:**
> - `PulseClose AI Dashboard` (`02c8d96397f1484b9da7f2f1a17e9013`, `2560×2048` Desktop)
> - `PulseClose AI - Lead Follow-Up Drawer` (`06dc40d3808b47f3913087f8820429ba`, `2560×2048` Desktop)

---

## 1. Brand & Aesthetic Direction

- **Domain:** AI-powered B2B lead scoring and automated follow-up platform.
- **Personality:** Analytical, fast, high-signal, minimal, and precision-driven.
- **Theme Mode:** `LIGHT` (`colorVariant: FIDELITY`, `roundness: ROUND_FOUR`, `spacingScale: 2`).
- **Core Principles:**
  - Pure white (`#ffffff`) cards, tables, modals, and drawers layered over a cool tinted light canvas (`#f8f9ff`).
  - Hairline `1px` outlines (`#c7c4d8` / `#e2e8f0`) replace heavy drop shadows for high-density scannability.
  - Deep indigo (`#4f46e5` / `#3525cd`) anchors primary CTAs, active tabs, and AI highlights; semantic tints communicate lead intent and follow-up status at a glance.

---

## 2. Exact Color Palette

### 2.1 Seed & Brand Override Tokens

| Role | Token / Override | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary Brand | `overridePrimaryColor` / `primary-container` | `#4f46e5` | Primary buttons (`Simulate New Lead`, `Approve & Send Follow-Up`), brand icon container |
| Primary Deep | `primary` | `#3525cd` | Active text links, hover CTA fill, active filter/tone label, AI sparkle accents |
| Secondary Brand | `overrideSecondaryColor` | `#10b981` | Emerald semantic seed (positive growth, high-intent / contacted states) |
| Tertiary Brand | `overrideTertiaryColor` | `#f59e0b` | Amber semantic seed (warm / at-risk / pending attention states) |
| Neutral Seed | `overrideNeutralColor` | `#64748b` | Neutral slate seed for muted metadata and archived/cold states |

### 2.2 Stitch Material / Tailwind Token Palette

These exact hex tokens are defined in `designTheme.namedColors` and injected into `<script id="tailwind-config">` on both screens:

#### Surfaces & Canvas

| Token | Hex | Usage in Screens |
| :--- | :--- | :--- |
| `background` / `surface` / `surface-bright` | `#f8f9ff` | Main application canvas (`body.bg-background`) |
| `surface-container-lowest` | `#ffffff` | KPI cards, lead table card, left sidebar, sticky header, drawers, modals, inputs, active segmented toggle |
| `surface-container-low` | `#eff4ff` | Subtle callout cards (`AI Scoring Engine`, `Why This Score`), table `<thead>` (`bg-surface-container-low/70`), row hover (`bg-surface-container-low/60`), secondary/hover fills |
| `surface-container` | `#e5eeff` | Cold score badge background (`bg-surface-container`) |
| `surface-container-high` | `#dce9ff` | High-emphasis container surface |
| `surface-container-highest` / `surface-variant` | `#d3e4fe` | Highest container / variant surface |
| `surface-dim` | `#cbdbf5` | Dimmed surface |
| `surface-tint` | `#4d44e3` | Surface tint accent |
| `inverse-surface` | `#213145` | Toast notification background |
| `inverse-on-surface` | `#eaf1ff` | Toast notification text |

#### Text & Borders

| Token | Hex | Usage in Screens |
| :--- | :--- | :--- |
| `on-background` / `on-surface` | `#0b1c30` | Primary headings, KPI values, lead names, deal values, drawer titles |
| `on-surface-variant` | `#464555` | Secondary copy, role/company subtitles, table column headers, inactive nav/filter labels |
| `outline` | `#777587` | Card hover border (`hover:border-outline`), Cold badge dot (`bg-outline`) |
| `outline-variant` | `#c7c4d8` | Default `1px` border on cards, sidebar, topbar, modals, drawer, inputs, and table dividers |

#### Accent & Semantic Containers

| Family | Token | Hex | Usage in Screens |
| :--- | :--- | :--- | :--- |
| **Primary (Indigo)** | `primary` | `#3525cd` | Active nav text, active filter/tone text, icons (`payments`, `auto_awesome`, `bolt`), button hover |
| | `on-primary` | `#ffffff` | Text & icons inside primary CTA buttons |
| | `primary-container` | `#4f46e5` | Primary CTA button fill, brand mark background |
| | `on-primary-container` | `#dad7ff` | Foreground on primary container |
| | `primary-fixed` | `#e2dfff` | Active sidebar nav pill (`bg-primary-fixed/60`), active filter tab & tone pill (`bg-primary-fixed/70`), text selection background |
| | `primary-fixed-dim` / `inverse-primary` | `#c3c0ff` | Dimmed / inverse primary accent |
| | `on-primary-fixed` | `#0f0069` | Text selection foreground |
| | `on-primary-fixed-variant` | `#3323cc` | Variant foreground on primary-fixed |
| **Secondary (Emerald)** | `secondary` | `#006c49` | Positive delta (`+14.2%`, `68% open rate`), live workspace pulsing dot |
| | `on-secondary` | `#ffffff` | Text on solid secondary |
| | `secondary-container` | `#6cf8bb` | Follow-Ups Sent KPI icon badge, `Contacted` status badge (`/60`), `Live Workspace` pill (`/40`) |
| | `on-secondary-container` | `#00714d` | Text/icons inside secondary container badges and Follow-Ups KPI value |
| | `secondary-fixed` | `#6ffbbe` | Toast check icon (`text-secondary-fixed`) |
| | `secondary-fixed-dim` | `#4edea3` | Dimmed secondary-fixed |
| | `on-secondary-fixed` | `#002113` | High-contrast text on secondary-fixed |
| | `on-secondary-fixed-variant` | `#005236` | Variant text on secondary-fixed |
| **Tertiary (Amber)** | `tertiary` | `#684000` | Warm score badge indicator dot |
| | `on-tertiary` | `#ffffff` | Text on solid tertiary |
| | `tertiary-container` | `#885500` | Deep amber container |
| | `on-tertiary-container` | `#ffd4a4` | Foreground on tertiary container |
| | `tertiary-fixed` | `#ffddb8` | `Warm` score badge background, `At-Risk / Going Cold` KPI icon badge |
| | `tertiary-fixed-dim` | `#ffb95f` | Dimmed tertiary-fixed |
| | `on-tertiary-fixed` | `#2a1700` | High-contrast text on tertiary-fixed |
| | `on-tertiary-fixed-variant` | `#653e00` | Text inside `Warm` badge and `At-Risk` KPI value/sublabel |
| **Error (Rose / Red)** | `error` | `#ba1a1a` | `Hot` score badge indicator dot, unread notification dot |
| | `on-error` | `#ffffff` | Text on solid error |
| | `error-container` | `#ffdad6` | `Hot` score badge background, `Hot Leads Ready` KPI icon badge |
| | `on-error-container` | `#93000a` | Text inside `Hot` score badge and `Score 80+` KPI label |

### 2.3 Design System Guideline Reference Colors (Tailwind Slate / Semantic Scale)

The `Precision Slate & Indigo` `designMd` specification also lists standard Tailwind CSS reference values for general styling consistency:
- **Canvas:** `#F8FAFC` (Slate-50) | **Card Surface:** `#FFFFFF` | **Borders:** `#E2E8F0` (Slate-200) | **Hover Border:** `#CBD5E1` (Slate-300)
- **Headings:** `#0F172A` (Slate-900) | **Body:** `#475569` (Slate-600) | **Muted Metadata:** `#64748B` (Slate-500)
- **Primary CTA:** `#4F46E5` (Indigo-600, hover `#4338CA` Indigo-700) | **Active Tint:** `#EEF2FF` (Indigo-50)
- **Semantic Reference Pairs:** Emerald (`#10B981` / `#ECFDF5`), Amber (`#F59E0B` / `#FFFBEB`), Rose (`#F43F5E` / `#FFF1F2`), Slate (`#64748B` / `#F1F5F9`)

---

## 3. Typography

- **Font Family:** `Inter` (`sans-serif`), loaded with weights `400`, `500`, `600`, `700`.
- **Iconography:** `Material Symbols Outlined` (`font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20`; `FILL: 1` for active nav/KPI/brand icons).
- **Numeric Alignment:** `.tabular-nums` (`font-variant-numeric: tabular-nums`) is mandatory on all KPI figures, currency deal values, AI lead scores, and numeric budget inputs.

### Type Scale

| Role Token | Font Family | Size | Weight | Line Height | Letter Spacing | Screen Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `headline-lg` | `Inter` | `32px` | `600` | `40px` | `-0.025em` | Page hero / primary display headings |
| `headline-lg-mobile` | `Inter` | `24px` | `600` | `32px` | `-0.02em` | Mobile display headings |
| `headline-md` | `Inter` | `24px` | `600` | `32px` | `-0.02em` | KPI metric values (`$142,500`, `4 leads`, `3 deals`, `12 sent`) |
| `headline-sm` | `Inter` | `20px` | `600` | `28px` | `-0.015em` | Sub-section headings |
| `title-lg` | `Inter` | `18px` | `600` | `26px` | `-0.01em` | Brand title (`PulseClose AI`), topbar title (`Lead Intelligence`), drawer lead name |
| `title-md` | `Inter` | `16px` | `600` | `24px` | `-0.01em` | Modal titles (`Simulate New Lead`, `AI-Drafted Follow-Up`) |
| `title-sm` | `Inter` | `14px` | `600` | `20px` | `0em` | Table row lead names |
| `body-lg` | `Inter` | `16px` | `400` | `24px` | `0em` | Large body copy |
| `body-md` | `Inter` | `14px` | `400` | `20px` | `0em` | Form inputs, textareas, table deal values (`font-medium`), empty states |
| `body-sm` | `Inter` | `13px` | `400` | `18px` | `0em` | KPI subtitles, table secondary lines (`role • company`), buying signals, drawer bullet list, toast text |
| `label-lg` | `Inter` | `13px` | `500` | `18px` | `0em` | Sidebar nav links, filter tabs, primary/secondary/table action buttons |
| `label-md` | `Inter` | `12px` | `500` | `16px` | `0.01em` | KPI card titles, table `<th>` headers (`uppercase tracking-wider`), score/status/tone badges, form labels |
| `label-sm` | `Inter` | `11px` | `500` | `14px` | `0.02em` | Micro labels (`Live Workspace` sidebar sublabel, `AI-personalized draft` indicator) |

---

## 4. Layout, Spacing & Border Radius

### Spacing Scale (`4px` base unit)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `space-xs` | `0.25rem` (`4px`) | Compact gaps and tight icon spacing |
| `space-sm` | `0.5rem` (`8px`) | Pill/chip gaps, small component padding |
| `space-md` / `gutter` | `1rem` (`16px`) | Grid gutters (`gap-4`), card internal padding (`p-4`), section spacing |
| `space-lg` / `margin` | `1.5rem` (`24px`) | Main canvas padding (`sm:px-6 py-6`), modal/drawer padding (`p-6`), vertical section gaps (`space-y-6`) |
| `space-xl` | `2rem` (`32px`) | Major section breaks |

### Border Radius Mapping

> **Implementation Note:** In the exported screen HTML `<script id="tailwind-config">`, Tailwind's `borderRadius` keys are shifted down relative to the `designMd` YAML scale. Both are documented below so new code stays consistent:

| Class | `designMd` Spec | Screen `tailwind-config` Value | Screen Components Using Class |
| :--- | :--- | :--- | :--- |
| `rounded-sm` | `0.125rem` (`2px`) | Tailwind default (`0.125rem`) | Small checkboxes/tags |
| `rounded` (`DEFAULT`) | `0.25rem` (`4px`) | `0.125rem` (`2px`) | Compact tags |
| `rounded-md` | `0.375rem` (`6px`) | Tailwind default (`0.375rem`) | Compact controls |
| `rounded-lg` | `0.5rem` (`8px`) | `0.25rem` (`4px`) | KPI icon squares (`w-7 h-7`), filter tabs, segmented control buttons, table action buttons, close icon buttons |
| `rounded-xl` | `0.75rem` (`12px`) | `0.5rem` (`8px`) | **Primary cards**, table container, modals, sidebar nav items, primary/secondary buttons, inputs/textareas, toast |
| `rounded-full` | `9999px` | `0.75rem` (`12px`)* | **All badges & pills**, user avatar, indicator dots |

*\*Note: While `tailwind-config` sets `"full": "0.75rem"`, the design system specification defines `rounded-full` as `9999px` (full pill).*

### Responsive Structure
- **Desktop Sidebar:** Fixed left `w-60` (`240px`), `bg-surface-container-lowest`, `border-r border-outline-variant`.
- **Top Header:** Sticky `h-16` (`64px`), `bg-surface-container-lowest/95 backdrop-blur`, `border-b border-outline-variant`.
- **Main Container:** `max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6`.
- **KPI Grid:** `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4`.

---

## 5. Card Styles & Elevation

PulseClose AI relies on **flat, hairline-bordered surfaces** rather than heavy drop shadows:

### 5.1 KPI Metric Cards
- **Classes:** `bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 transition-colors hover:border-outline`
- **Background:** `#ffffff`
- **Border:** `1px solid #c7c4d8` (`outline-variant`), shifting to `#777587` (`outline`) on hover
- **Padding:** `16px` (`p-4`) mobile / `20px` (`sm:p-5`) desktop
- **Corner Radius:** `rounded-xl` (`0.5rem` in screen config / `0.75rem` in `designMd`)
- **KPI Icon Containers (`w-7 h-7 rounded-lg`):**
  - *Hot Leads Ready:* `bg-error-container` (`#ffdad6`) + `text-on-error-container` (`#93000a`)
  - *At-Risk / Going Cold:* `bg-tertiary-fixed` (`#ffddb8`) + `text-on-tertiary-fixed-variant` (`#653e00`)
  - *Follow-Ups Sent:* `bg-secondary-container` (`#6cf8bb`) + `text-on-secondary-container` (`#00714d`)
  - *Total Pipeline Value:* Unboxed icon `text-primary` (`#3525cd`)

### 5.2 Ranked Lead Table Card
- **Classes:** `bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden`
- **Toolbar Header:** `px-4 sm:px-6 py-4 border-b border-outline-variant`
- **Table Header (`<thead> <tr>`):** `bg-surface-container-low/70` (`#eff4ff` at 70% opacity) with `border-b border-outline-variant`
- **Table Body Rows:** `divide-y divide-outline-variant/70`, row hover `hover:bg-surface-container-low/60 transition-colors`, cell padding `py-3 px-4` (`sm:px-6` on edge columns)

### 5.3 Callout & Context Cards (Sidebar & Drawer)
- **Sidebar Engine Card (`AI Scoring Engine`):**
  - `p-3 rounded-xl bg-surface-container-low border border-outline-variant/60` (`#eff4ff` fill, `#c7c4d8` at 60% border)
- **Drawer Signal Breakdown Card (`Why This Score`):**
  - `p-4 rounded-xl bg-surface-container-low border border-outline-variant/80` (`#eff4ff` fill, `#c7c4d8` at 80% border)
  - Bullet dots: `w-1.5 h-1.5 rounded-full bg-primary` (`#3525cd`)

### 5.4 Floating Surfaces (Slide-Over Drawer, Modals & Toast)
- **Slide-Over Follow-Up Drawer:**
  - Backdrop: `fixed inset-0 bg-on-surface/30 backdrop-blur-xs` (`#0b1c30` at 30%)
  - Panel: `max-w-lg w-full bg-surface-container-lowest border-l border-outline-variant shadow-2xl flex flex-col`
  - Footer Bar: `px-6 py-4 border-t border-outline-variant bg-surface-container-low/50`
- **Simulate New Lead Modal:**
  - `max-w-md bg-surface-container-lowest border border-outline-variant rounded-xl shadow-2xl overflow-hidden`
- **Toast Notification:**
  - `px-4 py-3 rounded-xl bg-inverse-surface text-inverse-on-surface text-body-sm shadow-lg` (`#213145` fill, `#eaf1ff` text, `#6ffbbe` check icon)

---

## 6. Badge & Pill Colors

All badges share the base pill structure: `inline-flex items-center px-2.5 py-0.5 rounded-full text-label-md font-label-md`.

### 6.1 AI Lead Score & Tier Pills (with `gap-1.5 font-semibold tabular-nums`)

| Tier | Condition | Background | Text Color | Dot Color (`w-1.5 h-1.5`) | Example Label |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hot** | `score >= 80` | `bg-error-container` (`#ffdad6`) | `text-on-error-container` (`#93000a`) | `bg-error` (`#ba1a1a`) | `94 • Hot` / `92/100 • Hot` |
| **Warm** | `50 <= score < 80` | `bg-tertiary-fixed` (`#ffddb8`) | `text-on-tertiary-fixed-variant` (`#653e00`) | `bg-tertiary` (`#684000`) | `68 • Warm` |
| **Cold** | `score < 50` | `bg-surface-container` (`#e5eeff`) | `text-on-surface-variant` (`#464555`) | `bg-outline` (`#777587`) | `42 • Cold` |

### 6.2 Follow-Up Status Badges (with `gap-1`)

| Status | Background | Border | Text Color | Icon / Weight |
| :--- | :--- | :--- | :--- | :--- |
| **Contacted** | `bg-secondary-container/60` (`#6cf8bb` @ 60%) | None | `text-on-secondary-container` (`#00714d`) | `check` (`14px`), `font-semibold` |
| **Pending Action** | `bg-surface-container-low` (`#eff4ff`) | `border border-outline-variant` (`#c7c4d8`) | `text-on-surface-variant` (`#464555`) | None, `font-medium` (`label-md`) |

### 6.3 Workspace & Drawer Control Pills

| Component | State | Background | Border | Text / Indicator Color |
| :--- | :--- | :--- | :--- | :--- |
| **Live Workspace Badge** | Active | `bg-secondary-container/40` (`#6cf8bb` @ 40%) | None | `text-on-secondary-container` (`#00714d`), dot `bg-secondary` (`#006c49`) |
| **Drawer Tone Pill** | Selected (`Professional`) | `bg-primary-fixed/70` (`#e2dfff` @ 70%) | None | `text-primary` (`#3525cd`), `font-semibold` |
| **Drawer Tone Pill** | Unselected (`Friendly`, `Urgent`) | Transparent (`hover:bg-surface-container-low`) | `border border-outline-variant` (`#c7c4d8`) | `text-on-surface-variant` (`#464555`) |
| **Filter Tab** | Selected (`All Leads`) | `bg-primary-fixed/70` (`#e2dfff` @ 70%) | None | `text-primary` (`#3525cd`), `font-semibold`, `rounded-lg` |
| **Filter Tab** | Unselected | Transparent (`hover:bg-surface-container-low`) | None | `text-on-surface-variant` (`#464555`), `rounded-lg` |

### 6.4 Design System Semantic Reference (`designMd` Alternate Tailwind Tokens)

If implementing outside the Material token layer using standard Tailwind utility classes:
- **Positive / High-Intent (Emerald):** `#ECFDF5` (`bg-emerald-50`) background, `#10B981` (`emerald-500`) accent/dot, 700-weight emerald text.
- **Warm / Pending (Amber):** `#FFFBEB` (`bg-amber-50`) background, `#F59E0B` (`amber-500`) accent/dot, 700-weight amber text.
- **At-Risk / Bounced (Rose):** `#FFF1F2` (`bg-rose-50`) background, `#F43F5E` (`rose-500`) accent/dot, 700-weight rose text.
- **Neutral / Paused (Slate):** `#F1F5F9` (`bg-slate-100`) background, `#64748B` (`slate-500`) accent/dot, 700-weight slate text.

---

## 7. Buttons & Form Controls

- **Primary Button (`Simulate New Lead`, `Approve & Send Follow-Up`):**
  - `px-4 py-2 rounded-xl bg-primary-container hover:bg-primary text-on-primary text-label-lg font-label-lg shadow-sm transition-all active:scale-[0.98]`
- **Secondary / Outline Button (`Upload CSV`, `Cancel`, `Review & Follow Up`):**
  - `px-4 py-2 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low text-label-lg font-label-lg` (table row action uses `px-3 py-1.5 rounded-lg`)
- **Segmented Control (`Channel: Email / WhatsApp`):**
  - Track: `inline-flex p-1 rounded-xl bg-surface-container-low border border-outline-variant/80`
  - Active Segment: `px-3 py-1 rounded-lg bg-surface-container-lowest text-on-surface shadow-sm text-label-md font-semibold`
  - Inactive Segment: `px-3 py-1 rounded-lg text-on-surface-variant hover:text-on-surface text-label-md`
- **Inputs & Textareas:**
  - `w-full h-9 px-3 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20` (`p-3` / `p-3.5` for textareas)
