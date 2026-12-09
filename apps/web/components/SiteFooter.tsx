import Link from "next/link";

// One footer for every page.
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="site-brand tamil">தமிழ் <small>TAMIZH</small></p>
          <p className="muted">Learn Tamil script, vocabulary and speaking.</p>
        </div>
        <div>
          <h3>Learn</h3>
          <ul><li><Link href="/alphabet">Letters</Link></li><li><Link href="/words">Words</Link></li><li><Link href="/speak">Speak</Link></li></ul>
        </div>
        <div>
          <h3>Practice</h3>
          <ul><li><Link href="/practice">Letter practice</Link></li><li><Link href="/practice/words">Word practice</Link></li><li><Link href="/pairs">Listening pairs</Link></li></ul>
        </div>
        <div>
          <h3>Your data</h3>
          <ul><li><Link href="/progress">Progress</Link></li><li><Link href="/settings">Settings and backup</Link></li></ul>
        </div>
      </div>
      <p className="muted footer-legal">Demo content, not reviewed by a Tamil language reviewer. Progress stays in this browser.</p>
    </footer>
  );
}
