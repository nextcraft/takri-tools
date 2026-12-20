import HeroSection from '../hero/HeroSection';
import ToolCard from '../components/ToolCard';
import { TAKRI_SNAP_FORMAL_NAME, TAKRI_SNAP_TITLE_TAKRI } from '../data/takri-snap';
import { UNICODE_VERSION, UNICODE_TAKRI_CHART_URL } from '../data/takri-mappings';
import './Home.css';

const TOOLS = [
  {
    to: '/transliterator',
    title: 'Transliterator',
    takriTitle: '𑚔𑚭𑚊𑚤𑚯',
    description: 'Type Roman and read Devanagari beside Takri.',
    accent: '#e23d2a',
  },
  {
    to: '/practice-sheets',
    title: 'Practice Sheets',
    takriTitle: '𑚀𑚡𑚭𑚣𑚭𑚨',
    description: 'Print worksheets for writing Takri with Devanagari beside each letter.',
    accent: '#e8a317',
  },
  {
    to: '/character-reference',
    title: 'Character Reference',
    takriTitle: '𑚦𑚤𑚶𑚘 𑚨𑚫𑚛𑚤𑚶𑚡',
    description: 'Browse the Takri alphabet with Devanagari equivalents.',
    accent: '#3b2a8c',
  },
  {
    to: '/copy-studio',
    title: 'Copy Studio',
    takriTitle: '𑚔𑚭𑚊𑚤𑚯',
    description: 'Compose Takri for design tools, with Devanagari for checking.',
    accent: '#0f7a72',
  },
  {
    to: '/reader',
    title: 'Takri Reader',
    takriTitle: '𑚏𑚫𑚛𑚤',
    description: 'Read Takri texts with Roman and Devanagari support.',
    accent: '#c2417a',
  },
  {
    to: '/trainer',
    title: TAKRI_SNAP_FORMAL_NAME,
    takriTitle: TAKRI_SNAP_TITLE_TAKRI,
    description: 'Match Takri letters and words with Devanagari.',
    accent: '#d97706',
  },
  {
    to: '/agents-kit',
    title: 'Agents Kit',
    takriTitle: '𑚔𑚭𑚊𑚤𑚯',
    description: 'CLI, MCP, and skills so agents emit real Unicode Takri.',
    accent: '#2563eb',
  },
];

export default function Home() {
  return (
    <div className="home">
      <HeroSection />

      <section className="tools-section">
        <div className="section-container">
          <p className="section-kicker">The suite</p>
          <h2 className="section-title">Seven ways into the script</h2>
          <div className="tool-grid">
            {TOOLS.map((tool) => (
              <ToolCard key={tool.to} {...tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="section-container about-panel">
          <p className="section-kicker">About Takri</p>
          <h2 className="section-title">A hill script, still in motion</h2>
          <p className="about-text">
            Takri (𑚔𑚭𑚊𑚤𑚯) is a historical Brahmic script used for writing Dogri, Kangri,
            and other Pahari languages of northern India. Encoded in the Unicode block
            U+11680–U+116CF, Takri is closely related to Devanagari and shares a near
            one-to-one character correspondence with it.
          </p>
          <p className="about-text">
            This project aims to create practical digital tools that make it easier
            to produce content in Takri, learn the script, and preserve this important
            part of cultural heritage.
          </p>
          <p className="about-meta">
            Unicode {UNICODE_VERSION} · Block U+11680 · Open source
          </p>
        </div>
      </section>

      <footer className="home-footer">
        <div className="section-container">
          <p>
            Built with care for the Takri script community · Transliteration data from{' '}
            <a href="https://aksharamukha.appspot.com/" target="_blank" rel="noopener noreferrer">
              Aksharamukha
            </a>{' '}
            · Unicode character data from the{' '}
            <a href={UNICODE_TAKRI_CHART_URL} target="_blank" rel="noopener noreferrer">
              Unicode Consortium
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
