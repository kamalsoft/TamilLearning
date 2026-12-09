import Link from "next/link";

// A page with no content yet: say what is coming and give the learner somewhere to go now.
export function EmptyState({
  title,
  body,
  links,
}: {
  title: string;
  body: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="stack">
      <h1>{title}</h1>
      <section className="card stack">
        <p style={{ margin: 0 }}>{body}</p>
        <div className="row">
          {links.map((l) => (
            <Link key={l.href} className="btn" href={l.href}>{l.label}</Link>
          ))}
        </div>
      </section>
    </div>
  );
}
