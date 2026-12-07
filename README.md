# BrightAnts — Agency Website

Design and development overflow support website and CMS built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Supabase, and NextAuth.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v3, Framer Motion
- **Database:** Supabase (PostgreSQL via `@supabase/supabase-js` & `@supabase/ssr`)
- **Authentication:** NextAuth v4 (Credentials provider, JWT sessions, `bcryptjs`)
- **Rich Text & Media:** TipTap editor, Sharp (image validation & WebP optimization)
- **Forms & Email:** React Hook Form, Zod, Nodemailer (optional SMTP)

---

## Quick Start

### 1. Clone and enter the project

```bash
cd brightants
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create `.env.local` (or copy from `.env.example` if present locally):

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL="https://your-project-ref.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"

# NextAuth — generate a secret with: openssl rand -base64 32
NEXTAUTH_SECRET="generate-a-secure-random-string-here"
NEXTAUTH_URL="http://localhost:3000"

# Admin Credentials (used during seeding)
ADMIN_EMAIL="admin@brightants.com"
ADMIN_PASSWORD="ChangeMe123!"

# Email (SMTP — optional; inquiries still save to Supabase without this)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="your@gmail.com"
SMTP_PASS="your-app-password"
SMTP_FROM="BrightAnts <hello@brightants.com>"
ADMIN_EMAIL_NOTIFY="hello@brightants.com"

# Site URL (for metadata & production)
NEXT_PUBLIC_SITE_URL="https://brightants.com"
```

> **Note:** All `.env*` files (including `.env.local` and `.env.example`) are ignored by Git.

### 4. Set up the Supabase database

1. Open your Supabase project's **SQL Editor**.
2. Run the contents of [`supabase/schema.sql`](supabase/schema.sql) to create all tables (`users`, `inquiries`, `blog_posts`, `page_contents`, `site_settings`, `portfolio_items`), indexes, and `updated_at` triggers.
3. Seed the admin user and starter content:

```bash
npm run db:seed
```

### 5. Run the development server

```bash
npm run dev
```

