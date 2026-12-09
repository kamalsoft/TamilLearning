import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/PageTemplate";

export const metadata: Metadata = { title: "About · TAMIZH" };

// What the content and the sound can and cannot be trusted for.
const NOTES = [
  "Word meanings and sample lessons are demo content, not checked by a Tamil language reviewer.",
  "Sounds come from your device's voice unless you record your own. They are not native-speaker audio.",
  "No account is needed. Progress stays in this browser.",
];

export default function About() {
  return (
    <div className="stack">
      <PageHeader title="About TAMIZH" lead="A free app for learning to read, write and speak Tamil." />
      <Section id="notes" title="Good to know">
        <ul className="about-notes">
          {NOTES.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </Section>
    </div>
  );
}
