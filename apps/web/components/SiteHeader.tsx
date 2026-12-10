"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { ART } from "@/lib/art";

// Wide screens: the pill bar lists every page. Phones: a bottom bar with the five main pages and a More sheet for the rest.
const NAV = [
  { href: "/home", label: "Home", icon: "🏠" },
  { href: "/alphabet", label: "Letters", icon: "🔤" },
  { href: "/words", label: "Words", icon: "📚" },
  { href: "/speak", label: "Speak", icon: "🗣️" },
  { href: "/combined", label: "Chart", icon: "🔡" },
  { href: "/progress", label: "Progress", icon: "📈" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
  { href: "/about", label: "About", icon: "ℹ️" },
];
const BOTTOM = NAV.slice(0, 4);
const MORE = NAV.slice(4);

const normalize = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);

export function SiteHeader() {
  const pathname = normalize(usePathname());
  const [moreOpen, setMoreOpen] = useState(false);
  const close = () => setMoreOpen(false);
  const moreActive = MORE.some((n) => n.href === pathname);

  return (
    <>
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
        </div>
      </header>

      {moreOpen && (
        <div id="more-sheet" className="more-sheet" role="dialog" aria-label="More pages">
          {MORE.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} aria-current={pathname === n.href ? "page" : undefined} className="more-link">
              <span aria-hidden="true">{n.icon}</span> {n.label}
            </Link>
          ))}
          <div className="more-tools">
            <ThemeSwitcher compact />
          </div>
        </div>
      )}

      <nav aria-label="Quick links" className="bottom-nav">
        {BOTTOM.map((n) => (
          <Link key={n.href} href={n.href} onClick={close} aria-current={pathname === n.href ? "page" : undefined} className="bottom-link">
            <span className="bottom-icon" aria-hidden="true">{n.icon}</span>
            <span>{n.label}</span>
          </Link>
        ))}
        <button type="button" className="bottom-link" aria-expanded={moreOpen} aria-controls="more-sheet" aria-current={moreActive ? "page" : undefined} onClick={() => setMoreOpen((v) => !v)}>
          <span className="bottom-icon" aria-hidden="true">{moreOpen ? "✕" : "⋯"}</span>
          <span>More</span>
        </button>
      </nav>
    </>
  );
}
