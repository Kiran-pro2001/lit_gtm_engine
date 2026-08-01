# LIT GTM Engine

**Ad → Intent Analysis → Program Selection → Personalized Landing Page → Brand Validation → Publish → Analytics**

An AI Conversion Intelligence Platform, built on LIT School's real brand system: it reads an ad's creative + copy, figures out who it's talking to and which of LIT's three real programs it's selling, generates personalized copy inside LIT's actual dark brand template, checks that copy against compliance rules, and tracks conversion performance per ad variant.

Built for the GTM Automation Hackathon (Track 1) for LIT School.

## Why this exists

Every ad makes a specific promise to a specific audience, but they all used to land on the same generic page — killing conversion. This engine keeps the promise alive from click to lead form, using LIT's actual programs, methodology, guarantees, and proof points — not placeholder content.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. No API key required — the app runs fully on a **heuristic (rule-based) engine** out of the box so it's demo-proof.

To enable real LLM-powered intent extraction, ad-image vision analysis, and copywriting, copy `.env.example` to `.env.local` and set `OPENAI_API_KEY`. The app automatically upgrades to the AI path and falls back to the heuristic path if the call fails or times out — the product never breaks in front of a judge or a marketer.

## Real brand, not placeholder content

This is built directly on LIT School's official prospectus and live ad creatives, not invented copy:

- **3 real programs**, each with its own accent color, guarantee system, and duration, exactly as sold:
  - **Creator Marketer** (pink `#EC1E7C`, 12+3 months) — "The min. ₹7 LPA Job Guarantee"
  - **Creatorpreneur** (orange `#FF7A1A`, 24+12 months) — "The ₹25 Lakh Startup Funding Guarantee"
  - **Next-Gen Business** (purple `#7C5CFF`, 24+12 months) — "100% Life-long Placement Support"
- **Real testimonials** (name, role, quote, outcome) sourced from LIT's own prospectus — Robinson Johnson, Harsh Sathepatil, Divyansh Purohit, Paridhi Asija, and more.
- **Real curriculum**, pulled from the actual EPIC/Arena challenges LIT ran with brands like **Scapia** and **GNC**.
- **Real trust signals**: the LIT Learning Methodology (Learn → Innovate → Transform → Build & Earn → Career Capital), the 200+/500+/13 LPA/8 LPA site-wide stats, and a recruiter logo bar (Zepto, Rapido, Ather, Meesho, SBI, Coinbase, and more).
- **Real ad creatives**: the two sample ads provided ("50 students, 50 brand projects, 1 Year — Launchpad" and "A BBA teaches business, LIT makes you do it") are wired in as one-click Analyzer samples, complete with the actual creative image.

## The flow

1. **`/analyzer`** — Paste ad copy, attach the ad creative (image or video upload), add platform + UTM params (or click a real sample ad). This is the **Ad Understanding Engine**. If an image is attached and `OPENAI_API_KEY` is set, the image is read directly via GPT-4o vision.
2. **`/analyzer/[id]`** — See the **Intent Detection Engine** output: audience, pain point, promise, hook, funnel stage, and which LIT program the ad is most likely selling — plus the original creative for reference.
3. Pick a program (AI pre-suggests one). Clicking **Generate** runs the **AI Content Generator** using that program's real guarantee, curriculum, and testimonials, then the **Brand Validator** scans every string against a forbidden-claims list — tuned to never contradict LIT's actual conditional guarantee language.
4. **`/editor/[id]`** — Split-screen editor: compliance panel with one-click fixes on the left, live preview of the real LIT-branded page on the right. Save as draft or publish.
5. **`/p/[slug]`** — The actual public landing page, in LIT's dark brand system (grid hero, logo bar, stats bar, methodology, EPIC curriculum, guarantee banner, testimonials, FAQ, lead form). Tracks page views, scroll depth, CTA clicks, and lead form submissions client-side.
6. **`/analytics`** — Per-campaign conversion rate, bounce rate, CTA clicks, and leads.
7. **`/admin`** — Manage the shared content library (testimonials, curriculum, FAQs, forbidden claims) without touching code.

## Architecture

