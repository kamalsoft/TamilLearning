"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { ART } from "@/lib/art";

// One header for every page. Wide screens show the links in the bar; phones show them in a menu behind the button.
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

const normalize = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);

export function SiteHeader() {
  const pathname = normalize(usePathname());
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className={`site-header${open ? " is-open" : ""}`}>
      <Link href="/" className="brand-logo" aria-label="TAMIZH home" onClick={close}>
        <Image src={ART.brandLogo} alt="" width={152} height={40} priority />
      </Link>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)}>
        <span aria-hidden="true">{open ? "✕" : "☰"}</span> Menu
      </button>
      <div id="site-menu" className="site-menu">
        <nav aria-label="Main" className="site-nav">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} aria-current={pathname === n.href ? "page" : undefined} className="site-link">
              <span aria-hidden="true">{n.icon}</span> {n.label}
            </Link>
          ))}
        </nav>
        <div className="site-tools">
          <ThemeSwitcher compact />
          {pathname !== "/" && pathname !== "/onboarding" && <Link className="btn primary site-cta" href="/onboarding" onClick={close}>Start learning</Link>}
        </div>
      </div>
    </header>
  );
}
