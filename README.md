# Workspace Jaipur

Find Your Perfect Workspace in Jaipur — a production-ready coworking & managed office **lead generation and consulting platform**.

This is a lead-gen and consulting business, not a coworking operator: there is no inventory booking or payments flow. Visitors submit a requirement, the admin receives the lead (in Supabase + via email), and manually connects the prospect with a coworking/managed-office partner. The schema includes a `workspace_partners` table so you can plug in self-serve inventory later without a breaking migration.

## Tech Stack

- **Next.js 15** (App Router, Server Components, Server Actions-ready)
- **TypeScript** (strict mode)
- **Tailwind CSS** + **shadcn/ui**-style primitives
- **Framer Motion** for animation
- **Lucide React** icons
- **Supabase** (Postgres + service-role API access)
- **Resend** for transactional email
- **React Hook Form + Zod** for form validation
- Deployed on **Vercel**

## 1. Local Setup

```bash
# If starting fresh instead of using this codebase directly:
# npx create-next-app@latest workspace-jaipur --typescript --tailwind --app

# Install dependencies
npm install

# Copy environment variables and fill them in (see sections below)
cp .env.example .env.local

# Run the dev server
npm run dev
```

Visit `http://localhost:3000`.

Other useful commands:

```bash
npm run build        # production build
npm run start         # run the production build locally
npm run lint           # ESLint
npm run type-check  # tsc --noEmit
```

## 2. Supabase Setup

