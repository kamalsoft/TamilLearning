// Illustration assets in public/art (generated set; see docs/ILLUSTRATION_PROMPTS.md).
// Decorative: every use sets alt="" unless the image carries meaning.
export const ART = {
  heroDusk: "/art/hero-dusk.webp",
  homeBanner: "/art/home-banner.webp",
  mascot: { child: "/art/mascot-child.webp", teen: "/art/mascot-teen.webp", adult: "/art/mascot-adult.webp" },
  badge: { medal: "/art/badge-medal.webp", trophy: "/art/badge-trophy.webp", star: "/art/badge-star.webp", lamp: "/art/badge-lamp.webp" },
  empty: { reading: "/art/empty-reading.webp", builder: "/art/empty-builder.webp", pairs: "/art/empty-pairs.webp" },
} as const;

// Demo vocabulary id → illustration. Words without a picture are omitted.
const WORD_ART: Record<string, string> = {
  tamarai: "/art/word-lotus.webp",
  maram: "/art/word-tree.webp",
  veedu: "/art/word-house.webp",
  palli: "/art/word-school.webp",
  nanban: "/art/word-friends.webp",
  thanneer: "/art/word-water-pot.webp",
  amma: "/art/word-mother.webp",
  appa: "/art/word-father.webp",
  puthakam: "/art/word-book.webp",
  pazham: "/art/word-fruit.webp",
};

export const wordArt = (id: string): string | undefined => WORD_ART[id];
