"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

// One header for every page: brand, the main links, the learning-style switcher, and the start action.
const NAV = [
  { href: "/home", label: "Home" },
  { href: "/alphabet", label: "Letters" },
  { href: "/words", label: "Words" },
  { href: "/speak", label: "Speak" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
];

const normalize = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);

export function SiteHeader() {
  const pathname = normalize(usePathname());
  return (
    <header className="site-header">
      <Link href="/" className="site-brand tamil" aria-label="தமிழ் TAMIZH, home">தமிழ் <small>TAMIZH</small></Link>
      <nav aria-label="Main" className="site-nav">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>{n.label}</Link>
        ))}
      </nav>
      <div className="site-tools">
        <ThemeSwitcher compact />
        <Link className="btn primary site-cta" href="/onboarding">Start learning</Link>
      </div>
    </header>
  );
}
