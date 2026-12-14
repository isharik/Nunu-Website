import {useLayoutEffect, useRef} from 'react';
import {useReducedMotion} from 'framer-motion';
import {paintWeave} from './weave';

export default function CollectionWeave({text}: {text: string}) {
  const section = useRef<HTMLElement>(null);
  const textile = useRef<HTMLImageElement>(null);
  const threads = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const root = section.current!, canvas = threads.current!, cloth = textile.current!;
    if (reduced || !canvas.getContext('2d')) return;

    let frame = 0;
    let started = 0;
    let lastY = window.scrollY;
    let phase: 'finished' | 'ready' | 'weaving' | 'lettering' | 'woven' = 'finished';

    function finish() {
      cancelAnimationFrame(frame);
      phase = 'finished';
      root.removeAttribute('data-weave');
      canvas.width = canvas.height = 1;
    }
    function arm() {
      if (phase === 'ready') return;
      cancelAnimationFrame(frame);
      phase = 'ready';
      root.dataset.weave = 'ready';
      paintWeave(canvas, cloth, 0);
    }
    function animate(now: number) {
      const elapsed = now - started;
      if (elapsed >= 2760) {
        root.dataset.weave = 'woven';
        phase = 'woven';
        canvas.width = canvas.height = 1;
        return;
      }
      paintWeave(canvas, cloth, elapsed / 2760);
      if (elapsed >= 2110 && phase === 'weaving') {
        phase = 'lettering';
        root.dataset.weave = 'lettering';
      }
      frame = requestAnimationFrame(animate);
    }
    function scroll() {
      const y = window.scrollY;
      const down = y > lastY;
      lastY = y;
      if (y <= 1) {
        arm();
        return;
      }
      if (phase === 'finished' && down) return;
      const rect = root.getBoundingClientRect();
      const height = window.innerHeight;
      if (rect.top >= height * .89 && !down) {
        arm();
      } else if (rect.bottom < height * .96) {
        if (phase !== 'finished') finish();
      } else if (phase === 'ready' && down && rect.top <= height * .42) {
        phase = 'weaving';
        root.dataset.weave = 'weaving';
        started = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }
    // Arriving from the runway, a deep link or a restored scroll position
    // should show the complete textile immediately.
    const initialAnchor = window.location.hash;
    if ((!initialAnchor || initialAnchor === '#home') &&
        (lastY <= 1 || root.getBoundingClientRect().top >= window.innerHeight * .89)) arm();
    window.addEventListener('scroll', scroll, {passive: true});
    root.addEventListener('focusin', finish);
    return () => {
      window.removeEventListener('scroll', scroll);
      root.removeEventListener('focusin', finish);
      finish();
    };
  }, [reduced]);

  return (
    <section id="kashmir-collection" className="scroll-text-chapter" ref={section} aria-label={text}>
      <div className="collection-viewport">
        <div className="collection-atelier-background" aria-hidden="true">
          <img src="/images/collection-atelier.webp" alt="" width="1672" height="941" loading="lazy"/>
        </div>
        <div className="collection-weave" aria-hidden="true">
          <picture>
            <source media="(max-aspect-ratio: 1/1)" srcSet="/images/collection-weave-tall.webp"/>
            <img ref={textile} src="/images/collection-weave.webp" alt="" decoding="async" fetchPriority="low"/>
          </picture>
          <canvas ref={threads}/>
        </div>
        <div className="scroll-text-inner">
          <span className="panel-kicker">Suits &amp; textiles · Pahalgam</span>
          <h2 id="kashmir-collection-title" aria-label={text}>
            {text.split(' ').map(word => <span key={word} aria-hidden="true">{word}</span>)}
          </h2>
          <p className="collection-chapter-copy">Suits and wraps, seen in detail.</p>
          <a className="collection-chapter-action" href="#runway">View the looks</a>
        </div>
        <div className="collection-chapter-foot">
          <span>Floral suits</span><span>Embroidered jackets</span><span>Botanical wraps</span>
        </div>
      </div>
    </section>
  );
}
