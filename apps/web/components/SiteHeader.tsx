"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { ART } from "@/lib/art";

// One header for every page: the logo, icon links to the main sections, the learning-style switcher, and the start action.
// Each link shows its icon with its name.
const NAV = [
  { href: "/home", label: "Home", icon: "🏠" },
  { href: "/alphabet", label: "Letters", icon: "🔤" },
  { href: "/words", label: "Words", icon: "📚" },
  { href: "/speak", label: "Speak", icon: "🗣️" },
  { href: "/progress", label: "Progress", icon: "📈" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

const normalize = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);

export function SiteHeader() {
  const pathname = normalize(usePathname());
  return (
    <header className="site-header">
      <Link href="/" className="brand-logo" aria-label="TAMIZH home">
        <Image src={ART.brandLogo} alt="" width={152} height={40} priority />
      </Link>
      <nav aria-label="Main" className="site-nav">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined} className="site-link">
            <span aria-hidden="true">{n.icon}</span> {n.label}
          </Link>
        ))}
      </nav>
      <div className="site-tools">
        <ThemeSwitcher compact />
        {pathname !== "/" && pathname !== "/onboarding" && <Link className="btn primary site-cta" href="/onboarding">Start learning</Link>}
      </div>
    </header>
  );
}
