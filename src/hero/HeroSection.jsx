import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import * as d3 from 'd3';
import { ALL_CONSONANTS, VOWELS } from '../data/takri-mappings';
import './HeroSection.css';

const TAKRI_TITLE = '𑚔𑚭𑚊𑚤𑚯';
const DEVA_TITLE = 'टाकरी';
const GLYPHS = [...VOWELS, ...ALL_CONSONANTS].map((item) => item.takri);

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function HeroSection() {
  const fieldRef = useRef(null);

  useEffect(() => {
    const svgEl = fieldRef.current;
    if (!svgEl) return undefined;

    const reduce = prefersReducedMotion();
    const svg = d3.select(svgEl);
    let timer;
    let frame = 0;

    const draw = () => {
      const width = svgEl.clientWidth || 1200;
      const height = svgEl.clientHeight || 640;
      svg.attr('viewBox', `0 0 ${width} ${height}`);
      svg.selectAll('*').remove();

      const narrow = width < 640;
      const nodes = d3.range(narrow ? 0 : reduce ? 12 : 28).map((i) => {
        const side = i % 2 === 0 ? 0 : 1;
        const band = narrow ? 0.16 : 0.22;
        const x = side === 0
          ? 16 + Math.random() * width * band
          : width * (1 - band) + Math.random() * width * (band - 0.04);
        const y = 36 + Math.random() * (height - 72);
        return {
          glyph: GLYPHS[i % GLYPHS.length],
          x,
          y,
          size: (narrow ? 18 : 26) + Math.random() * (narrow ? 22 : 42),
          phase: Math.random() * Math.PI * 2,
          hue: i % 3,
        };
      });

      const texts = svg
        .selectAll('text')
        .data(nodes)
        .join('text')
        .attr('class', (d) => `hero-float hero-float--${d.hue}`)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .style('font-size', (d) => `${d.size}px`)
        .text((d) => d.glyph);

      const paint = (time) => {
        texts
          .attr('x', (d) => d.x + Math.sin(time / 1400 + d.phase) * 10)
          .attr('y', (d) => d.y + Math.cos(time / 1600 + d.phase) * 12)
          .attr('opacity', (d) => 0.22 + (Math.sin(time / 900 + d.phase) + 1) * 0.12);
      };

      paint(0);

      if (!reduce) {
        timer = d3.timer((elapsed) => {
          frame = elapsed;
          paint(elapsed);
        });
      }
    };

    const observer = new ResizeObserver(() => draw());
    observer.observe(svgEl);
    draw();

    return () => {
      observer.disconnect();
      timer?.stop();
      svg.selectAll('*').interrupt();
      void frame;
    };
  }, []);

  return (
    <section className="hero">
      <svg ref={fieldRef} className="hero-field" aria-hidden="true" />
      <div className="hero-copy">
        <p className="hero-kicker">Unicode 18 · Dogri · Kangri · Pahari</p>
        <h1 className="hero-title" lang="und-Takr">{TAKRI_TITLE}</h1>
        <p className="hero-deva">{DEVA_TITLE}</p>
        <p className="hero-caption">
          Write, read, and practice Takri, with Devanagari beside it for checking.
        </p>
        <div className="hero-actions">
          <Link to="/transliterator" className="hero-btn hero-btn--primary">Start writing</Link>
          <Link to="/reader" className="hero-btn">Open the reader</Link>
        </div>
      </div>
    </section>
  );
}
