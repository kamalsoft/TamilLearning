import Image from "next/image";
import Link from "next/link";
import { ART } from "@/lib/art";

// Landing page: a hero, three learning paths, three learning styles, and one call to action.
// Copy describes this app only; nothing is a testimonial or a claimed result.

const PATHS = [
  { icon: "🔤", title: "Letters", text: "The 247-letter chart, grouped as the teaching chart groups them.", href: "/alphabet" },
  { icon: "📚", title: "Words", text: "Vocabulary with pictures and syllable splits.", href: "/words" },
  { icon: "🗣️", title: "Speaking", text: "Listen to the reference, record your voice, and compare.", href: "/speak" },
];

const STYLES = [
  { name: "Explorer", who: "Kids and beginners", text: "Bright, playful and tactile.", art: ART.mascot.child },
  { name: "Scholar", who: "Students", text: "Clean and focused, with progress at a glance.", art: ART.mascot.teen },
  { name: "Architect", who: "Experts", text: "Dark, dense and distraction-free.", art: ART.mascot.adult },
];

export default function Landing() {
  return (
    <div className="landing">
      <section className="landing-hero" aria-labelledby="hero-title">
        <div className="landing-hero-scene" style={{ backgroundImage: `url(${ART.heroSunrise})` }} aria-hidden="true" />
        <div className="landing-hero-copy">
          <p className="landing-kicker">Learn Tamil script and speaking</p>
          <h1 id="hero-title">Learn to read and write Tamil, one group at a time.</h1>
          <p className="landing-lead">Letters, words and speaking practice with spaced recall. No account needed.</p>
          <div className="row">
            <Link className="btn primary" href="/onboarding">Start learning</Link>
            <Link className="btn landing-ghost" href="/alphabet">See the alphabet</Link>
          </div>
          <p className="landing-note">Prototype: demo content, not yet reviewed by a Tamil language reviewer.</p>
        </div>
      </section>

      <section className="landing-section" aria-labelledby="paths-title">
        <h2 id="paths-title">Start with a path</h2>
        <div className="path-grid">
          {PATHS.map((p) => (
            <Link key={p.title} href={p.href} className="card path-card">
              <span className="path-card-icon" aria-hidden="true">{p.icon}</span>
              <h3>{p.title}</h3>
              <p className="muted">{p.text}</p>
              <span className="path-more">Open →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="landing-section" aria-labelledby="styles-title">
        <h2 id="styles-title">Pick a learning style</h2>
        <p className="muted">Change it any time in Settings. It sets the look, not what you learn.</p>
        <div className="style-grid">
          {STYLES.map((s) => (
            <div key={s.name} className="card style-card">
              <Image src={s.art} alt="" width={64} height={64} className="art" priority />
              <h3>{s.name}</h3>
              <p className="muted" style={{ margin: 0 }}>{s.who}</p>
              <p style={{ margin: 0 }}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-cta" aria-labelledby="cta-title">
        <h2 id="cta-title">Ready for your first letter?</h2>
        <p>Set up takes a minute. You can change everything later.</p>
        <Link className="btn primary" href="/onboarding">Start learning</Link>
      </section>
    </div>
  );
}
