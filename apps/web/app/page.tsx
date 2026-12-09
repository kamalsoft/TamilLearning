import Link from "next/link";

export default function Welcome() {
  return (
    <main className="main hero" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <p className="glyph-hero" aria-hidden="true">அ</p>
      <h1 className="tamil">தமிழ் | TAMIZH</h1>
      <p className="muted">Learn • Explore • Master</p>
      <p>Learn Tamil at your own pace, from your first letter to expert-level mastery.</p>
      <div className="row" style={{ justifyContent: "center", marginTop: 24 }}>
        <Link className="btn primary" href="/onboarding">Start learning</Link>
      </div>
      <p className="muted" style={{ marginTop: 32, fontSize: "0.85rem" }}>
        Prototype: demo content, not reviewed by a Tamil language reviewer.
      </p>
    </main>
  );
}
