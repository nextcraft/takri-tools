import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { getResolvedTheme, getStoredTheme, storeTheme } from '../lib/theme';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [theme, setTheme] = useState(() => getResolvedTheme());

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      if (!getStoredTheme()) setTheme(getResolvedTheme());
    };
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const choose = (next) => {
    storeTheme(next);
    setTheme(next);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-brand-takri">𑚔𑚭</span>
          <span className="navbar-brand-text">Takri Tools</span>
        </Link>

        {!isHome && (
          <Link to="/" className="navbar-back">
            All tools
          </Link>
        )}

        <div className="navbar-theme" role="group" aria-label="Theme">
          <button
            type="button"
            className={`navbar-theme-btn ${theme === 'light' ? 'is-current' : ''}`}
            onClick={() => choose('light')}
            aria-pressed={theme === 'light'}
          >
            Light
          </button>
          <button
            type="button"
            className={`navbar-theme-btn ${theme === 'dark' ? 'is-current' : ''}`}
            onClick={() => choose('dark')}
            aria-pressed={theme === 'dark'}
          >
            Dark
          </button>
        </div>

        <a
          href="https://github.com/Nextcraft/takri-tools"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-github"
        >
          GitHub
        </a>
      </div>
    </nav>
  );
}
