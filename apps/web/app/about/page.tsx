import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/PageTemplate";

export const metadata: Metadata = { title: "About · TAMIZH" };

const FEATURES = [
  "Letters: the Tamil alphabet, with each letter's name, its parts, and a trace pad to practise the shape.",
  "Combined chart: the full chart of letters, with a sweep you can play automatically or tap through.",
  "Practice: quizzes on letters, pairs of similar sounds, and words.",
  "Words: picture cards for everyday words. Tap one to hear it, and save the ones you like.",
  "Speak: record your own voice for letters, words and sentences, then listen back.",
  "Read: short Tamil text to read, with the meaning of each word.",
  "Progress: how much you have learned, and how many days in a row you have practised.",
];

const MAKE_IT_YOURS = [
  "Colours: pick a colour set in Settings. Sky Blue is the default.",
  "Layout: Classic, Focus or Compact. The choice applies to every page.",
  "Text size: normal, large or extra large.",
  "Age group: younger learners get bigger buttons and simpler screens.",
];

const DATA_NOTES = [
  "No account is needed. Your progress, settings and saved words stay in this browser.",
  "Your recordings are kept in this browser too. Nothing is sent anywhere.",
  "You can save a copy of your progress to a file, restore it later, or clear everything in Settings.",
];

const CONTENT_NOTES = [
  "Word meanings and sample lessons are demo content. They have not been checked by a Tamil language reviewer.",
  "Sounds come from your device's voice unless you record your own. They are not native-speaker audio.",
  "The letter chart follows a traditional teaching framework. It is not a full account of modern spelling.",
];

export default function About() {
  return (
    <div className="stack">
      <PageHeader eyebrow="About" title="About TAMIZH" lead="TAMIZH helps you learn to read, write and speak Tamil, one letter and one word at a time." />

      <Section id="features" title="What you can do">
        <ul className="about-notes">
          {FEATURES.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </Section>

      <Section id="yours" title="Make it yours">
        <ul className="about-notes">
          {MAKE_IT_YOURS.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </Section>

      <Section id="data" title="Your data">
        <ul className="about-notes">
          {DATA_NOTES.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </Section>

      <Section id="notes" title="Good to know">
        <ul className="about-notes">
          {CONTENT_NOTES.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </Section>

      <Section id="report" title="Found a mistake?">
        <p className="muted" style={{ margin: 0 }}>
          Reporting a wrong meaning or sound is not set up yet (placeholder). For now, note the word and the screen you saw.
        </p>
      </Section>
    </div>
  );
}
