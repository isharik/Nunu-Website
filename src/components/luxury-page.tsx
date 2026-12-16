import {useLayoutEffect,useRef} from 'react';
import {ArrowDown,ArrowLeft,ArrowUpRight,ChevronLeft,ChevronRight,ShoppingBag,X} from 'lucide-react';
import {luxuryProducts as pieces} from '../luxury';
import {money,type Product} from '../shop';
import ProductImage from './product-image';
import ProductGallery from './product-gallery';

type Props={piece?:string;show:(id:string)=>void;close:()=>void;back:()=>void;add:(item:Product)=>void};
function Price({item}:{item:Product}){
 return <span className="lx-price">{money(item.price!)} <del>MRP {money(item.mrp!)}</del> <small>{Math.round(100*(1-item.price!/item.mrp!))}% off</small></span>
}
function Piece({item,show,close,add}:{item:Product}&Pick<Props,'show'|'close'|'add'>){
 const ref=useRef<HTMLDialogElement>(null);
 const index=pieces.indexOf(item);
 useLayoutEffect(()=>{
  const dialog=ref.current!,previous=document.body.style.overflow;
  dialog.showModal();document.body.style.overflow='hidden';
  return ()=>{dialog.close();document.body.style.overflow=previous};
 },[]);
 const step=(delta:number)=>show(pieces[(index+delta+pieces.length)%pieces.length].id);
 return <dialog ref={ref} className="lx-dialog" data-lenis-prevent="" aria-labelledby="lx-name"
  onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current)close()}}>
  <div className="lx-bar"><span>Luxury edit &nbsp; / &nbsp; {item.id}</span>
   <button aria-label="Previous shawl" onClick={()=>step(-1)}><ChevronLeft/></button>
   <button aria-label="Next shawl" onClick={()=>step(1)}><ChevronRight/></button>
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
export default function LuxuryPage({piece,show,back,close,add}:Props){
 const item=pieces.find(p=>p.id===piece);
 return <main id="main" className="lx">
  <section className="lx-cover">
   <img src={pieces[0].image} fetchPriority="high" alt="Celadon Jama shawl with rose and teal medallions"/>
   <button className="lx-back" onClick={back}><ArrowLeft size={16}/> Main collection</button>
   <div><span className="lx-label">Kashmir Handicrafts &nbsp; / &nbsp; Pahalgam</span>
   <h1>The Luxury <em>Edit</em></h1>
   <nav aria-label="Luxury shawls">{['Jama with Zari','Kani Border'].map((name,i)=><button key={name} onClick={()=>document.getElementById('lx-'+i)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>{name}<ArrowDown size={15}/></button>)}</nav></div>
  </section>
  {['Jama with Zari','Kani Border'].map((name,i)=><section key={name} className="lx-set" id={'lx-'+i}>
   <header><span className="lx-label">0{i+1}</span><h2>{name}</h2><span className="lx-label">Semi Pashmina</span></header>
   <div className="lx-grid">{pieces.slice(i*3,i*3+3).map(p=><button key={p.id} onClick={()=>show(p.id)} aria-label={'View '+p.name}>
    <span className="lx-frame"><ProductImage src={p.image} sizes="(max-width: 700px) 65vw, 300px" alt={p.name} width="720" height="1080"/><ArrowUpRight/></span>
    <span className="lx-name">{p.color}</span><Price item={p}/>
   </button>)}</div>
  </section>)}
  {item&&<Piece item={item} show={show} close={close} add={add}/>}
 </main>
}
