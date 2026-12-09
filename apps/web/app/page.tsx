import Link from "next/link";

// Landing page: one centred column, in the style of a search home page. One headline, two actions, a few links.
const PATHS = [
  { label: "Letters", href: "/alphabet" },
  { label: "Words", href: "/words" },
  { label: "Speaking", href: "/speak" },
];

export default function Landing() {
  return (
    <div className="home">
      <div className="home-center">
        <h1 className="home-title">Learn to read and write Tamil</h1>
        <p className="muted home-lead">Letters, words and speaking practice. No account needed.</p>
        <div className="home-actions">
          <Link className="btn primary" href="/onboarding">Start learning</Link>
          <Link className="btn" href="/alphabet">See the alphabet</Link>
        </div>
        <nav className="home-links" aria-label="Paths">
          {PATHS.map((p) => <Link key={p.href} href={p.href}>{p.label}</Link>)}
        </nav>
      </div>
    </div>
  );
}
