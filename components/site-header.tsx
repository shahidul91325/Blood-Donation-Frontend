"use client";

import Link from "next/link";
import { useState } from "react";
import { Droplet, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const publicLinks = [
  { label: "Donation Requests", href: "/blood-donation-requests" },
  { label: "Search Donors", href: "/search-donors" },
  { label: "Funding", href: "/funding" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2 text-base font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Droplet className="size-4" aria-hidden="true" />
          </span>
          Blood Donation
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {publicLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{link.label}</Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {user ? (
            <div className="relative">
              <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-2 rounded-full transition-opacity hover:opacity-80">
                <Avatar className="size-8">
                  <AvatarImage src={user.avatar ?? undefined} alt={user.name} />
                  <AvatarFallback className="text-xs">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
              </button>
              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                  <div className="absolute right-0 z-50 mt-2 w-48 rounded-xl border border-border bg-popover p-1 shadow-lg">
                    <div className="px-3 py-2 text-sm">
                      <p className="font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="my-1 h-px bg-border" />
                    <Link href="/dashboard" onClick={() => setDropdownOpen(false)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted">
                      <LayoutDashboard className="size-4" />Dashboard
                    </Link>
                    <button onClick={() => { setDropdownOpen(false); logout(); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive transition-colors hover:bg-muted">
                      <LogOut className="size-4" />Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" render={<Link href="/login" />}>Login</Button>
              <Button size="sm" render={<Link href="/register" />}>Join as Donor</Button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Button variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 pb-4 pt-2 md:hidden" aria-label="Mobile">
          {publicLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{link.label}</Link>
          ))}
          {user ? (
            <>
              <Link href="/dashboard" onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">Dashboard</Link>
              <button onClick={() => { setOpen(false); logout(); }} className="rounded-md px-3 py-2 text-left text-sm text-destructive transition-colors hover:bg-muted">Logout</button>
            </>
          ) : (
            <div className="mt-2 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1" render={<Link href="/login" />} onClick={() => setOpen(false)}>Login</Button>
              <Button size="sm" className="flex-1" render={<Link href="/register" />} onClick={() => setOpen(false)}>Join as Donor</Button>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
