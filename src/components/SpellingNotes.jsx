import { spellTakri, applySpellingNote } from '@nextcraft/takri';
import './SpellingNotes.css';

export default function SpellingNotes({ items }) {
  const rows = [];
  for (const item of items) {
    if (!item.text) continue;
    for (const note of spellTakri(item.text).notes) {
      rows.push({ note, item });
    }
  }
  if (rows.length === 0) return null;

  return (
    <div className="spelling-row">
      <div className="spelling-row-title">Spelling</div>
      <ul className="spelling-list">
        {rows.map(({ note, item }) => (
          <li key={`${item.key}-${note.index}-${note.code}`} className="spelling-item">
            <span className="spelling-literal">{note.literal}</span>
            {note.suggestion ? (
              <span className="spelling-suggestion">{note.suggestion}</span>
            ) : null}
            <span className="spelling-message">{note.message}</span>
            {note.suggestion ? (
              <button
                type="button"
                className="spelling-apply"
                onClick={() => item.onApply(applySpellingNote(item.text, note))}
              >
                Apply
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
