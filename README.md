# Blood Donation Application — Frontend

Web interface for the Blood Donation Application, connecting voluntary blood donors with people and hospitals that need blood.

## Purpose

This frontend provides public pages for browsing donation requests, searching donors, and contributing funds, plus a role-based dashboard for managing profiles, donation requests, and users. Built with Next.js 16 App Router and React 19.

## Key Features

- **Landing Page** — Hero section, featured donation requests, contact form, auth-aware navigation
- **Authentication** — Login and registration with cascading Bangladesh district/upazila selection
- **Donor Search** — Filter by blood group, district, and upazila across 64 districts and 495 upazilas
- **Donation Requests** — Browse pending requests publicly, view details, volunteer to donate
- **Funding** — Stripe-powered donations with payment history and total raised
- **AI Chatbot** — Floating chat widget for blood donation questions (Gemini-powered)
- **Role-Based Dashboard** — Stats overview, profile management, donation request CRUD
- **Admin Panel** — User management (block/unblock, role changes), all requests oversight
- **Dark Mode** — System-aware theme toggle with next-themes
- **Responsive Design** — Mobile, tablet, and desktop layouts with collapsible sidebar

## Tech Stack

| Package | Version | Purpose |
|---|---|---|
| Next.js | 16.0.4 | React framework (App Router) |
| React | 19.1.0 | UI library |
| TypeScript | 5.8.3 | Type safety |
| Tailwind CSS | 4.1.11 | Utility-first styling |
| shadcn/ui (base-nova) | — | Component library |
| Base UI | 1.1.1 | Headless components |
| Axios | 1.9.0 | HTTP client |
| Sonner | 2.0.3 | Toast notifications |
| Lucide React | 0.525.0 | Icons |
| next-themes | 0.4.6 | Dark mode |

## Getting Started

```bash
npm install
cp .env.example .env.local   # Fill in your values
npm run dev                   # Start development server (port 3000)
```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Yes | Backend API URL (e.g. `http://localhost:5000/api`) |

## Scripts

```bash
npm run dev         # Development server with hot reload
npm run build       # Production build
npm run start       # Serve production build
npm run lint        # Run ESLint
```

## Routes

| Path | Access | Description |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Public | Login form |
| `/register` | Public | Registration form |
| `/blood-donation-requests` | Public | Browse pending donation requests |
| `/blood-donation-requests/[id]` | Public | Request details + donate action |
| `/search-donors` | Public | Search donors by blood group and location |
| `/funding` | Public | Contribute funds via Stripe, view history |
| `/dashboard` | Auth | Role-based dashboard home with stats |
| `/dashboard/profile` | Auth | View and edit profile |
| `/dashboard/create-donation-request` | Auth | Create a new donation request |
| `/dashboard/my-donation-requests` | Auth | Manage own donation requests |
| `/dashboard/all-blood-donation-request` | Admin/Vol | Manage all donation requests |
| `/dashboard/all-users` | Admin | User management |
