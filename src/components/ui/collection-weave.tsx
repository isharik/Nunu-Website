import {useLayoutEffect, useRef} from 'react';
import {createEmbroidery, embroideryWidth} from './weave';

const startDelay = 180;
const stitchDuration = 2500;
const holdDuration = 950;
const settleAt = startDelay + stitchDuration + holdDuration;
const settleDuration = 1000;

export default function LuxuryEntrance({onDone}: {onDone: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const threads = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const root = dialog.current!, canvas = threads.current!;
    root.style.setProperty('--settle-at', settleAt + 'ms');
    root.style.setProperty('--settle-duration', settleDuration + 'ms');
    root.showModal();
    let draw = createEmbroidery(canvas);
    const started = performance.now();
    let frame = 0;
    // Measure the live ornament so the last stitch lands in the same spot
    // even when the heading wraps or the viewport changes orientation.
    let landing: Animation | undefined;
    function land() {
      const target = document.querySelector('.lx-cover .lx-ornament svg')?.getBoundingClientRect();
      if (!target?.width) return;
      const box = canvas.getBoundingClientRect();
      const dx = target.left + target.width/2 - box.left - box.width/2;
      const dy = target.top + target.height/2 - box.top - box.height/2;
      const scale = target.width / embroideryWidth(box.width,box.height);
      landing = canvas.animate([
        {transform:'none',opacity:1},
        {transform:`translate(${dx}px,${dy}px) scale(${scale})`,opacity:.9}
      ], {duration:settleDuration,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'});
    }
    const settle = window.setTimeout(land, settleAt);
    function animate(now: number) {
      const progress = Math.min(1, Math.max(0, (now - started - startDelay) / stitchDuration));
      draw?.(progress);
      if (progress < 1 && draw) frame = requestAnimationFrame(animate);
    }
    function resize() {
      if (landing) return;
      draw = createEmbroidery(canvas);
      cancelAnimationFrame(frame);
      animate(performance.now());
    }
    window.addEventListener('resize',resize);
    animate(started);
    const timeout = window.setTimeout(onDone, settleAt + settleDuration + 600);
    return () => {
      clearTimeout(settle);
      landing?.cancel();
      clearTimeout(timeout);
      window.removeEventListener('resize',resize);
      cancelAnimationFrame(frame);
      root.close();
    };
  }, []);

  return (
    <dialog ref={dialog} className="luxury-entrance"
      aria-label="The Luxury Edit" onClick={onDone} onCancel={onDone}
      onAnimationEnd={event=>{if(event.target===event.currentTarget)onDone()}}>
      <div className="luxury-silk">
        <img src="/images/luxury-twill.webp" alt="" fetchPriority="high"/>

        <h2>The Luxury Edit</h2>
      </div>
      <canvas ref={threads} aria-hidden="true"/>
    </dialog>
  );
}
