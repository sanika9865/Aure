# Aure

A minimal Next.js ecommerce experience with Supabase authentication, customer
profiles, and persistent shopping carts.

## Supabase setup

1. Create a project at https://supabase.com/dashboard.
2. Open **SQL Editor**, create a query, paste `supabase/schema.sql`, and run it.
3. Open the project **Connect** dialog and copy the Project URL and Publishable
   key.
4. Duplicate `.env.local.example` as `.env.local` and add those values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
```

5. In **Authentication > URL Configuration**, use:

```text
Site URL: http://localhost:3000
Redirect URL: http://localhost:3000/**
```

6. To enable Google login, open **Authentication > Providers > Google**, add
   your Google OAuth credentials, and use the callback URL Supabase displays.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Vercel

Import the GitHub repository into Vercel and add both Supabase variables under
**Project Settings > Environment Variables**.

After deployment, update Supabase **Authentication > URL Configuration**:

```text
Site URL: https://your-domain.vercel.app
Redirect URL: https://your-domain.vercel.app/**
```

## Included flows

- Email/password signup and login
- Email confirmation callback
- Google OAuth entry point
- Protected account/profile page
- Persistent per-user shopping cart
- Quantity update and item removal
- Row Level Security policies
- Seeded Aure product catalog

Checkout and payment processing are intentionally not connected yet.
