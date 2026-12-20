import { Link } from 'react-router';
import { graphemes } from '../lib/script-utils';
import './ToolCard.css';

export default function ToolCard({ to, title, takriTitle, description, accent }) {
  const glyph = takriTitle ? graphemes(takriTitle)[0] : '';

  return (
    <Link to={to} className="tool-tile" style={{ '--tile-accent': accent }}>
      <span className="tool-tile-glyph" lang="und-Takr" aria-hidden="true">
        {glyph}
      </span>
      <span className="tool-tile-kicker">{takriTitle}</span>
      <h3 className="tool-tile-title">{title}</h3>
      <p className="tool-tile-caption">{description}</p>
    </Link>
  );
}