- Public site: [http://localhost:3000](http://localhost:3000)
- Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Admin Login

After running `npm run db:seed`, sign in at `/admin/login` using:

- **Email:** `ADMIN_EMAIL` from `.env.local` (defaults to `admin@brightants.com`)
- **Password:** `ADMIN_PASSWORD` from `.env.local` (defaults to `ChangeMe123!`)

---

## Project Structure

```text
brightants/
├── public/
│   └── uploads/                     # Uploaded images (gitignored except .gitkeep)
├── supabase/
│   ├── schema.sql                   # PostgreSQL schema, indexes, and triggers
│   └── seed.ts                      # Database seeder (run via npm run db:seed)
├── src/
│   ├── proxy.ts                     # Route protection (/admin) & Supabase session refresh
│   ├── app/
│   │   ├── layout.tsx               # Root layout, metadata, Figtree & Roboto fonts
│   │   ├── globals.css              # Global styles
│   │   ├── page.tsx                 # Homepage
│   │   ├── services/page.tsx        # Services page
│   │   ├── pricing/page.tsx         # Pricing plans, project rates & FAQ
│   │   ├── work/
│   │   │   ├── page.tsx             # Portfolio index
│   │   │   ├── WorkPageClient.tsx   # Client filtering & portfolio grid
│   │   │   └── [slug]/page.tsx      # Case study detail page
│   │   ├── about/page.tsx           # About page
│   │   ├── blog/
│   │   │   ├── page.tsx             # Blog index
│   │   │   └── [slug]/page.tsx      # Blog article page
│   │   ├── contact/page.tsx         # Contact form & FAQ
│   │   ├── admin/
│   │   │   ├── layout.tsx           # Admin shell & session provider
│   │   │   ├── page.tsx             # Dashboard overview
│   │   │   ├── login/page.tsx       # Admin login
│   │   │   ├── inquiries/           # Inquiry inbox & detail view
│   │   │   ├── portfolio/           # Portfolio CRUD
│   │   │   ├── blog/                # Blog CMS CRUD
│   │   │   ├── pages/               # Per-page CMS editors (home, services, about, contact)
│   │   │   └── settings/page.tsx    # Site settings
│   │   └── api/
│   │       ├── auth/[...nextauth]/  # NextAuth endpoint
│   │       ├── contact/             # Public contact submission endpoint
│   │       ├── blog/                # Blog API
│   │       ├── portfolio/           # Portfolio API
│   │       └── admin/               # Admin APIs (inquiries, overview, page-content, settings, upload)
│   ├── components/
│   │   ├── layout/                  # Header, Footer
│   │   ├── home/                    # Hero, Portfolio, Services, WhyUs, Process, Testimonials, TrustedPartners, Availability, HomepageCTA, Marquee
│   │   ├── shared/                  # ContactForm, CTAButton, Button, Logo, AnimatedText, AbstractArt
│   │   └── admin/                   # AdminLayoutClient, AdminSidebar, CommandPalette, PageCMSEditor, RichTextEditor
│   ├── lib/
│   │   ├── supabase.ts              # Supabase admin client & config checks
│   │   ├── db.ts                    # Data access helpers
│   │   ├── auth.ts                  # NextAuth configuration
│   │   ├── admin-api.ts             # Admin API auth & response helpers
│   │   ├── email.ts                 # Nodemailer helpers
│   │   └── utils.ts                 # Shared utilities
│   ├── types/
│   │   └── index.ts                 # TypeScript types
│   └── utils/supabase/              # Supabase SSR client, server, and middleware helpers
├── next.config.js                   # Image config & security headers
├── tailwind.config.ts               # Dark theme tokens & typography
└── package.json
```

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Hero, portfolio highlights, services, process, testimonials, partners, CTA |
| Services | `/services` | Full services breakdown and deliverables |
| Pricing | `/pricing` | Monthly/annual retainer plans, project-based pricing, and FAQ |
| Work | `/work` | Filterable portfolio showcase |
| Case Study | `/work/[slug]` | Individual project challenge, solution, and visuals |
| About | `/about` | Agency story, approach, and values |
| Blog | `/blog` | Published articles index |
| Blog Post | `/blog/[slug]` | Individual blog article |
| Contact | `/contact` | Contact form and FAQ |
| Admin Login | `/admin/login` | Admin authentication |
| Dashboard | `/admin` | Overview metrics and quick status |
| Inquiries | `/admin/inquiries` | View, filter, annotate, and manage contact inquiries |
| Portfolio CMS | `/admin/portfolio` | Create, edit, reorder, and publish portfolio items |
| Blog CMS | `/admin/blog` | TipTap rich text editor, draft/publish workflow, SEO metadata |
| Site Pages CMS | `/admin/pages` | Edit content for Home, Services, About, and Contact pages |
| Settings | `/admin/settings` | Global site configuration |

---

## Design System

- **Colors** (`tailwind.config.ts`):
  - Base / Dark: `#1a191c`
  - Surface: `#201f23` · Card: `#252329` · Elevated: `#2c2a32`
  - Brand Blue: `#1A56C8` (`#4A7DE8` light)
  - Brand Red: `#E8231A` (`#F04840` light)
  - Text: `#F0EFFF` · Secondary: `#A8A6B8` · Muted: `#6A6878`
- **Typography** (`src/app/layout.tsx`):
  - Display / Headings: **Figtree** (`--font-figtree`)
  - Body / UI: **Roboto** (`--font-roboto`)
- **Animations:** Framer Motion + Tailwind custom keyframes (`marquee`, `float`)

---

## Development Commands

```bash
npm run dev       # Start development server (http://localhost:3000)
npm run build     # Create production build
npm run start     # Start production server
npm run lint      # Run ESLint on src/
npm run db:seed   # Seed Supabase database via tsx supabase/seed.ts
```

---

## Email Setup

Email delivery is optional — contact form submissions are always saved to Supabase even if SMTP is not configured.

For Gmail SMTP:
1. Enable 2-Step Verification on your Google account.
2. Generate an App Password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
3. Set `SMTP_USER` and `SMTP_PASS` in `.env.local`.

For production, consider a transactional provider such as Resend, SendGrid, or Mailgun.

---

## Deployment

### Vercel (Recommended)

1. Push your repository to GitHub/GitLab/Bitbucket and import it in Vercel.
2. Add all required environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `NEXT_PUBLIC_SITE_URL`, and optional SMTP vars) in the Vercel dashboard.
3. Deploy — `npm run build` runs automatically.

### VPS / Node.js

```bash
npm install
npm run build
npm start
```

You can run it behind Nginx/Caddy using PM2:

```bash
pm2 start npm --name "brightants" -- start
pm2 save
```

---

## Security

- Admin routes (`/admin/*`) are protected in [`src/proxy.ts`](src/proxy.ts) using NextAuth JWT middleware (`role === 'admin'`).
- Admin API routes enforce session verification via `requireAdminSession()`.
- Passwords are hashed with `bcryptjs` (12 salt rounds) with timing-safe dummy comparison on unknown emails.
- Contact submissions use Zod schema validation and a honeypot spam field.
- Image uploads (`/api/admin/upload`) are limited to 5MB, verified and re-encoded with `sharp` (JPEG, PNG, WebP, GIF) to strip metadata and resize oversized images.
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `no-store` on `/admin/*`) are configured in [`next.config.js`](next.config.js).
