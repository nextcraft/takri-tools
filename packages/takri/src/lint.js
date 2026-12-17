import { isAssignedTakri, isDevanagariCodePoint, TAKRI_BLOCK_START, TAKRI_BLOCK_END } from './unicode.js';
import { spellTakri, spellingFails } from './spelling.js';

function isAllowedPunctuation(ch) {
  return /[\s.,!?;:'"()[\]{}…।॥\-\u0964\u0965]/.test(ch);
}

export function lint(text) {
  const input = text ?? '';
  const issues = [];

  if (!input) {
    return { ok: true, issues: [] };
  }

  let index = 0;
  for (const ch of input) {
    const cp = ch.codePointAt(0);

    if (ch === '\uFFFD') {
      issues.push({ code: 'replacement_char', message: 'Replacement character U+FFFD found', index });
    } else if (cp >= TAKRI_BLOCK_START && cp <= TAKRI_BLOCK_END) {
      if (!isAssignedTakri(cp)) {
        issues.push({
          code: 'unassigned_takri',
          message: `Unassigned Takri code point U+${cp.toString(16).toUpperCase()}`,
          index,
        });
      }
    } else if (isAllowedPunctuation(ch) || cp < 0x80) {
      // ASCII and shared punctuation stay legal beside Takri.
    } else if (isDevanagariCodePoint(cp)) {
      issues.push({
        code: 'leftover_devanagari',
        message: `Devanagari code point U+${cp.toString(16).toUpperCase()} in Takri text`,
        index,
      });
    } else {
      issues.push({
        code: 'non_takri',
        message: `Non-Takri code point U+${cp.toString(16).toUpperCase()}`,
        index,
      });
    }

    index += 1;
  }

  for (const note of spellTakri(input).notes) {
    issues.push({
      code: note.code,
      message: note.message,
      index: note.index,
      literal: note.literal,
      suggestion: note.suggestion,
    });
  }

  const ok = issues.every((issue) => !spellingFails(issue) && issue.code !== 'unassigned_takri'
    && issue.code !== 'leftover_devanagari'
    && issue.code !== 'non_takri'
    && issue.code !== 'replacement_char');

  return { ok, issues };
}
