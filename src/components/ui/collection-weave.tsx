import {useLayoutEffect, useRef} from 'react';
import {paintWeave} from './weave';

export default function LuxuryEntrance({onDone}: {onDone: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const textile = useRef<HTMLImageElement>(null);
  const threads = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const root = dialog.current!, canvas = threads.current!, cloth = textile.current!;
    root.showModal();
    const started = performance.now();
    let frame = 0;
    function animate(now: number) {
      const elapsed = now - started;
      if (elapsed >= 2760) {
        root.dataset.weave = 'woven';
        canvas.width = canvas.height = 1;
        return;
      }
      paintWeave(canvas, cloth, elapsed / 2760);
      if (elapsed >= 2110 && root.dataset.weave === 'weaving') {
        root.dataset.weave = 'lettering';
      }
      frame = requestAnimationFrame(animate);
    }
    if (canvas.getContext('2d')) frame = requestAnimationFrame(animate);
    else root.dataset.weave = 'woven';
    return () => {
      cancelAnimationFrame(frame);
      root.close();
    };
  }, []);

  return (
    <dialog ref={dialog} className="luxury-entrance" data-weave="weaving"
      aria-label="The Luxury Edit" onClick={onDone} onCancel={onDone}
      onAnimationEnd={event=>{if(event.target===event.currentTarget)onDone()}}>
      <div className="collection-viewport">
        <div className="collection-atelier-background" aria-hidden="true">
          <img src="/images/collection-atelier.webp" alt="" width="1672" height="941"/>
        </div>
        <div className="collection-weave" aria-hidden="true">
          <picture>
            <source media="(max-aspect-ratio: 1/1)" srcSet="/images/collection-weave-tall.webp"/>
            <img ref={textile} src="/images/collection-weave.webp" alt="" decoding="async" fetchPriority="high"/>
          </picture>
          <canvas ref={threads}/>
        </div>
        <div className="scroll-text-inner"><h2><span>The Luxury Edit</span></h2></div>
      </div>
    </dialog>
  );
}
