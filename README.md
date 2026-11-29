# PVEnergyPlus Website

**Making Solar Available for All Nigerians** ☀️

A full-stack Next.js solar energy consulting website with an admin CMS dashboard.

---

## 🚀 Tech Stack

- **Frontend:** Next.js 15 (App Router) + Tailwind CSS
- **Database:** Neon PostgreSQL (serverless)
- **Auth:** NextAuth.js (email + password)
- **Hosting:** Vercel
- **Language:** TypeScript

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              ← Public landing page
│   ├── blog/                 ← Blog listing + posts
│   ├── xpanel/              ← 🔒 Admin dashboard (hidden route)
│   │   ├── login/
│   │   ├── dashboard/
│   │   ├── packages/
│   │   ├── enquiries/
│   │   ├── blog/
│   │   ├── testimonials/
│   │   └── gallery/
│   └── api/                  ← API routes
├── components/
│   ├── sections/             ← Public page sections
│   └── admin/                ← Admin UI components
└── lib/
    ├── db.ts                 ← Neon DB connection
    ├── auth.ts               ← NextAuth config
    └── utils.ts
```

---

## ⚙️ Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Neon Database
1. Go to [vercel.com](https://vercel.com) → Storage → Create Database → Neon
2. Copy your `DATABASE_URL`
3. Open the Neon SQL Editor and run `schema.sql` to create all tables

### 3. Configure Environment Variables
```bash
cp .env.local.example .env.local
```
Fill in all values in `.env.local`:
- `DATABASE_URL` — from Neon
- `NEXTAUTH_SECRET` — generate with `openssl rand -base64 32`
- `NEXTAUTH_URL` — `http://localhost:3000` for dev
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — your WhatsApp number

### 4. Create Admin User
Run this in Neon SQL Editor (replace with your details):
```sql
INSERT INTO users (email, password_hash, name, role)
VALUES (
  'admin@pvenergyplus.com',
  '$2b$10$HASH_HERE', -- generate with bcrypt
  'Admin',
  'admin'
);
```
Or use the seed script: `npm run db:push`

### 5. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

---

## 🔐 Admin Access

The admin portal is at `/xpanel/login` — this URL is intentionally not visible in the navbar.

**Hidden access tip:** Click the PVEnergyPlus logo **5 times quickly** on the public site to be redirected to the admin login.

---

## 🌐 Deploy to Vercel

```bash
npm run build  # Test build locally first
```

Then push to GitHub and import in Vercel. Add all environment variables in Vercel project settings.

---

## 📋 Admin Dashboard Features

| Section | Features |
|---------|----------|
| Dashboard | Live stats, recent enquiries |
| Packages | Add/edit/delete/hide solar packages |
| Enquiries | View leads, update status (new → contacted → converted) |
| Blog | Create/edit/publish articles |
| Testimonials | Add/manage customer reviews |
| Gallery | Manage installation photos |

---

## 🗄️ Database Schema

See `schema.sql` for the full schema. Tables:
- `users` — Admin accounts
- `packages` — Solar packages/products
- `package_items` — Equipment list per package
- `package_features` — Feature bullets per package
- `enquiries` — Customer quote requests
- `blog_posts` — Blog articles
- `testimonials` — Customer reviews
- `gallery_items` — Installation photos

---

## 📱 WhatsApp Integration

The floating WhatsApp button sends customers directly to your WhatsApp with a pre-filled message. Set your number in `.env.local`:
```
NEXT_PUBLIC_WHATSAPP_NUMBER=2348012345678
```

---

Built with ❤️ for the Nigerian solar market.
