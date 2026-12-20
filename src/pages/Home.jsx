import HeroSection from '../hero/HeroSection';
import ToolCard from '../components/ToolCard';
import { TAKRI_SNAP_FORMAL_NAME, TAKRI_SNAP_TITLE_TAKRI } from '../data/takri-snap';
import { UNICODE_VERSION, UNICODE_TAKRI_CHART_URL } from '../data/takri-mappings';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <HeroSection />

      <section className="tools-section">
        <div className="section-container">
          <h2 className="section-title">Tools</h2>
          <div className="specimen-list">
            <ToolCard
              to="/transliterator"
              title="Transliterator"
              takriTitle="𑚔𑚭𑚊𑚤𑚯"
              description="Type Roman and read Devanagari beside Takri."
            />
            <ToolCard
              to="/practice-sheets"
              title="Practice Sheets"
              takriTitle="𑚀𑚡𑚭𑚣𑚭𑚨"
              description="Print worksheets for writing Takri with Devanagari beside each letter."
            />
            <ToolCard
              to="/character-reference"
              title="Character Reference"
              takriTitle="𑚦𑚤𑚶𑚘 𑚨𑚫𑚛𑚤𑚶𑚡"
              description="Browse the Takri alphabet with Devanagari equivalents."
            />
            <ToolCard
              to="/copy-studio"
              title="Copy Studio"
              takriTitle="𑚔𑚭𑚊𑚤𑚯"
              description="Compose Takri for design tools, with Devanagari for checking."
            />
            <ToolCard
              to="/reader"
              title="Takri Reader"
              takriTitle="𑚏𑚫𑚛𑚤"
              description="Read Takri texts with Roman and Devanagari support."
            />
            <ToolCard
              to="/trainer"
              title={TAKRI_SNAP_FORMAL_NAME}
              takriTitle={TAKRI_SNAP_TITLE_TAKRI}
              description="Match Takri letters with Devanagari."
            />
            <ToolCard
              to="/agents-kit"
              title="Agents Kit"
              takriTitle="𑚔𑚭𑚊𑚤𑚯"
              description="CLI, MCP, and skills so agents emit real Unicode Takri."
            />
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="section-container">
          <h2 className="section-title">About Takri</h2>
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
