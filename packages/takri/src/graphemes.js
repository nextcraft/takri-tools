/**
 * Grapheme clusters per Unicode 18.0 UAX #29.
 * Takri virama (U+116B6) is Grapheme_Extend and InCB=None, so it stays with
 * the previous base. The following consonant is its own grapheme. Takri is
 * not a conjunct-linking script, so rule GB9c does not join those letters.
 * Intl.Segmenter is a cross-check in tests, not the splitter.
 */

const TAKRI_EXTEND = new Set([
  0x116ab,
  0x116ad,
  0x116b0, 0x116b1, 0x116b2, 0x116b3, 0x116b4, 0x116b5,
  0x116b6,
  0x116b7,
]);

const TAKRI_SPACING = new Set([0x116ac, 0x116ae, 0x116af]);

/** Indic_Conjunct_Break=Linker in Unicode 18.0. Takri virama is not in this set. */
const INCB_LINKER = new Set([
  0x094d, 0x09cd, 0x0acd, 0x0b4d, 0x0c4d, 0x0d4d,
  0x1039, 0x17d2, 0x1a60, 0x1b44, 0x1bab,
  0x1cf5, 0x1cf6, 0xa9c0, 0xaaf6, 0x10a3f,
  0x11133, 0x113d0, 0x1193e, 0x11a3a, 0x11a47, 0x11a99, 0x11f42,
]);

const EXTEND_RE = /\p{Mn}|\p{Me}/u;
const MC_RE = /\p{Mc}/u;
const EMOJI_RE = /\p{Extended_Pictographic}/u;
const RI_RE = /\p{Regional_Indicator}/u;

function codePoint(char) {
  return char.codePointAt(0);
}

function isIncbConsonant(cp) {
  return (cp >= 0x0915 && cp <= 0x0939)
    || (cp >= 0x0958 && cp <= 0x0961)
    || (cp >= 0x0972 && cp <= 0x097f)
    || cp === 0x11b0a;
}

function isLinker(cp) {
  return INCB_LINKER.has(cp);
}

/** Grapheme_Cluster_Break=Extend, including viramas that are also linkers. */
function isGcbExtend(cp) {
  if (TAKRI_EXTEND.has(cp)) return true;
  if (cp === 0x200c) return true;
  return EXTEND_RE.test(String.fromCodePoint(cp));
}

function isSpacingMark(cp) {
  if (TAKRI_SPACING.has(cp)) return true;
  if (TAKRI_EXTEND.has(cp)) return false;
  return MC_RE.test(String.fromCodePoint(cp));
}

function isControl(cp) {
  if (cp === 0x000d || cp === 0x000a) return true;
  if (cp === 0x200c || cp === 0x200d) return false;
  return cp < 0x20 || (cp >= 0x7f && cp <= 0x9f);
}

function isEmoji(cp) {
  return EMOJI_RE.test(String.fromCodePoint(cp));
}

function isRegional(cp) {
  return RI_RE.test(String.fromCodePoint(cp));
}

/** InCB=Extend: GCB Extend or ZWJ, excluding linkers, InCB consonants, and ZWNJ. */
function isIncbExtend(cp) {
  if (isLinker(cp) || isIncbConsonant(cp) || cp === 0x200c) return false;
  return isGcbExtend(cp) || cp === 0x200d;
}

function gb9c(chars, index) {
  if (!isIncbConsonant(codePoint(chars[index]))) return false;
  let cursor = index - 1;
  let sawLinker = false;
  while (cursor >= 0) {
    const cp = codePoint(chars[cursor]);
    if (!isIncbExtend(cp) && !isLinker(cp)) break;
    if (isLinker(cp)) sawLinker = true;
    cursor -= 1;
  }
  return sawLinker && cursor >= 0 && isIncbConsonant(codePoint(chars[cursor]));
}

function gb11(chars, index) {
  if (codePoint(chars[index - 1]) !== 0x200d) return false;
  if (!isEmoji(codePoint(chars[index]))) return false;
  let cursor = index - 2;
  while (cursor >= 0 && isGcbExtend(codePoint(chars[cursor]))) cursor -= 1;
  return cursor >= 0 && isEmoji(codePoint(chars[cursor]));
}

function regionalPair(chars, index) {
  const curr = codePoint(chars[index]);
  const prev = codePoint(chars[index - 1]);
  if (!isRegional(curr) || !isRegional(prev)) return false;
  let count = 0;
  for (let cursor = index - 1; cursor >= 0 && isRegional(codePoint(chars[cursor])); cursor -= 1) {
    count += 1;
  }
  return count % 2 === 1;
}

function breaksBefore(chars, index) {
  const prev = codePoint(chars[index - 1]);
  const curr = codePoint(chars[index]);
  if (prev === 0x000d && curr === 0x000a) return false;
  if (isControl(prev) || isControl(curr)) return true;
  if (isGcbExtend(curr) || curr === 0x200d) return false;
  if (isSpacingMark(curr)) return false;
  if (gb9c(chars, index)) return false;
  if (gb11(chars, index)) return false;
  if (regionalPair(chars, index)) return false;
  return true;
}

export function graphemes(text) {
  if (!text) return [];
  const chars = [...text];
  const clusters = [];
  let start = 0;
  for (let index = 1; index < chars.length; index += 1) {
    if (breaksBefore(chars, index)) {
      clusters.push(chars.slice(start, index).join(''));
      start = index;
    }
  }
  clusters.push(chars.slice(start).join(''));
  return clusters;
}

/** Intl.Segmenter split, for tests that cross-check the explicit walk. */
export function segmenterGraphemes(text, locale = 'und') {
  if (!text) return [];
  if (typeof Intl === 'undefined' || !Intl.Segmenter) return null;
  return [...new Intl.Segmenter(locale, { granularity: 'grapheme' }).segment(text)].map(
    (part) => part.segment,
  );
}
