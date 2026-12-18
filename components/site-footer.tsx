import Link from "next/link";
import { Droplet } from "lucide-react";

const footerLinks = [
  { label: "Donation Requests", href: "/blood-donation-requests" },
  { label: "Search Donors", href: "/search-donors" },
  { label: "Funding", href: "/funding" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-2 text-base font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Droplet className="size-4" aria-hidden="true" />
            </span>
            Blood Donation
          </Link>
          <p className="text-sm leading-6 text-muted-foreground">
            A simple platform connecting voluntary blood donors with people in
            need of blood.
          </p>
        </div>

        <nav className="space-y-3" aria-label="Footer explore">
          <h3 className="text-sm font-semibold">Explore</h3>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        <nav className="space-y-3" aria-label="Footer quick links">
          <h3 className="text-sm font-semibold">Quick Links</h3>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; 2024 Blood Donation. All rights reserved.</p>
          <p>
            Built with{" "}
            <Link
              href="https://nextjs.org"
              className="transition-colors hover:text-foreground"
            >
              Next.js
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