1. Create a project at [supabase.com](https://supabase.com).
2. Go to **Project Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (**never** expose this client-side)
3. Open the **SQL Editor** → **New Query**, paste the entire contents of [`supabase/schema.sql`](./supabase/schema.sql), and run it.
   - This creates the `leads` table (with RLS enabled and no public policies — all access goes through server-side API routes using the service role key).
   - It also creates `workspace_partners` and `lead_partner_matches`, reserved for future inventory features.
4. Paste your three Supabase values into `.env.local`.

### Why no public RLS policies?

The `leads` table contains personal contact information. Rather than exposing it to the `anon` key with row-level policies, **all reads/writes happen server-side** in Next.js API routes using the service-role key. This keeps lead data completely private from the browser.

## 3. Resend (Email Notifications) Setup

1. Create an account at [resend.com](https://resend.com) and grab an API key.
2. Verify a sending domain (or use the default `onboarding@resend.dev` for testing).
3. Add to `.env.local`:
   ```
   RESEND_API_KEY=re_xxxxxxxx
   ADMIN_EMAIL=admin@yourdomain.com
   EMAIL_FROM=Workspace Jaipur <leads@yourdomain.com>
   ```
4. Every new lead submitted via `/get-quote` or the contact form triggers an HTML email to `ADMIN_EMAIL`. Email failures are logged but never block lead submission — the lead is always saved to Supabase first.

## 4. Admin Panel

- URL: `/admin` (redirects to `/admin/login`, then `/admin/dashboard`)
- Protected by `ADMIN_PASSWORD` + a signed session cookie (`ADMIN_SESSION_SECRET`), verified in `middleware.ts` using Web Crypto (HMAC-SHA256) — no plaintext password ever sits in the cookie.
- Features: search, filter by status/location, inline status updates (`new → contacted → qualified → closed/lost`), and CSV export of the currently filtered leads.

Set strong values in production:
```
ADMIN_PASSWORD=use-a-long-random-password
ADMIN_SESSION_SECRET=use-a-different-long-random-string
```

## 5. Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-only) |
| `RESEND_API_KEY` | Resend API key |
| `ADMIN_EMAIL` | Where new-lead notification emails are sent |
| `EMAIL_FROM` | Verified "from" address for Resend |
| `ADMIN_PASSWORD` | Password to access `/admin` |
| `ADMIN_SESSION_SECRET` | Secret used to sign the admin session cookie |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL, used in metadata/sitemap/JSON-LD |

See `.env.example` for a ready-to-copy template.

## 6. Project Structure

```
workspace-jaipur/
├── src/app/
│   ├── (site)/                  # Public site — wrapped with Header/Footer/WhatsApp
│   │   ├── page.tsx              # Home
│   │   ├── workspace-solutions/
│   │   ├── areas/ + areas/[slug]/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── blog/ + blog/[slug]/
│   │   ├── get-quote/            # Lead form page
│   │   └── layout.tsx
│   ├── admin/
│   │   ├── login/
│   │   └── dashboard/            # Protected by middleware.ts
│   ├── api/
│   │   ├── leads/route.ts        # Public lead submission endpoint
│   │   └── admin/                # login / logout / status update
│   ├── layout.tsx                # Root layout (fonts, theme, toaster)
│   ├── globals.css
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/                   # Header, Footer, ThemeToggle, WhatsAppButton
│   ├── home/                     # Hero, SearchWidget, WhyChooseUs, FAQ, etc.
│   ├── forms/                    # LeadForm, ContactForm
│   ├── admin/                    # LeadsTable
│   ├── shared/                   # SectionHeading, GlassCard
│   └── ui/                       # shadcn-style primitives
├── lib/
│   ├── supabase/                 # client.ts (browser), server.ts (RSC), admin.ts (service role)
│   ├── constants/                # areas, workspace-types, testimonials, faq, blog, nav
│   ├── resend.ts
│   ├── seo.ts                    # metadata + JSON-LD builders
│   ├── validations.ts            # Zod schemas
│   └── utils.ts
├── types/index.ts
├── supabase/schema.sql
└── middleware.ts                  # Protects /admin
```

## 7. Design System

- **Brand colors**: Primary `#4F46E5`, Secondary `#8B5CF6`, Accent `#06B6D4` — defined as full Tailwind color scales in `tailwind.config.ts`.
- **Glassmorphism utilities**: `.glass`, `.glass-strong`, `.glass-dark` (in `globals.css`) — `backdrop-blur-xl`, semi-transparent surfaces, soft borders and shadows.
- **Dark mode**: class-based via `next-themes`, toggle in the header.
- **Signature motif**: a subtle Jaipur *jaali* (stone lattice) pattern — `.jaali-pattern` — used as ambient texture in the hero, footer, and section backgrounds, nodding to the Pink City's architecture without being literal/decorative clutter.
- Typography: Inter (body) + Lexend (display), loaded via `next/font/google` with automatic self-hosting.

## 8. SEO

- `lib/seo.ts` centralizes metadata generation (`buildMetadata`) and JSON-LD builders (Organization, FAQPage, BreadcrumbList, Article).
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt` dynamically (admin & API routes are disallowed).
- Every page sets canonical URLs, OpenGraph, and Twitter card metadata.
- Target keywords (`coworking space jaipur`, `office space jaipur`, `managed office jaipur`, `workspace jaipur`, `private office jaipur`) are baked into the default keyword set and extended per-page.

## 9. GitHub

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## 10. Deploy to Vercel

1. Push the repo to GitHub (above).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. In **Environment Variables**, add all variables from the table in Section 5 (for Production, Preview, and Development as needed).
4. Click **Deploy**. Vercel auto-detects Next.js — no extra build config required.
5. Once live, update `NEXT_PUBLIC_SITE_URL` to your production domain and redeploy so sitemap/canonical URLs are correct.
6. (Optional) Connect a custom domain under **Project → Settings → Domains**.

Alternatively, via CLI:

```bash
npm i -g vercel
vercel login
vercel        # preview deploy
vercel --prod  # production deploy
```

## 11. Adding Real Imagery

Area and blog data objects include an `image` field (e.g. `/images/areas/c-scheme.jpg`) reserved for when you add real photography — drop files into `public/images/areas/` and `public/images/blog/` and wire them into the relevant components with `next/image` for automatic optimization.

## 12. Roadmap (Future-Ready Architecture)

The schema already includes `workspace_partners` and `lead_partner_matches` tables so that when you're ready to list your own managed inventory:

1. Build an admin UI to manage `workspace_partners` rows.
2. Add a public `/inventory` browsing experience.
3. Use `lead_partner_matches` to track which partners a given lead was routed to, enabling commission/conversion reporting.

No breaking migrations needed — the lead-gen flow keeps working exactly as-is.

---

Built with Next.js 15, TypeScript, Tailwind CSS, and Supabase.
