import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ArrowRight,ArrowLeft} from 'lucide-react';
import {products,productPrice,money} from '../shop';
import ProductImage from './product-image';
import './pheran-gallery.css';

const featured=['PH-001','PH-003','PH-006','PH-007','PH-010','PH-011','PH-013','PH-017','PH-018','PH-019'];
const pieces=featured.map(id=>products.find(p=>p.id===id)!);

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
  const observer=new ResizeObserver(update);
  observer.observe(el);
  el.addEventListener('scroll',update,{passive:true});
  return()=>{observer.disconnect();el.removeEventListener('scroll',update)};
 },[]);
 const move=(direction:number)=>{
  const {first,step}=measure();
  viewport.current!.scrollTo({left:(first+direction)*step});
 };
 const {first,count}=position;
 const end=Math.min(first+count,pieces.length);
 return <section id="pherans" className="pheran-section" aria-labelledby="pheran-title">
  <header className="pheran-heading">
   <span className="eyebrow">Wool &amp; embroidery</span>
   <h2 id="pheran-title">Kashmiri pherans</h2>
   <p>Colour, warmth and a little of the valley.</p>
  </header>
  <div id="pheran-gallery" className="pheran-window" ref={viewport} tabIndex={0} role="region" aria-label="Featured pherans">
     {pieces.map(p=><button type="button" key={p.id} className="pheran-piece" onClick={()=>select(products.indexOf(p))} aria-label={'View '+p.name}>
      <div className="pheran-photo"><ProductImage src={p.image} alt={p.name} width="1024" height="1536" sizes="(max-width:700px) 46vw, 260px"/></div>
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
   <button type="button" aria-label="Previous pheran" aria-controls="pheran-gallery" disabled={first===0} onClick={()=>move(-1)}><ArrowLeft size={18}/></button>
   <span aria-live="polite">{first+1===end?end:first+1+'\u2013'+end} of {pieces.length}</span>
   <button type="button" aria-label="Next pheran" aria-controls="pheran-gallery" disabled={first+count>pieces.length} onClick={()=>move(1)}><ArrowRight size={18}/></button>
  </div>
 </section>;
}
