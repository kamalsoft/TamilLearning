"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

const NAV = [
  { href: "/home", label: "Home" },
  { href: "/alphabet", label: "Alphabet" },
  { href: "/words", label: "Words" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
];

// Production URLs end in "/" (trailingSlash), development URLs do not. Compare without it.
const normalize = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);

// Welcome and onboarding are full-screen flows without navigation.
const BARE = new Set(["/", "/onboarding"]);

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = normalize(usePathname());
  if (BARE.has(pathname)) return <>{children}</>;

  const links = NAV.map((n) => (
    <Link key={n.href} href={n.href} className="nav-link" aria-current={pathname === n.href ? "page" : undefined}>
      {n.label}
    </Link>
  ));

  return (
    <div className="shell">
      <nav className="side-nav" aria-label="Main">{links}</nav>
      <div className="shell-main">
        <header className="app-top">
          <Link href="/home" className="brand-link tamil" aria-label="தமிழ் TAMIZH, home">தமிழ் <small>TAMIZH</small></Link>
          <ThemeSwitcher compact />
        </header>
        <main className="main" id="main">{children}</main>
      </div>
      <nav className="bottom-nav" aria-label="Main">{links}</nav>
    </div>
  );
}
