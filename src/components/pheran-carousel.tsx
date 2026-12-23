import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ArrowRight,Pause,Play} from 'lucide-react';
import {products,productPrice,money} from '../shop';
import ProductImage from './product-image';
import './pheran-carousel.css';

const featured=['PH-001','PH-003','PH-006','PH-007','PH-010','PH-011','PH-013','PH-015','PH-016','PH-017','PH-018','PH-019'];
const pieces=featured.map(id=>products.find(p=>p.id===id)!);

export default function PheranCarousel({select,catalog}:{select:(index:number)=>void;catalog:()=>void}){
 const viewport=useRef<HTMLDivElement>(null),group=useRef<HTMLDivElement>(null);
 const [paused,setPaused]=useState(false),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false),[touching,setTouching]=useState(false);
 const [visible,setVisible]=useState(false),[reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion:reduce)').matches);
 const resume=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>{
  const el=viewport.current;if(!el)return;
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'80px'});
  observer.observe(el);
  const media=window.matchMedia('(prefers-reduced-motion:reduce)');
  const update=()=>setReduced(media.matches);
  media.addEventListener('change',update);
  return()=>{observer.disconnect();media.removeEventListener('change',update);if(resume.current)clearTimeout(resume.current)};
 },[]);
 useEffect(()=>{
  const el=viewport.current,first=group.current;
  if(!el||!first||paused||hovered||focused||touching||!visible||reduced)return;
  let frame=0,previous=0,position=el.scrollLeft;
  const tick=(time:number)=>{
   const width=first.getBoundingClientRect().width;
   if(previous&&!document.hidden&&width>0){
    position=(position+Math.min(time-previous,40)*.024)%width;
    el.scrollLeft=position;
   }
   previous=time;frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  return()=>cancelAnimationFrame(frame);
 },[paused,hovered,focused,touching,visible,reduced]);
 const release=()=>{if(resume.current)clearTimeout(resume.current);resume.current=setTimeout(()=>setTouching(false),1600)};
 return <section id="pherans" className="pheran-section" aria-labelledby="pheran-title">
  <header className="pheran-heading">
   <span className="eyebrow">Wool &amp; embroidery</span>
   <h2 id="pheran-title">Kashmiri pherans</h2>
   <p>Colour, warmth and a little of the valley.</p>
  </header>
  <div className="pheran-window" ref={viewport} tabIndex={0} role="region" aria-label="Pheran carousel. Scroll sideways to explore."
   onPointerEnter={e=>{if(e.pointerType==='mouse')setHovered(true)}} onPointerLeave={()=>setHovered(false)}
   onPointerDown={()=>{if(resume.current)clearTimeout(resume.current);setTouching(true)}}
   onPointerUp={release} onPointerCancel={release}
   onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false)}}>
   <div className="pheran-track">
    {[0,1].map(copy=><div ref={copy===0?group:undefined} key={copy} className="pheran-group" aria-hidden={copy===1?true:undefined}>
     {pieces.map(p=><button type="button" key={p.id} tabIndex={copy===1?-1:0} className="pheran-piece" onClick={()=>select(products.indexOf(p))} aria-label={'View '+p.name}>
      <div className="pheran-photo"><ProductImage src={p.image} alt={copy===0?p.name:''} width="1024" height="1536" sizes="(max-width:700px) 46vw, 260px"/></div>
      <span className="pheran-piece-name">{p.name}<ArrowUpRight size={15}/></span>
      <span className="pheran-piece-price"><strong>{productPrice(p)}</strong><del>MRP {money(p.mrp!)}</del><small>25% off</small></span>
     </button>)}
    </div>)}
   </div>
  </div>
  <footer className="pheran-controls">
   <button type="button" className="pheran-view-all" onClick={catalog}>View all pherans<ArrowRight size={17}/></button>
   {!reduced&&<button type="button" className="pheran-pause" aria-label={paused?'Play carousel':'Pause carousel'} onClick={()=>setPaused(value=>!value)}>
    {paused?<Play size={13}/>:<Pause size={13}/>}<span>{paused?'Play':'Pause'}</span>
   </button>}
  </footer>
 </section>;
}
