import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageTemplate";

// A page with no content yet: say what is coming and give the learner somewhere to go now.
export function EmptyState({
  title,
  body,
  links,
  art,
}: {
  title: string;
  body: string;
  links: { href: string; label: string }[];
  art?: string;
}) {
  return (
    <div className="stack">
      <PageHeader eyebrow="Coming soon" title={title} />
      {art && <Image src={art} alt="" width={320} height={240} className="art" style={{ margin: "0 auto", width: "min(320px, 100%)", height: "auto" }} />}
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
