# 🔥 Sizzling PorkBarn

A production-ready, full-stack restaurant ordering platform for Nairobi's best pork choma, BBQ and wet fry — built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Firebase.

Live domain used for all auth email links: **https://sizzling-porkburn-hub.vercel.app**

---

## ✨ What's included

- Animated marketing homepage (hero, floating cards, popular meals, testimonials, gallery, contact + map)
- Full menu with categories, search, sort, quantity selectors, favourites
- Cart with coupon codes, delivery fee & VAT calculation
- Checkout with M-Pesa STK Push, Card (placeholder), and Cash on Delivery
- PDF receipt generation + emailed receipts
- Firebase Authentication (email/password) with **mandatory email verification**, forgot password, remember me
- User profiles (editable name/phone/address/photo — email locked after signup)
- Order history with downloadable receipts
- Full admin dashboard: stats, products CRUD with image upload, orders + status updates, users, coupons, reports/analytics with charts, CSV export, notification broadcast centre
- Firestore + Storage security rules
- SEO: dynamic metadata, sitemap.xml, robots.txt, Open Graph & Twitter cards
- Fully responsive, accessible, animated with Framer Motion + Tailwind

---

## 🧩 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Auth / DB / Storage | Firebase Authentication, Firestore, Storage |
| Charts | Recharts |
| PDF | jsPDF |
| Payments | M-Pesa Daraja STK Push (server route, real integration) |
| Email | Resend (server route, real integration) |

---

## ⚠️ Two things need YOUR credentials before they go fully live

Everything in this codebase is real, working code — nothing is a mocked stub — but two integrations call out to third-party services that require secrets only you can provide:

1. **M-Pesa STK Push** (`/api/mpesa/stkpush`, `/api/mpesa/callback`) — needs a Safaricom Daraja app (consumer key/secret, shortcode, passkey). Get one at https://developer.safaricom.co.ke. Until configured, checkout will show a clear error instead of silently failing.
2. **Receipt emails** (`/api/send-receipt`) — needs a [Resend](https://resend.com) API key. Firebase's own **verification/reset emails work out of the box** with no extra setup — only the post-purchase receipt email needs this.

Card payments are wired as a UI placeholder — swap in Stripe or Paystack's checkout session API in `src/app/checkout/page.tsx` when you're ready.

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Firebase project

1. Go to the [Firebase Console](https://console.firebase.google.com) → Create Project.
2. Enable **Authentication** → Sign-in method → Email/Password.
3. Enable **Firestore Database** (production mode).
4. Enable **Storage**.
5. In Project Settings → General, register a Web App and copy the config values.

### 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in your Firebase config, admin emails, and (optionally) M-Pesa/Resend keys. See comments inside the file for where to get each value.

**Important:** `NEXT_PUBLIC_SITE_URL` must always stay `https://sizzling-porkburn-hub.vercel.app` (or your real production domain) — this is the domain Firebase uses to build email verification and password reset links. Never point it at `localhost`.

Also add this same URL under **Firebase Console → Authentication → Settings → Authorized domains**.

### 4. Deploy security rules

Install the Firebase CLI if you haven't:

```bash
npm install -g firebase-tools
firebase login
firebase use --add   # select your project
firebase deploy --only firestore:rules,storage:rules,firestore:indexes
```

### 5. Seed the menu (optional but recommended)

```bash
npm run seed
```

This populates the `products` collection in Firestore from `scripts/seed.mjs`. Without seeding, the app still works — it falls back to local sample menu data — but seeding lets you manage products via the Admin dashboard.

### 6. Make yourself an admin

Add your email to `NEXT_PUBLIC_ADMIN_EMAILS` in `.env.local` **before** you sign up. Any account created with a matching email is automatically granted the `admin` role in Firestore. You can also promote other users later from **Admin → Users**.

### 7. Run locally

```bash
npm run dev
```

Visit http://localhost:3000. (Auth email links will still point at the production domain per the requirement above — that's expected.)

---

## 📦 Deploying to Vercel

1. Push this repo to GitHub.
2. Import it into [Vercel](https://vercel.com/new).
3. Add all variables from `.env.local` in **Project Settings → Environment Variables**.
4. Set the production domain to `sizzling-porkburn-hub.vercel.app` (or update `NEXT_PUBLIC_SITE_URL` and all hard-coded references in `src/app/layout.tsx`, `sitemap.ts`, and `robots.ts` if using a different domain).
5. Deploy.

---

## 🗂 Project Structure

```
src/
  app/                  → Next.js App Router pages & API routes
    admin/              → Admin dashboard (products, orders, users, coupons, reports, notifications)
    api/                → M-Pesa STK push/callback, receipt email
    cart/ checkout/ menu/ login/ signup/ profile/ orders/ ...
  components/
    layout/              → Header, Footer, LoadingScreen
    home/                 → Hero, PopularMeals, WhyChooseUs, Testimonials, Gallery, Contact
    menu/ cart/ auth/ ui/
  context/                → AuthContext, CartContext
  lib/                    → firebase.ts, utils.ts, menuData.ts, receipt.ts
  types/                  → Shared TypeScript interfaces
scripts/seed.mjs          → Firestore product seeding script
firestore.rules / storage.rules / firestore.indexes.json / firebase.json
```

---

## 🔐 Security Notes

- Firestore rules restrict product/coupon/user-role writes to admins only (see `firestore.rules`).
- A user can edit their own profile but **cannot** change their own `role` or `email` field — enforced at the rules layer, not just the UI.
- Admin routes are guarded client-side (`AdminRoute`) **and** server-side via Firestore rules — never rely on the UI guard alone.
- All forms validate input (email format, Kenyan phone format, password length) before submission.
- M-Pesa and email API routes run server-side only; secrets never reach the client bundle.

---

## 🎨 Design Tokens

| Role | Hex |
|---|---|
| Primary | `#D62828` |
| Secondary | `#F77F00` |
| Accent | `#FCBF49` |
| Background | `#FFF8F0` |
| Dark | `#2B2D42` |

Fonts: **Poppins** (display/headings) and **Montserrat** (body).

---

## 📝 License

Built for Sizzling PorkBarn. Customize freely for your own restaurant.
