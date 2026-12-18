import Link from "next/link";
import { Droplet } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "How it works", href: "#join" },
  { label: "Find donors", href: "#featured" },
  { label: "Contact", href: "#contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div className="max-w-sm space-y-3">
          <div className="flex items-center gap-2 text-base font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Droplet className="size-4" aria-hidden="true" />
            </span>
            Blood Donation
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            A simple platform connecting voluntary blood donors with people in
            need of blood.
          </p>
        </div>

        <nav
          className="flex flex-col gap-2 text-sm text-muted-foreground md:items-end"
          aria-label="Footer"
        >
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© Blood Donation. All rights reserved.</p>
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
