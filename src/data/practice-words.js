/**
 * Word-practice entries drawn from the Takri Reader glossary.
 * Takri spellings run through spellTakri; suggestions with a replacement are applied.
 * Ya, ra, and ha clusters stay as written.
 */

import { SAMPLE_TEXTS } from './sample-texts';
import {
  spellTakri,
  applySpellingNote,
  decode,
  fromDevanagari,
} from '@nextcraft/takri';

/** Verified Devanagari from the Reader library, keyed by the original glossary Takri. */
const LIBRARY_DEVANAGARI = {
  '𑚝𑚢𑚨𑚶𑚙𑚲': 'नमस्ते',
  '𑚨𑚰𑚡𑚶': 'सुभ',
  '𑚞𑚶𑚤𑚡𑚭𑚙𑚶': 'प्रभात',
  '𑚨𑚶𑚦𑚭𑚌𑚙𑚶': 'स्वागत',
  '𑚩𑚳': 'है',
  '𑚜𑚝𑚶𑚣𑚦𑚭𑚛𑚶': 'धन्यवाद',
  '𑚛𑚴𑚌𑚶𑚤𑚮': 'दोगरी',
  '𑚡𑚭𑚨𑚭': 'भाषा',
  '𑚑𑚳': 'जय',
  '𑚙𑚊𑚶𑚤𑚮': 'तकरी',
  '𑚥𑚮𑚞𑚮': 'लिपि',
  '𑚑𑚩𑚭𑚝𑚶': 'जहाँ',
  '𑚏𑚭𑚩𑚶': 'चाह',
  '𑚦𑚩𑚭𑚝𑚶': 'वहाँ',
  '𑚤𑚭𑚩𑚶': 'राह',
  '𑚆𑚊𑚶': 'एक',
  '𑚛𑚮𑚝𑚶': 'दिन',
  '𑚤𑚭𑚑': 'राजा',
  '𑚚𑚭': 'था',
  '𑚞𑚩𑚭𑚛𑚮': 'पहाड़ी',
  '𑚠𑚴𑚥𑚮': 'बोली',
  '𑚑𑚷𑚮𑚝𑚶𑚛𑚠𑚭𑚛𑚶': 'ज़िन्दाबाद',
  '𑚊𑚭𑚢𑚶': 'काम',
  '𑚜𑚭𑚝𑚭': 'दाना',
  '𑚛𑚴𑚌𑚭𑚤𑚯': 'दोगरीय',
  '𑚡𑚴𑚥𑚮': 'बोली',
  '𑚢𑚮𑚙𑚶𑚤𑚭': 'मित्रा',
};

export const CLUSTER_RULES = {
  traditional_conjunct: 'Ya, ra, or ha cluster — stays as written',
  geminate_cluster: 'Doubled consonant — Takri writes it once',
  other_cluster: 'Other virama cluster — spelling pass rewrites',
};

export function applyTakriSpelling(text) {
  let current = text ?? '';

  for (let guard = 0; guard < 32; guard += 1) {
    const replaceable = spellTakri(current).notes
      .filter((note) => note.suggestion)
      .sort((a, b) => b.index - a.index);

    if (!replaceable.length) return current;

    for (const note of replaceable) {
      current = applySpellingNote(current, note);
    }
  }

  return current;
}

function ruleFromNotes(notes) {
  if (notes.some((note) => note.code === 'geminate_cluster')) {
    return CLUSTER_RULES.geminate_cluster;
  }
  if (notes.some((note) => note.code === 'other_cluster')) {
    return CLUSTER_RULES.other_cluster;
  }
  if (notes.some((note) => note.code === 'traditional_conjunct')) {
    return CLUSTER_RULES.traditional_conjunct;
  }
  return null;
}

function libraryDevanagari(originalTakri) {
  return LIBRARY_DEVANAGARI[originalTakri] || decode(originalTakri).devanagari;
}

function makeWord({
  originalTakri,
  roman,
  gloss,
  devanagari,
  rule = null,
  source = 'glossary',
}) {
  const notes = spellTakri(originalTakri).notes;
  const takri = applyTakriSpelling(originalTakri);

  return {
    kind: 'word',
    takri,
    originalTakri,
    devanagari: devanagari || libraryDevanagari(originalTakri),
    roman,
    gloss,
    name: gloss,
    rule: rule ?? ruleFromNotes(notes),
    source,
  };
}

function glossaryWords() {
  const seen = new Set();
  const words = [];

  for (const sample of SAMPLE_TEXTS) {
    for (const [originalTakri, entry] of Object.entries(sample.glossary ?? {})) {
      if (seen.has(originalTakri)) continue;
      seen.add(originalTakri);
      words.push(makeWord({
        originalTakri,
        roman: entry.roman ?? '',
        gloss: entry.meaning ?? '',
      }));
    }
  }

  return words;
}

/**
 * The Reader library has ya/ra/ha clusters and clusters the spelling pass rewrites.
 * It has no doubled consonant, so the geminate example uses क, a letter that
 * appears throughout the library (एक, तकरी, काम), written twice in Devanagari.
 */
function clusterExamples() {
  const geminate = fromDevanagari('क्क');

  return [
    makeWord({
      originalTakri: '𑚢𑚮𑚙𑚶𑚤𑚭',
      roman: 'mitraa',
      gloss: 'Friend (Sanskrit-origin, used in formal speech)',
      rule: CLUSTER_RULES.traditional_conjunct,
      source: 'cluster-example',
    }),
    makeWord({
      originalTakri: geminate.takri,
      roman: 'kka',
      gloss: 'Doubled ka — library letter क',
      devanagari: 'क्क',
      rule: CLUSTER_RULES.geminate_cluster,
      source: 'cluster-example',
    }),
    makeWord({
      originalTakri: '𑚝𑚢𑚨𑚶𑚙𑚲',
      roman: 'namaste',
      gloss: 'Greeting — I bow to you',
      rule: CLUSTER_RULES.other_cluster,
      source: 'cluster-example',
    }),
  ];
}

export const PRACTICE_WORDS = glossaryWords();

export const CLUSTER_EXAMPLES = clusterExamples();

/** Words group for Practice Sheets and the Snap Words deck. */
export const PRACTICE_WORD_ITEMS = [
  ...PRACTICE_WORDS,
  ...CLUSTER_EXAMPLES.filter(
    (example) => !PRACTICE_WORDS.some((word) => word.originalTakri === example.originalTakri),
  ),
];
