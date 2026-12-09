import Link from "next/link";
import { ART } from "@/lib/art";

// Landing page: one centred column, in the style of a search home page. One headline, two actions, a few links.
export default function Landing() {
  return (
    <div className="home">
      <div className="home-hero" aria-hidden="true">
        <div className="home-hero-img" style={{ backgroundImage: `url(${ART.heroSunrise})` }} />
      </div>
      <div className="home-center">
        <h1 className="home-title">Learn to read and write Tamil</h1>
        <p className="muted home-lead">Letters, words and speaking practice. No account needed.</p>
        <div className="home-actions">
          <Link className="btn primary" href="/onboarding">Start learning</Link>
        </div>
      </div>
    </div>
  );
}
