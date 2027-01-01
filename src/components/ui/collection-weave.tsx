import {useLayoutEffect, useRef} from 'react';
import {embroider} from './weave';
import {ChinarBackdrop} from '../site-footer';

export default function LuxuryEntrance({onDone}: {onDone: () => void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  useLayoutEffect(()=>{
    const root=dialog.current!;
    root.showModal();
    const start=performance.now();
    let stopped=false,frame=0;
    const mark=root.querySelector('img')!;
    const canvas=root.querySelector('canvas')!;
    Promise.all([document.fonts.load('180px "Cormorant Garamond"'),mark.decode()]).then(()=>{
      if(stopped)return;
      const draw=embroider(canvas,mark);
      if(!draw)return;
      root.dataset.stitched='';
      function animate(now:number){
        if(draw?.(now-start))frame=requestAnimationFrame(animate);
      }
      animate(performance.now());
    }).catch(()=>{/* The live heading remains visible if artwork cannot load. */});
    const timeout=window.setTimeout(onDone,4100);
    return ()=>{
      stopped=true;
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      root.close();
    };
  },[]);

  return <dialog ref={dialog} className="luxury-entrance" data-lenis-prevent
    aria-label="The Luxury Edit" onClick={onDone} onCancel={onDone}
    onAnimationEnd={event=>{if(event.target===event.currentTarget)onDone()}}>
    <ChinarBackdrop/>
    <div className="luxury-inscription">
      <img src="/kh-chinar-monogram.svg" alt="" fetchPriority="high"/>
      <h2>The Luxury Edit</h2>
      <canvas aria-hidden="true"/>
      <small>Pahalgam · Kashmir</small>
    </div>
  </dialog>;
}
