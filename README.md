# Blood Donation Application — Frontend

Web interface for the Blood Donation Application, connecting voluntary blood donors with people and hospitals that need blood.

## Project Overview

This frontend is a Next.js 16 App Router application built with React 19 and TypeScript. It provides public pages for browsing donation requests, searching donors, and contributing funds, plus a private role-based dashboard for managing profiles, donation requests, and platform administration.

The frontend communicates with a separate Express.js backend repository over HTTP/JSON using Axios with credentials. Authentication state is managed via httpOnly session cookies issued by the backend.

**Companion repository:** `blood-donation-backend` (separate repository)

## Project Purpose

Connect voluntary blood donors with people and hospitals that need blood through:

- A public-facing site for discovering donation requests, searching donors, and making financial contributions.
- A private, role-based dashboard for donors, volunteers, and administrators to manage profiles, donation requests, users, and platform data.

## Live Demo URL

Not provided

## Key Features

| Feature | Description |
|---|---|
| Landing Page | Hero banner, featured donation requests, contact form, auth-aware navigation |
| Authentication | Login and registration with cascading Bangladesh district/upazila selection |
| Donor Search | Filter active donors by blood group, district, and upazila across 64 districts and 495 upazilas |
| Donation Requests | Browse pending requests publicly, view details, volunteer to donate |
| Funding | Stripe-powered contributions with payment history and total raised |
| AI Chatbot | Floating chat widget for blood donation questions (Gemini-powered, backend-served) |
| Role-Based Dashboard | Stats overview, profile management, donation request CRUD |
| Admin Panel | User management (block/unblock, role changes), all requests oversight |
| Dark Mode | System-aware theme toggle with next-themes |
| Responsive Design | Mobile, tablet, and desktop layouts |

## User Roles and Permissions

| Role | Description |
|---|---|
| **Donor** | Default role on registration. Can create and manage own donation requests, view public requests, donate to others' requests, and update own profile. |
| **Volunteer** | Can view all donation requests and update their status (done/canceled). Cannot manage users or edit other request details. |
| **Admin** | Full platform access. Can manage all users (block/unblock, change roles), view and manage all donation requests, and access dashboard statistics. |

All users start with the `donor` role and `active` status by default. Admin and volunteer roles must be assigned by an existing admin.

## Main Application Pages and Dashboard Features

### Public Pages

| Route | Access | Description |
|---|---|---|
| `/` | Public | Landing page with banner, featured requests, contact form |
| `/login` | Public | Login form |
| `/register` | Public | Registration form with avatar upload and location selection |
| `/blood-donation-requests` | Public | Browse pending donation requests with pagination |
| `/blood-donation-requests/[id]` | Public | Request details; donate action requires login |
| `/search-donors` | Public | Search donors by blood group, district, upazila |
| `/funding` | Public | Contribute funds via Stripe, view payment history (login required to contribute) |

### Private Dashboard Pages

| Route | Access | Description |
|---|---|---|
| `/dashboard` | Auth | Role-based dashboard home with statistics and recent requests |
| `/dashboard/profile` | Auth | View and edit profile (email is read-only) |
| `/dashboard/create-donation-request` | Auth | Create a new donation request |
| `/dashboard/my-donation-requests` | Auth | Manage own requests with filters, pagination, edit, cancel, delete |
| `/dashboard/edit-donation-request/[id]` | Auth | Edit own donation request (owner only) |
| `/dashboard/all-users` | Admin | User management: block/unblock, promote/demote, make admin |
| `/dashboard/all-blood-donation-request` | Admin / Volunteer | View all requests, update status (done/canceled) |

## Authentication and Authorization

### Authentication Flow

1. User registers or logs in via `/login` or `/register`.
2. The backend issues an httpOnly session cookie (`bd_token`) containing a JWT.
3. The frontend `AuthProvider` restores the session on mount by calling `GET /api/auth/me`.
4. Protected pages check the restored session and redirect unauthenticated users to `/login`.
5. API requests include credentials (`withCredentials: true`) so the session cookie is sent cross-origin.
6. Logging out clears the cookie and resets frontend auth state.

### Cookie Configuration

| Attribute | Value |
|---|---|
| Name | `bd_token` |
| HttpOnly | Yes |
| Path | `/` |
| SameSite | `None` |
| Secure | Yes |

### Authorization

- Route protection is enforced client-side via `useAuth` and server-side via backend middleware (`requireAuth`, `requireActive`, `requireRole`).
- Blocked users cannot create donation requests.
- Request owners can edit/delete their own requests; admins can manage all requests and users.

## Frontend Technologies and Packages

| Package | Version | Purpose |
|---|---|---|
| Next.js | 16.5.3 | React framework (App Router, Turbopack) |
| React | 19.3.1 | UI library |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | 4.3.3 | Utility-first styling |
| shadcn/ui (base-nova) | 4.24.1 | Component library |
| Base UI | 1.9.0 | Headless UI primitives |
| Axios | ^1.22.0 | HTTP client with credentials |
| Sonner | ^2.0.8 | Toast notifications |
| Lucide React | ^1.94.0 | Icons |
| next-themes | ^0.4.6 | Dark mode |
| react-hook-form | ^7.93.0 | Form management |
| zod | ^4.6.7 | Form validation |
| framer-motion | ^15.0.3 | Animations |
| recharts | ^3.11.3 | Charts |
| @hookform/resolvers | ^7.0.22 | Zod resolver for react-hook-form |
| cn | ^0.5.2 | Class name utility |
| class-variance-authority | ^0.7.1 | Component variant styling |
| tw-animate-css | ^1.5.0 | Animation CSS |

