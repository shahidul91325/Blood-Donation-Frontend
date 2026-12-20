import { NextResponse } from "next/server";

/**
 * Next.js middleware proxy (Next.js 16 convention: `proxy.ts`).
 *
 * Auth state is managed client-side via `AuthProvider`/`useAuth`, which
 * calls `GET /api/auth/me` to restore the session from the httpOnly cookie
 * set by the Express backend. The backend cookie (`bd_token`) is scoped to
 * the API host (e.g. `localhost:5000`), so it is NOT sent to the Next.js
 * host (e.g. `localhost:3000`) and cannot be read here. Server-side cookie
 * checks would always miss and wrongly redirect authenticated users.
 *
 * This middleware is a pass-through; route protection happens in the
 * dashboard layout and page components after `refreshUser()` resolves.
 */
export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
