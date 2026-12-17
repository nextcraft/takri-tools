/**
 * Advisory Takri spelling from Unicode 18.0 §15.4.
 * Literal code points stay unchanged until the caller applies a suggestion.
 */

const VIRAMA = '\u{116B6}';
const NUKTA = '\u{116B7}';
const YA = '\u{116A3}';
const RA = '\u{116A4}';
const HA = '\u{116A9}';

const DECOMPOSED = new Map([
  ['\u{11680}\u{116AD}', '\u{11681}'],
  ['\u{11686}\u{116B2}', '\u{11687}'],
  ['\u{11680}\u{116B4}', '\u{11688}'],
  ['\u{11680}\u{116B5}', '\u{11689}'],
]);

const INFO_CODES = new Set(['traditional_conjunct', 'nukta']);

function isConsonant(char) {
  if (!char) return false;
  const cp = char.codePointAt(0);
  return (cp >= 0x1168a && cp <= 0x116aa) || cp === 0x116b8;
}

function clusterEnd(chars, index) {
  if (!isConsonant(chars[index])) return -1;
  let cursor = index + 1;
  if (chars[cursor] === NUKTA) cursor += 1;
  if (chars[cursor] !== VIRAMA || !isConsonant(chars[cursor + 1])) return -1;
  cursor += 2;
  if (chars[cursor] === NUKTA) cursor += 1;
  return cursor;
}

function secondConsonant(chars, index) {
  let cursor = index + 1;
  if (chars[cursor] === NUKTA) cursor += 1;
  return chars[cursor + 1];
}

/**
 * @returns {{ notes: Array<{ code: string, message: string, index: number, literal: string, suggestion: string | null, severity: 'issue' | 'info' }> }}
 */
export function spellTakri(text) {
  const input = text ?? '';
  const chars = [...input];
  const notes = [];
  let index = 0;

  while (index < chars.length) {
    const pair = chars[index] + (chars[index + 1] ?? '');
    const atomic = DECOMPOSED.get(pair);
    if (atomic) {
      notes.push({
        code: 'decomposed_vowel',
        message: 'Unicode 18 writes this vowel as one letter, not a base plus a sign.',
        index,
        literal: pair,
        suggestion: atomic,
        severity: 'issue',
      });
      index += 2;
      continue;
    }

    const end = clusterEnd(chars, index);
    if (end !== -1) {
      const literal = chars.slice(index, end).join('');
      const second = secondConsonant(chars, index);
      const first = chars[index];
      if (first === second) {
        notes.push({
          code: 'geminate_cluster',
          message: 'Takri does not write a doubled consonant. Use the single letter.',
          index,
          literal,
          suggestion: first,
          severity: 'issue',
        });
      } else if (second === YA || second === RA || second === HA) {
        notes.push({
          code: 'traditional_conjunct',
          message: 'Takri can write this ya, ra, or ha cluster. Noto Sans Takri shows the virama instead of a subjoined ya, a ra ligature, or a half-form ha.',
          index,
          literal,
          suggestion: null,
          severity: 'info',
        });
      } else {
        const suggestion = literal.replaceAll(VIRAMA, '');
        notes.push({
          code: 'other_cluster',
          message: 'Takri usually breaks this cluster with the inherent vowel instead of a virama.',
          index,
          literal,
          suggestion,
          severity: 'issue',
        });
      }
      index = end;
      continue;
    }

    if (chars[index + 1] === NUKTA) {
      notes.push({
        code: 'nukta',
        message: 'Nukta marks a loan sound. The base letter plus nukta is the Unicode spelling.',
        index,
        literal: chars[index] + NUKTA,
        suggestion: null,
        severity: 'info',
      });
      index += 2;
      continue;
    }

    index += 1;
  }

  return { notes };
}

export function spellingFails(note) {
  return !INFO_CODES.has(note.code);
}

export function applySpellingNote(text, note) {
  if (!note?.suggestion) return text ?? '';
  const chars = [...(text ?? '')];
  const width = [...note.literal].length;
  chars.splice(note.index, width, ...note.suggestion);
  return chars.join('');
}
