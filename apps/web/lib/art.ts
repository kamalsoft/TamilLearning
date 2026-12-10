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

// Demo vocabulary id → flat SVG picture (public/art/words/<id>.svg). Every demo word has one.
const WORD_ART: Record<string, string> = {};
const SVG_WORDS = [
  "tamarai", "maram", "veedu", "palli", "nanban", "thanneer", "amma", "appa", "puthakam", "pazham",
  "annan", "akka", "thambi", "thangai", "paatti", "thaatha", "magan", "magal",
  "paal", "saadam", "arisi", "rotti", "maambazham", "vaazhaipazham",
  "aasiriyar", "maanavar", "paadam", "paenaa", "kaagitham", "vagupu",
  "aaru", "kaadu", "malai", "kadal", "vaanam", "sooriyan", "nilavu",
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