```
Ad Copy + Creative (image/video) + Metadata
        │
        ▼
 Ad Understanding Engine  (lib/ai.ts:analyzeAd)
        │   → audience, pain point, promise, hook, funnel stage, program hint
        │   → GPT-4o vision reads the creative directly when a key is configured
        ▼
 Program Selection  (lib/programs.ts:detectProgram)
        │   → picks one of 3 real LIT programs by keyword + audience fit
        ▼
 AI Content Generator  (lib/ai.ts:generateCopy)
        │   → hero, problem, benefits, projects, CTA copy
        │   → curriculum/testimonials pulled from that program's real content library
        ▼
 Brand Validator  (lib/brandValidator.ts)
        │   → flags claims that contradict LIT's real conditional guarantee system
        ▼
 Landing Page Renderer  (components/PageRenderer.tsx)
        │   → fixed LIT-branded section order + program accent color
        ▼
   Publish → /p/[slug]
        │
        ▼
 Analytics Dashboard  (views, scroll depth, CTA clicks, leads, conversion rate)
```

### Why 3 program templates, not infinite AI-generated layouts

Generating raw HTML per ad is a compliance and brand-consistency risk. Instead, this engine treats **layout and brand system as fixed, approved assets** and treats **copy as the only variable**. The 3 templates map 1:1 to LIT's actual programs — each is the same section order (Navbar → Hero → Logo Bar → Stats → Problem → Methodology → Curriculum → Guarantee → Projects → Testimonials → Placement Stories → FAQ → CTA → Lead Form → Footer) with that program's real accent color, guarantee, and proof points. Audience (student/professional/parent/beginner) is a separate signal used only to adjust emphasis and pain-point framing within a program — not to change the visual system.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript** + **Tailwind CSS**
- **Storage**: a JSON-file-backed data layer (`lib/db.ts`, `data/db.json`) — zero external services to set up for a hackathon judge to run this in one command. Swappable for Postgres/Supabase later.
- **AI**: OpenAI Chat Completions API (`gpt-4o-mini` by default) via raw `fetch`, with vision support for ad creative images and a full heuristic fallback engine — no hard dependency on any AI vendor.
- **File uploads**: `/api/upload` stores ad creatives (image/video, up to 250MB) locally under `public/uploads/`.
- **Analytics**: first-party event tracking (`view`, `scroll_50`, `scroll_90`, `cta_click`, `form_submit`) stored locally; swappable for GA4/Meta Pixel later.

## What's intentionally out of scope for the MVP

Automatic publishing, auto-generated *layouts* (vs. content), multivariate optimization, CRM integration, real-time personalization, automated A/B testing, and OCR/frame-extraction for video ad creatives (videos are stored and shown for reference but not vision-analyzed).

## Project structure

```
app/
  (dashboard)/        internal tool: campaign library, analyzer, editor, program templates, analytics, admin
  p/[slug]/            public-facing generated landing pages, in LIT's real brand (no internal nav)
  api/                 analyze, generate, pages, track, leads, analytics, upload, admin/[collection]
lib/
  ai.ts                intent + program extraction, vision-enabled, copy generation (AI + heuristic fallback)
  brandValidator.ts     forbidden-claims scanner + auto-fix
  programs.ts            the 3 real LIT programs, program detection, methodology + trust logo constants
  db.ts, types.ts        data layer + real seeded content library
components/
  sections/Sections.tsx  the shared, brand-approved LIT-styled landing page sections
  PageRenderer.tsx        composes sections + tracking into one page
  Editor.tsx               the split-screen content editor + compliance panel
public/uploads/          seeded real ad creative samples + user-uploaded creatives
```

## Known follow-ups

- `npm audit` flags Next.js 14 CVEs that are only fixed in the Next 16 major line; not upgraded here to avoid a breaking-change risk this close to a demo. Fine for local/hackathon use; revisit before any real deployment.
- No auth layer (Clerk, per the original PRD) — this is an internal tool for a hackathon demo; add before multi-user production use.
- Video ad creatives are stored and shown for reference in the Analyzer, but are not frame-extracted for vision analysis — only text ad copy and image creatives feed the AI model today.
