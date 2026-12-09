import Link from "next/link";

// Footer: what TAMIZH is, where to go, and what the content and the sound can and cannot be trusted for.
const LEARN = [
  { href: "/alphabet", label: "Letters" },
  { href: "/words", label: "Words" },
  { href: "/speak", label: "Speak" },
  { href: "/practice", label: "Practice" },
];
const APP = [
  { href: "/home", label: "Home" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
  { href: "/onboarding", label: "Set up" },
];
const DISCLAIMER = [
  "Word meanings and sample lessons are demo content. They have not been checked by a Tamil language reviewer.",
  "Sounds come from your device's voice unless you record your own. They are not native-speaker audio.",
  "No account is needed. Progress stays in this browser; clearing site data removes it.",
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h3>TAMIZH தமிழ்</h3>
          <p className="muted" style={{ margin: 0 }}>Learn to read, write and speak Tamil, one letter and one word at a time.</p>
        </div>
        <nav aria-label="Learn">
          <h3>Learn</h3>
          <ul>{LEARN.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="App">
          <h3>App</h3>
          <ul>{APP.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>
        <div>
          <h3>Disclaimer</h3>
          <ul className="muted footer-disclaimer">{DISCLAIMER.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </div>
      <p className="muted footer-legal">TAMIZH is a demo prototype.</p>
    </footer>
  );
}
