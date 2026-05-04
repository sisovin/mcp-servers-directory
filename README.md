# MCP Servers Directory
**MCP Server Discovery & Browsing Portal** — a modern, searchable web interface for developers and AI engineers to discover, filter, and evaluate **Model Context Protocol (MCP)** servers.

Think: **“npm registry meets Product Hunt”** for the MCP ecosystem—built as a data-dense, fast, dark-mode portal that makes it easy to find the right connector for your agent stack.

---

## What this is
The MCP Servers Directory is a web app focused on one primary experience: a **homepage discovery interface** that combines:

- A hero **live-search** bar (instant filtering, no reloads)
- **Category filter rails** (multi-select, additive)
- A **featured** bento grid of curated MCP servers
- A **trending this week** strip (ranked, compact)
- A dense **sortable list/table view** (shareable URL state)
- Security affordances: badges, tooltips, and a best-practices banner
- A **Submit Server** CTA that opens a slide-in panel (not a new page)

---

## Design direction (product + UI)
**Swiss International × Glassmorphism/HUD Hybrid**

- Swiss: rational layout, typographic clarity, information-dense grids
- HUD/Glass: frosted surfaces, subtle glows, terminal/trading-dashboard feel
- Dark-mode first: GitHub-dark inspired base (#0D1117), elevated surfaces (#161B22)
- Accent system:
  - Primary accent: **electric teal** `#00E5C3` (active/focus/CTA glow)
  - Secondary: **violet** `#7C3AED` (category/trending emphasis)
  - Semantic: **amber** `#F59E0B` (security notice), **emerald** `#10B981` (verified)

Typography intent:
- Headings: **Syne**
- Body/UI: **Space Grotesk**
- Mono accents (commands/tags): **JetBrains Mono**

Motion principles:
- Short, purposeful transitions (state communication, not decoration)
- Hover lift + glow on interactive cards
- Filtering shimmer/feedback during live search

---

## Core homepage components (PRD alignment)
### Top navigation (sticky)
- Logo left
- Links: **Browse**, **Submit**, **Docs**, **Status**
- Right-side CTA: **Submit Server**
- Sticky + frosted blur backdrop on scroll

### Hero
- Headline + subheadline (1-sentence MCP explanation)
- Centered mega search bar with cursor affordance
- Tag chips under search bar for “jump-to category” behavior

### Stats bar
A slim strip showing ecosystem metrics, e.g.
- “4,200+ Servers”
- “38 Categories”
- “Updated Daily”

### Category filter rail
- Horizontal scroll of pill filters
- Multi-select (additive)
- Active state: neon-teal border/glow + icon

### Featured servers grid (bento cards)
Each card should surface:
- Name + one-line description
- Category badge
- Popularity indicators (stars/forks or equivalent)
- Security badge (with tooltip)
- “View Details”
- Hover quick actions:
  - Copy install command
  - View details

### Trending strip
- Horizontal scroll row of compact cards
- Rank numbers + sparkline growth indicator

### Full directory list/table
- Dense, sortable list below featured content
- Columns:
  - Name
  - Category
  - Popularity
  - Last updated
  - Security status
  - SDK support tags
- View toggle: **cards ↔ table**
- Preference persisted to `localStorage`
- Sort state reflected in URL for shareability:
  - Most popular
  - Recently updated
  - Alphabetical
  - Security verified

### Security notice banner
Subtle amber callout with shield icon linking to best practices.

### Footer
Links to:
- GitHub
- Docs
- Submission form
…and a brief ecosystem size note.

---

## Tech stack
This repository is primarily **TypeScript** (~98%) and uses:

- **Next.js 14** (`next@14.2.23`)
- **React 18**
- **Tailwind CSS**
- **Radix UI** component primitives
- **Supabase** (`@supabase/supabase-js`, `@supabase/ssr`) for auth/data (as applicable)
- **Stripe** (present as a dependency—if monetization, sponsorships, or paid listings are planned)

---

## Getting started (local development)

### Prerequisites
- Node.js (LTS recommended)
- npm / pnpm / yarn (your choice)

### Install
```bash
npm install
```

### Run dev server
```bash
npm run dev
```

### Production build
```bash
npm run build
npm run start
```

---

## Interaction requirements (expected behavior)
- **Live search** filters results instantly as you type (with subtle loading shimmer)
- **Category pills** filter featured + list views simultaneously
- **Multiple filters** can be active at once
- **Tag chips** under hero scroll to results and activate filters
- **Hover tooltips** explain security/audit status
- **Submit Server** opens a slide-in panel with a structured form and repo URL autofill

---

## Accessibility & quality bar
- Keyboard navigable filters, dialogs, and menus
- Visible focus rings (teal glow variant)
- Reduced-motion support (respect `prefers-reduced-motion`)
- High-contrast text on dark surfaces
- Avoid “animation for animation’s sake”—motion communicates state

---

## Contributing
Contributions are welcome—especially:
- New MCP servers and metadata improvements
- UX refinements for filtering/sorting/discovery
- Security verification workflow ideas
- Performance improvements (fast filtering, virtualization for long tables)

If you’re adding a server entry, please include:
- Repo URL
- Category
- Short description (one line)
- Security/verification info if available
- SDK support tags (if relevant)

---

## Roadmap (high-level)
- Rich server detail pages (docs, install commands, compatibility)
- Verification/audit workflow + transparency log
- Saved searches and collections
- Public API for the directory dataset

---

## License
Add your license of choice (MIT/Apache-2.0/etc.) and link it here.

---

## Links
- Repository: https://github.com/sisovin/mcp-servers-directory
- README: https://github.com/sisovin/mcp-servers-directory/blob/main/README.md
