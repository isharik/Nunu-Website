import {useLayoutEffect,useRef} from 'react';
import {ArrowUpRight,ChevronLeft,ChevronRight,ShoppingBag,X} from 'lucide-react';
import {luxuryProducts as pieces} from '../luxury';
import {money,type Product} from '../shop';
import ProductImage from './product-image';
import ProductGallery from './product-gallery';

type Props={piece?:string;show:(id:string)=>void;close:()=>void;bag:()=>void;count:number;add:(item:Product)=>void};
function Price({item}:{item:Product}){
 return <span className="lx-price">{money(item.price!)} <del>MRP {money(item.mrp!)}</del> <small>{Math.round(100*(1-item.price!/item.mrp!))}% off</small></span>
}
function Piece({item,show,close,add}:{item:Product}&Pick<Props,'show'|'close'|'add'>){
 const ref=useRef<HTMLDialogElement>(null);
 const group=pieces.filter(piece=>piece.subcategory===item.subcategory);
 const index=group.indexOf(item);
 useLayoutEffect(()=>{
  const dialog=ref.current!,previous=document.body.style.overflow;
  dialog.showModal();document.body.style.overflow='hidden';
  return ()=>{dialog.close();document.body.style.overflow=previous};
 },[]);
 const step=(delta:number)=>{const target=group[index+delta];if(target)show(target.id)};
 return <dialog ref={ref} className="lx-dialog" data-lenis-prevent="" aria-labelledby="lx-name"
  onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current)close()}}>
  <div className="lx-bar"><span>Luxury edit &nbsp; / &nbsp; {item.id}</span>
   <button aria-label="Previous shawl" disabled={index===0} onClick={()=>step(-1)}><ChevronLeft/></button>
   <button aria-label="Next shawl" disabled={index===group.length-1} onClick={()=>step(1)}><ChevronRight/></button>
   <button aria-label="Close shawl" onClick={close}><X/></button></div>
  <div className="lx-interior" key={item.id}>
   <ProductGallery name={item.name} front={item.image}/>
   <div className="lx-copy"><span className="lx-label">{item.subcategory}</span><h2 id="lx-name">{item.color}</h2>
    <Price item={item}/><p>{item.description}</p>
    <dl><div><dt>Fabric</dt><dd>{item.detail}</dd></div><div><dt>Size</dt><dd>One size</dd></div></dl>
    <button className="lx-buy" onClick={()=>add(item)}><ShoppingBag size={17}/> Add to bag</button><small className="lx-note">Studio rendering based on the original shawl. Fine motifs and colours may vary.</small>
   </div>
  </div>
 </dialog>
}
export default function LuxuryPage({piece,show,bag,count,close,add}:Props){
 const item=pieces.find(p=>p.id===piece);
 return <main id="main" className="lx">
  <section className="lx-cover">
   <img src="/images/luxury-cover.webp" fetchPriority="high" alt=""/>
   <div><span className="lx-label">Pahalgam &nbsp; · &nbsp; Kashmir</span>
   <h1><span>Kashmir</span> <em>Shawls</em></h1>
   <div className="lx-ornament" aria-hidden="true">
    <svg viewBox="0 0 64 20" fill="none" stroke="currentColor" strokeWidth="1.15">
     <path d="M32 2Q39 10 32 18Q25 10 32 2ZM27 10Q22 3 13 6Q19 12 27 10ZM37 10Q42 3 51 6Q45 12 37 10ZM8 10Q17 17 27 12M56 10Q47 17 37 12"/>
     <path fill="currentColor" d="M32 8l1 2-1 2-1-2z"/>
     <circle cx="3" cy="10" r="1"/><circle cx="61" cy="10" r="1"/>
    </svg>
   </div></div>
  </section>
  {[...new Set(pieces.map(p=>p.subcategory))].map((groupName,i)=><section key={groupName} className="lx-set" id={'lx-'+i}>
   <header><span className="lx-label">0{i+1}</span><h2>{groupName==='Jama shawl with Zari'?'Jama with Zari':groupName==='Kani border shawl'?'Kani Border':groupName}</h2><span className="lx-label">Semi Pashmina</span></header>
   <div className="lx-grid">{pieces.filter(p=>p.subcategory===groupName).map(p=><button key={p.id} onClick={()=>show(p.id)} aria-label={'View '+p.name}>
    <span className="lx-frame"><ProductImage src={p.image} sizes="(max-width: 700px) 48vw, 300px" alt={p.name} width="720" height="1080"/><ArrowUpRight/></span>
    <span className="lx-name">{p.color}</span><Price item={p}/>
   </button>)}</div>
  </section>)}
  {count>0&&<button className="lx-selection" onClick={bag}><ShoppingBag size={16}/> View bag ({count})</button>}
  {item&&<Piece item={item} show={show} close={close} add={add}/>}
 </main>
}
