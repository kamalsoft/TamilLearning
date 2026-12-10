import { asset } from "./site";

// Illustration assets in public/art (generated set; see docs/ILLUSTRATION_PROMPTS.md).
// Decorative: every use sets alt="" unless the image carries meaning.
export const ART = {
  heroSunrise: asset("/art/hero-sunrise.webp"),
  heroModern: asset("/art/hero-modern.webp"),
  heroBase: asset("/art/hero-base.webp"),
  layers: {
    book: asset("/art/layer-book.webp"),
    pond: asset("/art/layer-pond.webp"),
    studying: asset("/art/layer-studying.webp"),
    tree: asset("/art/layer-tree.webp"),
  },
  brandLogo: asset("/art/brand-logo.webp"),
  mascot: { child: asset("/art/mascot-child.webp"), teen: asset("/art/mascot-teen.webp"), adult: asset("/art/mascot-adult.webp") },
  badge: { medal: asset("/art/badge-medal.webp"), trophy: asset("/art/badge-trophy.webp"), star: asset("/art/badge-star.webp"), lamp: asset("/art/badge-lamp.webp") },
  empty: { reading: asset("/art/empty-reading.webp"), builder: asset("/art/empty-builder.webp"), pairs: asset("/art/empty-pairs.webp") },
} as const;

// Demo vocabulary id → illustration. Words without a picture are omitted.
const WORD_ART: Record<string, string> = {
  tamarai: asset("/art/word-lotus.webp"),
  maram: asset("/art/word-tree.webp"),
  veedu: asset("/art/word-house.webp"),
  palli: asset("/art/word-school.webp"),
  nanban: asset("/art/word-friends.webp"),
  thanneer: asset("/art/word-water-pot.webp"),
  amma: asset("/art/word-mother.webp"),
  appa: asset("/art/word-father.webp"),
  puthakam: asset("/art/word-book.webp"),
  pazham: asset("/art/word-fruit.webp"),
};

// Flat SVG pictures for the other words (public/art/words/<id>.svg).
const SVG_WORDS = [
  "naan", "nee", "avan", "aval", "naangal", "avargal",
  "ondru", "irandu", "moonru", "naangu", "aindhu", "ezhu", "ettu", "onbadhu", "pathu",
  "naai", "poonai", "maadu", "meen", "paravai",
  "uppu", "thayir", "mutta", "sakkarai",
  "kai", "thalai", "kann", "naal", "nerram",
  "periya", "chinna", "nalla", "ketta", "puthiya", "pazhaiya", "vellai", "karuppu", "sivappu",
  "vanakkam", "nandri", "sari", "eppadi",
];
for (const id of SVG_WORDS) WORD_ART[id] = asset(`/art/words/${id}.svg`);

export const wordArt = (id: string): string | undefined => WORD_ART[id];
