// Splits a Tamil passage into tappable word tokens. Trailing punctuation is not part of the word.
export interface Token {
  text: string; // the word as written, without punctuation
  raw: string; // including surrounding punctuation, for display
}

const PUNCT = /^[\s.,;:!?"'()\[\]।]+|[\s.,;:!?"'()\[\]।]+$/g;

export function tokenize(passage: string): Token[] {
  return passage
    .split(/\s+/)
    .filter((raw) => raw.length > 0)
    .map((raw) => ({ text: raw.replace(PUNCT, ""), raw }))
    .filter((t) => t.text.length > 0);
}
