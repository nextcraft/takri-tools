import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './HeroSection.css';

const TAKRI_TITLE = '𑚔𑚭𑚊𑚤𑚯';
const DEVA_TITLE = 'टाकरी';
const CAPTION = 'write, read, and practice Takri, with Devanagari beside it for checking.';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function HeroSection() {
  const svgRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    const svgEl = svgRef.current;
    const captionEl = captionRef.current;
    if (!svgEl || !captionEl) return undefined;

    let cancelled = false;
    const svgSel = d3.select(svgEl);
    const captionSel = d3.select(captionEl);

    const draw = () => {
      if (cancelled) return;

      const svg = svgSel;
      svg.selectAll('*').remove();

      const width = 720;
      const height = 220;
      svg
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('role', 'img')
        .attr('aria-label', `${TAKRI_TITLE} ${DEVA_TITLE}`);

      const takri = svg
        .append('text')
        .attr('class', 'hero-specimen-takri')
        .attr('x', width / 2)
        .attr('y', 108)
        .attr('text-anchor', 'middle')
        .text(TAKRI_TITLE);

      const deva = svg
        .append('text')
        .attr('class', 'hero-specimen-deva')
        .attr('x', width / 2)
        .attr('y', 156)
        .attr('text-anchor', 'middle')
        .text(DEVA_TITLE);

      const rule = svg
        .append('line')
        .attr('class', 'hero-specimen-rule')
        .attr('x1', 96)
        .attr('y1', 188)
        .attr('x2', 96)
        .attr('y2', 188);

      const caption = captionSel;
      const reduce = prefersReducedMotion();

      if (reduce) {
        takri.attr('opacity', 1);
        deva.attr('opacity', 1);
        rule.attr('x2', width - 96).attr('opacity', 1);
        caption.style('opacity', 1);
        return;
      }

      takri.attr('opacity', 0);
      deva.attr('opacity', 0);
      rule.attr('opacity', 1);
      caption.style('opacity', 0);

      takri.transition().duration(700).ease(d3.easeCubicOut).attr('opacity', 1);
      deva.transition().delay(180).duration(700).ease(d3.easeCubicOut).attr('opacity', 1);
      rule
        .transition()
        .delay(780)
        .duration(520)
        .ease(d3.easeCubicOut)
        .attr('x2', width - 96);
      caption.transition().delay(1200).duration(480).style('opacity', 1);
    };

    const ready = document.fonts?.ready ?? Promise.resolve();
    ready.then(draw);

    return () => {
      cancelled = true;
      svgSel.interrupt();
      captionSel.interrupt();
      svgSel.selectAll('*').interrupt();
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero-sheet">
        <svg ref={svgRef} className="hero-specimen" />
        <p ref={captionRef} className="hero-caption">
          {CAPTION}
        </p>
      </div>
    </section>
  );
}
