import CollectionStripe from './collection-stripe';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ArrowRight} from 'lucide-react';
import {products,productPrice,money} from '../shop';
import ProductImage from './product-image';
import './pheran-gallery.css';

const featured=['PH-001','PH-003','PH-006','PH-007','PH-010','PH-011','PH-013','PH-015','PH-017','PH-018','PH-019'];
const pieces=featured.map(id=>products.find(p=>p.id===id)!);

function PheranArrow(){
 return <svg viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M7 16H43M31 6Q34 13 43 16Q34 19 31 26"/>
  <path d="M18 16Q9 16 4 9Q14 9 18 16ZM18 16Q9 16 4 23Q14 23 18 16Z" stroke="#a3854e" strokeWidth="1.3"/>
 </svg>
}

export default function PheranGallery({select,catalog}:{select:(index:number)=>void;catalog:()=>void}){
 const viewport=useRef<HTMLDivElement>(null);
 const [position,setPosition]=useState({first:0,count:1});
 const measure=()=>{
  const el=viewport.current!;
  const step=el.children[1].getBoundingClientRect().left-el.children[0].getBoundingClientRect().left;
  return {first:Math.round(el.scrollLeft/step),count:Math.round(el.clientWidth/step),step};
 };
 useEffect(()=>{
  const el=viewport.current!;
  const update=()=>{
   const {first,count}=measure();
   setPosition(old=>old.first===first&&old.count===count?old:{first,count});
  };
  const observer=new ResizeObserver(()=>{
   // Phone paging is native. Only measure scrolling when the arrows are visible.
   el.removeEventListener('scroll',update);
   if(!el.parentElement?.querySelector('.pheran-controls')?.getClientRects().length)return;
   update();
   el.addEventListener('scroll',update,{passive:true});
  });
  observer.observe(el);
  return()=>{observer.disconnect();el.removeEventListener('scroll',update)};
 },[]);
 const move=(direction:number)=>{
  const {first,count,step}=measure();
  viewport.current!.scrollTo({left:(first+direction*count)*step});
 };
 const {first,count}=position;
 return <section id="pherans" className="pheran-section" aria-labelledby="pheran-title">
  <CollectionStripe id="pheran-title" title="Kashmiri pherans" label="Wool & embroidery"/>
  <div className="pheran-browser">
  <div id="pheran-gallery" className="pheran-window" ref={viewport} tabIndex={0} role="region" aria-label="Featured pherans">
     {pieces.map(p=><button type="button" key={p.id} className="pheran-piece" onClick={()=>select(products.indexOf(p))} aria-label={'View '+p.name}>
      <div className="pheran-photo"><ProductImage src={p.image} alt={p.name} width="1024" height="1536" sizes="(max-width:700px) 46vw, (max-width:920px) 30vw, min(24vw, 345px)"/></div>
      <span className="pheran-piece-name">{p.name}<ArrowUpRight size={15}/></span>
      <span className="pheran-piece-price"><strong>{productPrice(p)}</strong><del>MRP {money(p.mrp!)}</del><small>25% off</small></span>
     </button>)}
   <button type="button" className="pheran-more" onClick={catalog}>
    <span className="eyebrow">The collection</span>
    View all pherans
    <ArrowRight size={22}/>
   </button>
  </div>
  <div className="pheran-controls">
   <button type="button" aria-label="Previous pherans" aria-controls="pheran-gallery" disabled={first===0} onClick={()=>move(-1)}><PheranArrow/></button>
   <button type="button" aria-label="Next pherans" aria-controls="pheran-gallery" disabled={first+count>pieces.length} onClick={()=>move(1)}><PheranArrow/></button>
  </div>
  </div>
 </section>;
}
