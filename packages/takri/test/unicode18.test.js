import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fromDevanagari,
  lint,
  spellTakri,
  applySpellingNote,
  graphemes,
  segmenterGraphemes,
  UNICODE_VERSION,
  assignedTakriCodePoints,
} from '../src/index.js';
import {
  VOWELS,
  VOWEL_SIGNS,
  ALL_CONSONANTS,
  SPECIAL_CONSONANTS,
  SIGNS,
  NUMERALS,
  SYMBOLS,
} from '../src/mappings.js';

test('package targets Unicode 18.0.0', () => {
  assert.equal(UNICODE_VERSION, '18.0.0');
  assert.equal(assignedTakriCodePoints().length, 68);
});

test('mappings cover exactly the 68 assigned Takri characters', () => {
  const listed = [
    ...VOWELS,
    ...VOWEL_SIGNS,
    ...ALL_CONSONANTS,
    ...SPECIAL_CONSONANTS,
    ...Object.values(SIGNS),
    ...NUMERALS,
  ];
  const codes = listed.map((char) => Number.parseInt(char.code.replace('U+', ''), 16));
  assert.deepEqual([...codes].sort((a, b) => a - b), assignedTakriCodePoints());
  for (const char of listed) {
    assert.match(char.unicodeName, /^TAKRI /);
  }
  assert.equal(listed.find((char) => char.code === 'U+1168B').annotation, 'Also used to denote ssa.');
  assert.match(listed.find((char) => char.code === 'U+116B8').annotation, /earlier writings/);
  assert.match(listed.find((char) => char.code === 'U+116B9').annotation, /U\+0A76/);
  assert.equal(SYMBOLS.danda.sharedPunctuation, true);
  assert.match(SYMBOLS.om.annotation, /U\+11688/);
});

test('lint rejects reserved slots inside the Takri block', () => {
  for (const char of ['\u{116BA}', '\u{116CA}']) {
    const result = lint(char);
    assert.equal(result.ok, false);
    assert.ok(result.issues.some((issue) => issue.code === 'unassigned_takri'));
  }
});

test('fromDevanagari warns for Unicode 18 Devanagari Extended-A', () => {
  const alternate = fromDevanagari('\u{11B0A}');
  assert.ok(alternate.warnings.some((warning) => warning.includes('11B0A')));
  assert.ok(alternate.takri.includes('\u{11B0A}'));

  const extended = fromDevanagari('\u{A8E0}');
  assert.ok(extended.warnings.some((warning) => warning.includes('A8E0')));
});

test('Takri virama does not swallow the next consonant', () => {
  const text = '\u{1168A}\u{116B6}\u{116A4}';
  const clusters = graphemes(text);
  assert.equal(clusters.length, 2);
  assert.equal(clusters[0], '\u{1168A}\u{116B6}');
  assert.equal(clusters[1], '\u{116A4}');
  assert.deepEqual(clusters, segmenterGraphemes(text, 'und-Takr'));
});

test('Devanagari conjunct stays one grapheme', () => {
  const text = 'क्क';
  assert.equal(graphemes(text).length, 1);
  assert.deepEqual(graphemes(text), segmenterGraphemes(text, 'und-Deva'));
});

test('spelling rewrites decomposed vowels and reports clusters', () => {
  const vowels = [
    ['\u{11680}\u{116AD}', '\u{11681}'],
    ['\u{11686}\u{116B2}', '\u{11687}'],
    ['\u{11680}\u{116B4}', '\u{11688}'],
    ['\u{11680}\u{116B5}', '\u{11689}'],
  ];
  for (const [literal, atomic] of vowels) {
    const note = spellTakri(literal).notes[0];
    assert.equal(note.code, 'decomposed_vowel');
    assert.equal(note.suggestion, atomic);
    assert.equal(applySpellingNote(literal, note), atomic);
    assert.equal(lint(literal).ok, false);
  }

  const ya = fromDevanagari('क्य');
  const yaNote = spellTakri(ya.takri).notes.find((note) => note.code === 'traditional_conjunct');
  assert.ok(yaNote);
  assert.equal(yaNote.suggestion, null);
  assert.equal(lint(ya.takri).ok, true);

  const geminate = fromDevanagari('क्क');
  const geminateNote = spellTakri(geminate.takri).notes.find((note) => note.code === 'geminate_cluster');
  assert.ok(geminateNote);
  assert.equal(applySpellingNote(geminate.takri, geminateNote), '\u{1168A}');
  assert.equal(lint(geminate.takri).ok, false);

  const other = fromDevanagari('स्त');
  const otherNote = spellTakri(other.takri).notes.find((note) => note.code === 'other_cluster');
  assert.ok(otherNote);
  assert.equal(otherNote.suggestion.includes('\u{116B6}'), false);
  assert.equal(lint(other.takri).ok, false);
});