## Project Folder Structure

```
blood-donation-frontend/
├── README.md
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── components.json
├── .env.example
├── .env.local (gitignored — never commit)
├── .gitignore
├── proxy.ts                          # Next.js middleware (pass-through)
├── app/
│   ├── layout.tsx                    # Root layout with providers
│   ├── page.tsx                      # Landing page
│   ├── globals.css
│   ├── error.tsx / not-found.tsx / global-error.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── blood-donation-requests/
│   │   ├── page.tsx                  # Public request listing
│   │   ├── loading.tsx
│   │   └── [id]/
│   │       ├── page.tsx              # Request detail + donate
│   │       ├── detail.tsx
│   │       └── loading.tsx
│   ├── search-donors/
│   │   ├── page.tsx
│   │   └── loading.tsx
│   ├── funding/
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   └── funding-client.tsx
│   └── dashboard/
│       ├── layout.tsx                # Dashboard shell (auth-aware)
│       ├── loading.tsx / error.tsx
│       ├── page.tsx                  # Dashboard home with stats
│       ├── profile/page.tsx          # View and edit profile
│       ├── create-donation-request/page.tsx
│       ├── my-donation-requests/page.tsx
│       ├── edit-donation-request/[id]/page.tsx
│       ├── all-users/page.tsx        # Admin: user management
│       └── all-blood-donation-request/page.tsx  # Admin/Volunteer
├── components/
│   ├── site-header.tsx               # Auth-aware navigation
│   ├── site-footer.tsx
│   ├── chatbot.tsx                   # Floating Gemini chat widget
│   ├── contact-form.tsx
│   ├── motion.tsx                    # Framer Motion helpers
│   ├── theme-toggle.tsx
│   ├── loading-spinner.tsx
│   ├── providers/providers.tsx       # Theme + Auth providers
│   └── ui/                           # shadcn/ui components
├── lib/
│   ├── api.ts                        # Axios client + error helpers
│   ├── types.ts                      # TypeScript types
│   └── utils.ts                      # cn() utility
├── hooks/
│   └── use-auth.tsx                  # Auth state + session restoration
└── data/
    └── bangladesh-locations.json     # 64 districts, 495 upazilas
```

## Installation and Local Setup

```bash
# Clone the repository
git clone https://github.com/shahidul91325/Blood-Donation-Frontend.git
cd blood-donation-frontend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env.local
# Edit .env.local and set NEXT_PUBLIC_API_URL to your backend URL

# Start development server
npm run dev

# The app runs on http://localhost:3000
```

## Environment Variables

| Variable | Required | Description | Example |
|---|---|---|---|
| `NEXT_PUBLIC_API_URL` | Yes | Backend API base URL | `http://localhost:5000/api` |

**Note:** Secret values must never be committed. Only `NEXT_PUBLIC_*` variables are exposed to the browser.

## Development and Production Build Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server with Turbopack (port 3000) |
| `npm run build` | Create production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Backend API Configuration

The frontend expects a backend API at `NEXT_PUBLIC_API_URL`. All API calls are made through a centralized Axios client in `lib/api.ts` with `withCredentials: true`, ensuring the session cookie is sent with cross-origin requests.

The backend repository (`blood-donation-backend`) is a separate project and must be running for the frontend to function. See the backend README for setup instructions.

## UI/UX and Responsive Design

- **Design system:** shadcn/ui with base-nova style and neutral base color.
- **Responsive breakpoints:** Mobile hamburger menu, tablet two-column grids, desktop three-column grids.
- **Dark mode:** System-aware theme with manual toggle (next-themes).
- **Loading states:** Skeleton placeholders and full-page spinners.
- **Empty states:** Informative messages with action buttons (e.g., "No donation requests found").
- **Error states:** Toast notifications via sonner and dedicated error pages.
- **Animations:** Framer Motion fade-in and stagger containers.

## Security Considerations

- Session token (`bd_token`) is stored in an httpOnly cookie, inaccessible to JavaScript.
- `withCredentials: true` ensures cookies are sent with cross-origin API requests.
- `SameSite=None; Secure` cookie attributes support cross-origin transmission over HTTPS.
- Only `NEXT_PUBLIC_*` environment variables are exposed to the browser.
- No API keys, secrets, or credentials are stored in frontend source code.
- Route protection is enforced on both the frontend (client-side redirects) and the backend (server-side middleware).

## Future Improvements

The following are identified suggestions, not implemented features:

- Download search results as PDF.
- Daily, weekly, and monthly donation request charts (recharts is installed but not yet used for admin dashboard charts).
- Expanded animation usage with Framer Motion.
- Email verification and password reset flows (explicitly excluded from current scope).

---

Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.
