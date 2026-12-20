import { Link } from 'react-router';
import { graphemes } from '../lib/script-utils';
import './ToolCard.css';

export default function ToolCard({ to, title, takriTitle, description }) {
  const glyph = takriTitle ? graphemes(takriTitle)[0] : '';

  return (
    <article className="specimen-entry">
      <span className="specimen-entry-glyph" lang="und-Takr" aria-hidden="true">
        {glyph}
      </span>
      <div className="specimen-entry-body">
        <h3 className="specimen-entry-title">
          <Link to={to}>{title}</Link>
        </h3>
        <p className="specimen-entry-caption">{description}</p>
      </div>
    </article>
  );
}
