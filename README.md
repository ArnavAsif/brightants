# BrightAnts — Agency Website

Premium agency website built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Prisma, and SQLite.

---

## Quick Start

### 1. Clone or extract the project

```bash
cd brightants
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your values:

```env
# Database (SQLite by default — no setup needed)
DATABASE_URL="file:./dev.db"

# NextAuth — generate a secret with: openssl rand -base64 32
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# Admin credentials (used during seeding)
ADMIN_EMAIL="admin@brightants.com"
ADMIN_PASSWORD="YourSecurePassword123!"

# Email (optional — forms still save to DB without this)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="your@gmail.com"
SMTP_PASS="your-app-password"
SMTP_FROM="BrightAnts <hello@brightants.com>"
ADMIN_EMAIL_NOTIFY="hello@brightants.com"
```

### 4. Set up the database

```bash
npm run db:push    # Create database schema
npm run db:seed    # Seed with admin user and sample data
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.
Open [http://localhost:3000/admin](http://localhost:3000/admin) for the admin panel.

---

## Admin Login

After seeding, log in at `/admin/login` with:
- **Email:** value of `ADMIN_EMAIL` in your `.env`
- **Password:** value of `ADMIN_PASSWORD` in your `.env`

---

## Project Structure

```
brightants/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Database seeder
├── public/
│   └── uploads/           # User-uploaded images
├── src/
│   ├── app/
│   │   ├── page.tsx               # Homepage
│   │   ├── services/page.tsx      # Services page
│   │   ├── about/page.tsx         # About page
│   │   ├── blog/
│   │   │   ├── page.tsx           # Blog index
│   │   │   └── [slug]/page.tsx    # Blog post
│   │   ├── contact/page.tsx       # Contact page
│   │   ├── admin/                 # Admin panel (auth-protected)
│   │   │   ├── page.tsx           # Dashboard
│   │   │   ├── login/page.tsx     # Login
│   │   │   ├── inquiries/         # Contact form submissions
│   │   │   ├── blog/              # Blog CRUD
│   │   │   └── settings/page.tsx  # Site settings
│   │   └── api/
│   │       ├── auth/              # NextAuth
│   │       ├── contact/           # Contact form endpoint
│   │       ├── blog/              # Blog API
│   │       └── admin/             # Admin APIs
│   ├── components/
│   │   ├── layout/       # Header, Footer
│   │   ├── home/         # Homepage section components
│   │   ├── shared/       # ContactForm, Button, Animations
│   │   └── admin/        # AdminSidebar, RichTextEditor
│   ├── lib/
│   │   ├── db.ts          # Prisma client
│   │   ├── auth.ts        # NextAuth config
│   │   ├── email.ts       # Nodemailer
│   │   └── utils.ts       # Utilities
│   └── types/
│       └── index.ts       # TypeScript types
```

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Hero, services, process, testimonials, contact form |
| Services | `/services` | Full services breakdown with deliverables |
| About | `/about` | Story, values, team approach |
| Blog | `/blog` | Article index |
| Blog Post | `/blog/[slug]` | Individual article |
| Contact | `/contact` | Contact form + FAQ |
| Admin Login | `/admin/login` | Secure login |
| Dashboard | `/admin` | Overview & stats |
| Inquiries | `/admin/inquiries` | Form submissions |
| Blog CMS | `/admin/blog` | Create/edit/delete posts |
| Settings | `/admin/settings` | Site content & SEO |

---

## Admin Features

- **Dashboard** — inquiry count, post stats, recent submissions
- **Inquiries** — view, status management (new/read/replied/archived), internal notes, reply via email
- **Blog** — rich text editor (TipTap), draft/publish workflow, SEO fields, slug management
- **Settings** — site name, contact info, homepage content, SEO defaults, social links

---

## Design System

**Colors**
- Background: `#F5F4EF` (warm parchment)
- Text: `#0F0F0E` (near black)
- Accent: `#C6FF00` (electric lime)
- Dark: `#111110` (pitch black — hero, footer)
- Muted: `#8A8880`
- Border: `#E0DED7`

**Fonts**
- Display: Cormorant Garamond (serif, editorial)
- Body/UI: Inter (clean, modern)

**Animation library:** Framer Motion
- Scroll-reveal on all sections
- Staggered list animations
- Smooth page transitions
- Marquee for service names

---

## Email Setup

Email is optional — form submissions always save to the database.

For Gmail:
1. Enable 2FA on your Google account
2. Create an App Password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Use that password as `SMTP_PASS`

For production, consider [Resend](https://resend.com), [SendGrid](https://sendgrid.com), or [Mailgun](https://mailgun.com).

---

## Deployment

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Set all `.env` variables in the Vercel dashboard. For production database, switch to PostgreSQL:

```
DATABASE_URL="postgresql://user:password@host:5432/brightants"
```

Update `prisma/schema.prisma` provider to `postgresql`.

### Option 2: VPS / Shared Hosting (Node.js)

```bash
# Build
npm run build

# Start production server
npm start

# Or use PM2 for process management
npm install -g pm2
pm2 start npm --name "brightants" -- start
pm2 save
pm2 startup
```

Set up a reverse proxy (Nginx/Apache) pointing to port 3000.

### Option 3: Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t brightants .
docker run -p 3000:3000 --env-file .env brightants
```

---

## Switching to PostgreSQL

1. Change `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. Update `DATABASE_URL` in `.env`

3. Re-run migrations:
   ```bash
   npm run db:push
   npm run db:seed
   ```

---

## Development Commands

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Apply schema to database
npm run db:studio    # Open Prisma Studio (database GUI)
npm run db:seed      # Seed database with admin + sample data
```

---

## Customisation

### Update brand colors
Edit `tailwind.config.ts` → `theme.extend.colors`

### Update homepage copy
The hero headline, subline, and section copy can be updated either:
- Directly in the component files under `src/components/home/`
- Via the Settings page in the admin panel (for hero content)

### Add new blog posts
1. Log into `/admin`
2. Go to Blog → New post
3. Write in the rich text editor, add SEO fields, publish

### Update contact email
Set `ADMIN_EMAIL_NOTIFY` in `.env` to receive form notifications.

---

## Security

- Admin routes protected by NextAuth session middleware
- Passwords hashed with bcrypt (12 rounds)
- Contact form has honeypot spam protection + Zod validation
- API routes validate session before any write operation
- File uploads restricted to images, max 5MB

---

Built with ❤️ for BrightAnts.
