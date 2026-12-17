/** Unicode 18.0.0 — latest published standard as of this package. */
export const UNICODE_VERSION = '18.0.0';

export const UNICODE_TAKRI_CHART_URL = 'https://www.unicode.org/Public/18.0.0/charts/PDF/U11680.pdf';

export const UNICODE_TAKRI_SPEC_URL = 'https://unicode.org/versions/Unicode18.0.0/core-spec/chapter-15/';

export const TAKRI_BLOCK_START = 0x11680;
export const TAKRI_BLOCK_END = 0x116cf;

/** 68 assigned characters: U+11680–U+116B9 and U+116C0–U+116C9. */
export function isAssignedTakri(codePoint) {
  return (codePoint >= 0x11680 && codePoint <= 0x116b9)
    || (codePoint >= 0x116c0 && codePoint <= 0x116c9);
}

export function assignedTakriCodePoints() {
  const points = [];
  for (let cp = 0x11680; cp <= 0x116b9; cp += 1) points.push(cp);
  for (let cp = 0x116c0; cp <= 0x116c9; cp += 1) points.push(cp);
  return points;
}

export function isDevanagariCodePoint(codePoint) {
  return (codePoint >= 0x0900 && codePoint <= 0x097f)
    || (codePoint >= 0xa8e0 && codePoint <= 0xa8ff)
    || (codePoint >= 0x11b00 && codePoint <= 0x11b5f);
}

const LETTER = 'TAKRI LETTER ';
const VOWEL_SIGN = 'TAKRI VOWEL SIGN ';
const DIGIT = 'TAKRI DIGIT ';

const DIGIT_NAMES = ['ZERO', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE'];

/** Official Unicode 18 names and names-list annotations, keyed by U+ code. */
export const UNICODE_CHARACTER_META = {
  'U+11680': { unicodeName: `${LETTER}A` },
  'U+11681': { unicodeName: `${LETTER}AA` },
  'U+11682': { unicodeName: `${LETTER}I` },
  'U+11683': { unicodeName: `${LETTER}II` },
  'U+11684': { unicodeName: `${LETTER}U` },
  'U+11685': { unicodeName: `${LETTER}UU` },
  'U+11686': { unicodeName: `${LETTER}E` },
  'U+11687': { unicodeName: `${LETTER}AI` },
  'U+11688': { unicodeName: `${LETTER}O` },
  'U+11689': { unicodeName: `${LETTER}AU` },
  'U+1168A': { unicodeName: `${LETTER}KA` },
  'U+1168B': {
    unicodeName: `${LETTER}KHA`,
    annotation: 'Also used to denote ssa.',
  },
  'U+1168C': { unicodeName: `${LETTER}GA` },
  'U+1168D': { unicodeName: `${LETTER}GHA` },
  'U+1168E': { unicodeName: `${LETTER}NGA` },
  'U+1168F': { unicodeName: `${LETTER}CA` },
  'U+11690': { unicodeName: `${LETTER}CHA` },
  'U+11691': { unicodeName: `${LETTER}JA` },
  'U+11692': { unicodeName: `${LETTER}JHA` },
  'U+11693': { unicodeName: `${LETTER}NYA` },
  'U+11694': { unicodeName: `${LETTER}TTA` },
  'U+11695': { unicodeName: `${LETTER}TTHA` },
  'U+11696': { unicodeName: `${LETTER}DDA` },
  'U+11697': { unicodeName: `${LETTER}DDHA` },
  'U+11698': { unicodeName: `${LETTER}NNA` },
  'U+11699': { unicodeName: `${LETTER}TA` },
  'U+1169A': { unicodeName: `${LETTER}THA` },
  'U+1169B': { unicodeName: `${LETTER}DA` },
  'U+1169C': { unicodeName: `${LETTER}DHA` },
  'U+1169D': { unicodeName: `${LETTER}NA` },
  'U+1169E': { unicodeName: `${LETTER}PA` },
  'U+1169F': { unicodeName: `${LETTER}PHA` },
  'U+116A0': { unicodeName: `${LETTER}BA` },
  'U+116A1': { unicodeName: `${LETTER}BHA` },
  'U+116A2': { unicodeName: `${LETTER}MA` },
  'U+116A3': { unicodeName: `${LETTER}YA` },
  'U+116A4': { unicodeName: `${LETTER}RA` },
  'U+116A5': { unicodeName: `${LETTER}LA` },
  'U+116A6': { unicodeName: `${LETTER}VA` },
  'U+116A7': { unicodeName: `${LETTER}SHA` },
  'U+116A8': { unicodeName: `${LETTER}SA` },
  'U+116A9': { unicodeName: `${LETTER}HA` },
  'U+116AA': { unicodeName: `${LETTER}RRA` },
  'U+116AB': { unicodeName: 'TAKRI SIGN ANUSVARA' },
  'U+116AC': { unicodeName: 'TAKRI SIGN VISARGA' },
  'U+116AD': { unicodeName: `${VOWEL_SIGN}AA` },
  'U+116AE': { unicodeName: `${VOWEL_SIGN}I` },
  'U+116AF': { unicodeName: `${VOWEL_SIGN}II` },
  'U+116B0': { unicodeName: `${VOWEL_SIGN}U` },
  'U+116B1': { unicodeName: `${VOWEL_SIGN}UU` },
  'U+116B2': { unicodeName: `${VOWEL_SIGN}E` },
  'U+116B3': { unicodeName: `${VOWEL_SIGN}AI` },
  'U+116B4': { unicodeName: `${VOWEL_SIGN}O` },
  'U+116B5': { unicodeName: `${VOWEL_SIGN}AU` },
  'U+116B6': { unicodeName: 'TAKRI SIGN VIRAMA' },
  'U+116B7': { unicodeName: 'TAKRI SIGN NUKTA' },
  'U+116B8': {
    unicodeName: `${LETTER}ARCHAIC KHA`,
    annotation: 'Used in earlier writings to denote kha.',
  },
  'U+116B9': {
    unicodeName: 'TAKRI ABBREVIATION SIGN',
    annotation: 'Cross-references Gurmukhi abbreviation sign U+0A76 and Sharada abbreviation sign U+111C7.',
  },
};

for (let i = 0; i < 10; i += 1) {
  const code = `U+116C${i.toString(16).toUpperCase()}`;
  UNICODE_CHARACTER_META[code] = { unicodeName: `${DIGIT}${DIGIT_NAMES[i]}` };
}

export const VIRAMA_ORTHOGRAPHY_NOTE = 'Written conjuncts use only two consonants, and the second is ya, ra, or ha. A doubled consonant is written as one letter. Noto Sans Takri shows a visible virama instead of a subjoined ya, a ra ligature, or a half-form ha.';

export const SHARED_PUNCTUATION_NOTE = 'Shared Devanagari punctuation, not a character in the Takri block.';

export const OM_SEQUENCE_NOTE = 'Not a single code point. Sequence of TAKRI LETTER O (U+11688) and TAKRI SIGN ANUSVARA (U+116AB).';
