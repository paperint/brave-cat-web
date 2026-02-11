# Brave Cat - Game Management Platform

A full-stack game management platform built with **Next.js 14**, featuring a multi-platform game (Web, iOS, Android), real-time analytics dashboard, ad campaign management, in-app purchase system, and a comprehensive admin panel.

## Live Demo

**Website:** [https://brave-cat-web.vercel.app/](https://brave-cat-web.vercel.app/)

### Admin Panel Access

Navigate to `/admin` or `/login` to access the admin dashboard.

| Field    | Value                    |
| -------- | ------------------------ |
| Email    | `bcadmin@tomitech24.com` |
| Password | `braveCat@dmin`          |

---

## Tech Stack

| Category           | Technologies                                     |
| ------------------ | ------------------------------------------------ |
| **Framework**      | Next.js 14, React 18, TypeScript                 |
| **Database**       | MongoDB, Prisma ORM                              |
| **Authentication** | NextAuth.js, Google OAuth, JWT, Bcrypt           |
| **UI**             | Tailwind CSS, Radix UI, shadcn/ui, Framer Motion |
| **Charts**         | ECharts                                          |
| **Forms**          | React Hook Form, Zod                             |
| **Cloud**          | AWS S3 (ad file storage), Vercel (deployment)    |
| **Analytics**      | Google Analytics, ContentsSquare                 |
| **i18n**           | next-intl                                        |

---

## Features

### Game System

- Multi-platform game variants (Brave Cat & LazyyCat)
- Player progression with 10 expertise levels
- 21 weapons with upgrade system
- Multi-world structure with stage completion and star ratings
- Weekly leaderboard with automatic reset
- Guest and registered user support

### Admin Dashboard

- **User Analytics** - Total users, device breakdown, engagement metrics, calendar heatmap
- **Revenue Analytics** - Purchase transactions, code redemptions, daily/weekly/monthly trends
- **Ad Analytics** - View/skip/finish tracking, device breakdown, campaign performance
- **Game Analytics** - World/stage progression, player statistics

### Ad Campaign Management

- Create, schedule, and manage ad campaigns with start/end dates
- Upload ad files to AWS S3
- Track views, skips, finishes, and closes per device

### Code Reward System

- Generate and distribute redeemable reward codes
- Track redemption and expiration
- Condition-based reward configurations

### In-App Purchases

- Weapon packs, Gold packs, and Special packs
- Purchase transaction logging and inquiry
- Device-based purchase tracking

### Authentication & Security

- Guest users (UUID-based, no credentials required)
- Google OAuth via NextAuth.js
- Admin accounts with bcrypt password hashing
- JWT access/refresh token rotation
- CSP headers and frame security

---

## Project Structure

```
brave-cat-nextjs/
├── app/
│   ├── (root)/              # Public pages (home, FAQ, privacy, terms)
│   ├── admin/               # Admin panel (dashboard, users, ads, codes, purchases, game-logs)
│   ├── api/
│   │   ├── auth/            # NextAuth endpoints
│   │   ├── v1.0.0/          # API v1 routes
│   │   └── v2.0.0/          # API v2 routes (+ Apple OAuth)
│   ├── game/                # Game iframe wrapper
│   ├── lazycat/             # LazyyCat game variant
│   └── login/               # Login page
├── components/ui/           # shadcn/ui components
├── lib/                     # Utilities (db, auth, tokens, helpers)
├── constant/                # App constants
├── hook/                    # Custom React hooks
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed data
├── public/                  # Static game assets (brave-cat, lazyyycat)
└── generated/               # Auto-generated Prisma client
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- MongoDB database (local or Atlas)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd brave-cat-nextjs

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your credentials (see Environment Variables section)

# Generate Prisma client
npx prisma generate

# Seed the database with initial data
npx prisma db seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<database>

# App
NEXT_PUBLIC_APP_VERSION=2.1.2
NEXT_PUBLIC_BASE_URI=http://localhost:3000

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<your-random-secret>

# Google OAuth
GOOGLE_CLIENT_ID=<your-google-client-id>
GOOGLE_CLIENT_SECRET=<your-google-client-secret>

# JWT
SECRET=<secret-key>
ACCESS_TOKEN_SECRET=<access-token-secret>
REFRESH_TOKEN_SECRET=<refresh-token-secret>

# AWS S3 (for ad file uploads)
AWS_ACCESS_KEY_ID=<your-aws-key>
AWS_SECRET_ACCESS_KEY=<your-aws-secret>
AWS_BUCKET_NAME=<your-bucket-name>
```

### Available Scripts

| Command         | Description                                     |
| --------------- | ----------------------------------------------- |
| `npm run dev`   | Start development server                        |
| `npm run build` | Generate Prisma client and build for production |
| `npm start`     | Start production server                         |
| `npm run lint`  | Run ESLint                                      |

---

## API Overview

The API is versioned (`v1.0.0` and `v2.0.0`) and organized by domain:

| Endpoint Group             | Description                                                   |
| -------------------------- | ------------------------------------------------------------- |
| `/api/auth`                | NextAuth authentication                                       |
| `/api/v1.0.0/users`        | User management (guest, Google, admin)                        |
| `/api/v1.0.0/game`         | Game operations (start, end, leaderboard, weapons, purchases) |
| `/api/v1.0.0/ads`          | Ad campaign CRUD and file management                          |
| `/api/v1.0.0/code-rewards` | Code reward creation and redemption                           |
| `/api/v1.0.0/dashboard`    | Analytics endpoints (users, revenue, ads)                     |
| `/api/v1.0.0/purchase`     | Purchase transactions                                         |

---

## Deployment

### Vercel (Recommended)

1. Push the repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Docker

```bash
# Build and run with Docker Compose
docker-compose up --build
```

The app will be available on port 80.

---

## Database Schema

Key models in the MongoDB database:

- **User / GuestUser / AdminUser** - Multi-type user system
- **PlayerData / PlayerWeapon / PlayerWorld / PlayerStage** - Game progression
- **GameTransactions / PurchaseTransactions / AdsTransactions** - Activity logging
- **CodeReward / Reward / ConditionReward** - Reward system
- **Ads** - Ad campaign definitions
- **M_PlayerExpertise / M_WeaponExpertise / M_Weapon / M_Pack** - Master data

---

## Seed Data

Running `npx prisma db seed` populates the database with:

- 1 Admin account
- 10 Player expertise levels (EXP and gold requirements)
- 9 Weapon expertise levels
- 21 Weapons with varying costs
- 7 Purchasable packs (Weapon, Gold, Special)
- 2 Condition reward configurations
