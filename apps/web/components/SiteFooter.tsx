import Link from "next/link";

// One compact footer for every page: a single row of links and one line of notes.
const LINKS = [
  { href: "/alphabet", label: "Letters" },
  { href: "/words", label: "Words" },
  { href: "/speak", label: "Speak" },
  { href: "/practice", label: "Practice" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav aria-label="Footer" className="footer-links">
        {LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
      </nav>
      <p className="muted footer-legal">Demo content, not reviewed by a Tamil language reviewer. Progress stays in this browser.</p>
    </footer>
  );
}
