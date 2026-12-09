"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const NAV = [
  { href: "/home", label: "Home" },
  { href: "/alphabet", label: "Alphabet" },
  { href: "/words", label: "Words" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
];

// Welcome and onboarding are full-screen flows without navigation.
const BARE = new Set(["/", "/onboarding"]);

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (BARE.has(pathname)) return <>{children}</>;

  const links = NAV.map((n) => (
    <Link key={n.href} href={n.href} className="nav-link" aria-current={pathname === n.href ? "page" : undefined}>
      {n.label}
    </Link>
  ));

  return (
    <div className="shell">
      <nav className="side-nav" aria-label="Main">
        <p className="brand tamil">தமிழ் <small>TAMIZH</small></p>
        {links}
      </nav>
      <main className="main" id="main">{children}</main>
      <nav className="bottom-nav" aria-label="Main">{links}</nav>
    </div>
  );
}
