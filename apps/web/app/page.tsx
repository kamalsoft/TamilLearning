import Image from "next/image";
import Link from "next/link";
import { ART } from "@/lib/art";

// Public landing page. Layout pattern: header with navigation and one CTA, hero, stats strip,
// path cards, steps, learning styles, feature grid, closing band, and a multi-column footer.
// All copy and numbers describe this app; nothing here is a testimonial or a claimed result.

const PATHS = [
  { title: "Letters", text: "The 247-letter chart, grouped as the teaching chart groups them.", href: "/alphabet/" },
  { title: "Words", text: "A vocabulary list with pictures and syllable splits. Demo entries for now.", href: "/words/" },
  { title: "Speaking", text: "Listen to the reference, record your own voice, and compare.", href: "/speak/" },
  { title: "Stories", text: "Reading passages are being prepared with a Tamil reviewer.", href: null },
];

const STEPS = [
  { n: "1", title: "Learn the groups", text: "Vowels, consonants and combined letters, one group at a time." },
  { n: "2", title: "Practise with recall", text: "Short sessions that bring back what you are about to forget." },
  { n: "3", title: "Listen and speak", text: "Hear the device voice or your own recording, then play it back." },
];

const STYLES = [
  { name: "Explorer", who: "Kids and beginners", text: "Bright, playful and tactile, with bold borders and friendly rewards.", art: ART.mascot.child },
  { name: "Scholar", who: "Students and intermediate learners", text: "Clean and focused, with progress you can see at a glance.", art: ART.mascot.teen },
  { name: "Architect", who: "Experts and professionals", text: "Dark, dense and distraction-free, with precise metrics.", art: ART.mascot.adult },
];

const FEATURES = [
  "Letters taught in their real groups, with the sign that changes each one",
  "Spaced practice that brings back the letters you are about to forget",
  "Your own recordings can replace the device voice everywhere",
  "Works offline after your first visit",
  "Built for screen readers and the keyboard, with large tap targets",
  "Progress stays on your device. Export it as a file any time",
];

export default function Landing() {
  return (
    <div className="landing">
      <header className="site-header">
        <Link href="/" className="site-brand tamil" aria-label="தமிழ் TAMIZH home">தமிழ் <small>TAMIZH</small></Link>
        <nav aria-label="Main" className="site-nav">
          <Link href="/alphabet/">Letters</Link>
          <Link href="/words/">Words</Link>
          <Link href="/speak/">Speak</Link>
          <Link href="/progress/">Progress</Link>
        </nav>
        <Link className="btn primary site-cta" href="/onboarding/">Start learning</Link>
      </header>

      <section className="landing-hero" aria-labelledby="hero-title">
        <div className="landing-hero-scene" style={{ backgroundImage: `url(${ART.heroDusk})` }} aria-hidden="true" />
        <div className="landing-hero-copy">
          <p className="landing-kicker">Learn Tamil script and speaking</p>
          <h1 id="hero-title">Learn to read and write Tamil, one group at a time.</h1>
          <p className="landing-lead">Letters, words and speaking practice with spaced recall. No account needed.</p>
          <div className="row">
            <Link className="btn primary" href="/onboarding/">Start learning</Link>
            <Link className="btn landing-ghost" href="/alphabet/">See the alphabet</Link>
          </div>
          <p className="landing-note">Prototype: demo content, not yet reviewed by a Tamil language reviewer.</p>
        </div>
      </section>

      <ul className="stats-strip" aria-label="At a glance">
        <li><strong>247</strong> letters charted</li>
        <li><strong>5</strong> learning stages</li>
        <li><strong>3</strong> learning styles</li>
        <li><strong>Offline</strong> after first visit</li>
      </ul>

      <section className="landing-section" aria-labelledby="paths-title">
        <h2 id="paths-title">Start with a path</h2>
        <div className="path-grid">
          {PATHS.map((p) =>
            p.href ? (
              <Link key={p.title} href={p.href} className="card path-card">
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
                <span className="path-more">Open →</span>
              </Link>
            ) : (
              <div key={p.title} className="card path-card todo" aria-disabled="true">
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
                <span className="muted">Coming later</span>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="landing-band" aria-labelledby="steps-title">
        <div className="landing-section">
          <h2 id="steps-title">How it works</h2>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.n} className="card step">
                <span className="step-n" aria-hidden="true">{s.n}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="landing-section" aria-labelledby="styles-title">
        <h2 id="styles-title">Pick a learning style</h2>
        <p className="muted">Change it any time in Settings. It sets the look, not what you learn.</p>
        <div className="style-grid">
          {STYLES.map((s) => (
            <div key={s.name} className="card style-card">
              <Image src={s.art} alt="" width={72} height={72} className="art" priority />
              <h3>{s.name}</h3>
              <p className="muted" style={{ margin: 0 }}>{s.who}</p>
              <p style={{ margin: 0 }}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-section" aria-labelledby="why-title">
        <h2 id="why-title">Why this app</h2>
        <ul className="feature-grid">
          {FEATURES.map((f) => (
            <li key={f} className="card feature">{f}</li>
          ))}
        </ul>
      </section>

      <section className="landing-cta" aria-labelledby="cta-title">
        <h2 id="cta-title">Ready for your first letter?</h2>
        <p>Set up takes a minute. You can change everything later.</p>
        <Link className="btn primary" href="/onboarding/">Start learning</Link>
      </section>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <p className="site-brand tamil">தமிழ் <small>TAMIZH</small></p>
            <p className="muted">Learn Tamil script, vocabulary and speaking.</p>
          </div>
          <div>
            <h3>Learn</h3>
            <ul><li><Link href="/alphabet/">Letters</Link></li><li><Link href="/words/">Words</Link></li><li><Link href="/speak/">Speak</Link></li></ul>
          </div>
          <div>
            <h3>Practice</h3>
            <ul><li><Link href="/practice/">Letter practice</Link></li><li><Link href="/practice/words/">Word practice</Link></li><li><Link href="/pairs/">Listening pairs</Link></li></ul>
          </div>
          <div>
            <h3>Your data</h3>
            <ul><li><Link href="/progress/">Progress</Link></li><li><Link href="/settings/">Settings and backup</Link></li></ul>
          </div>
        </div>
        <p className="muted footer-legal">Demo content, not reviewed by a Tamil language reviewer. Progress stays in this browser.</p>
      </footer>
    </div>
  );
}
