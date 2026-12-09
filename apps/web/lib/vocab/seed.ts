// DEMO SEED — unreviewed. Not authoritative. Replace via the content pipeline after Tamil reviewer sign-off.
export type Level = "beginner" | "intermediate" | "advanced";

export interface WordEntry {
  id: string;
  tamil: string; // NFC
  translit: string; // draft romanization
  meaning: string; // English gloss
  category: "Nature" | "Family" | "Food" | "Daily Life" | "Numbers" | "School" | "Greetings";
  level: Level;
  reviewStatus: "unreviewed";
}

const w = (id: string, tamil: string, translit: string, meaning: string, category: WordEntry["category"]): WordEntry => ({
  id, tamil, translit, meaning, category, level: "beginner", reviewStatus: "unreviewed",
});

export const DEMO_WORDS: WordEntry[] = [
  w("tamarai", "தாமரை", "tāmarai", "lotus", "Nature"),
  w("maram", "மரம்", "maram", "tree", "Nature"),
  w("veedu", "வீடு", "vīḍu", "house", "Daily Life"),
  w("palli", "பள்ளி", "paḷḷi", "school", "School"),
  w("nanban", "நண்பன்", "naṇpaṉ", "friend", "Daily Life"),
  w("thanneer", "தண்ணீர்", "taṇṇīr", "water", "Food"),
  w("amma", "அம்மா", "ammā", "mother", "Family"),
  w("appa", "அப்பா", "appā", "father", "Family"),
  w("vanakkam", "வணக்கம்", "vaṇakkam", "hello (greeting)", "Greetings"),
  w("nandri", "நன்றி", "naṉṟi", "thank you", "Greetings"),
  w("puthakam", "புத்தகம்", "puttagam", "book", "School"),
  w("ondru", "ஒன்று", "onṟu", "one", "Numbers"),
  w("irandu", "இரண்டு", "iraṇṭu", "two", "Numbers"),
  w("pazham", "பழம்", "paḻam", "fruit", "Food"),
];

export const CATEGORIES = Array.from(new Set(DEMO_WORDS.map((x) => x.category)));
