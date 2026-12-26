import {ornament} from './ui/ornament';
import SimilarPieces from './similar-pieces';
import blueStudios from '../luxury-studios.json';
import {useLayoutEffect,useState,useRef,type CSSProperties} from 'react';
import {ArrowUpRight,ChevronLeft,ChevronRight,ShoppingBag,X} from 'lucide-react';
import {luxuryProducts as pieces,lightGroupFor,luxurySections} from '../luxury';
import {money,type Product} from '../shop';
import ProductImage from './product-image';
import ProductGallery from './product-gallery';

type Props={piece?:string;show:(id:string)=>void;close:()=>void;bag:()=>void;count:number;add:(item:Product,size:string)=>void};
const blueStudio='linear-gradient(165deg,#101820,#19252e 48%,#202f39)';
function hasBlueStudio(id:string){
 const number=Number(id.slice(3));
 return (number>=7&&number<=17)||(number>=21&&number<=27);
}
function studioStyle(id:string){
 return {'--studio':(blueStudios as Record<string,string>)[id]??(['LX-018','LX-019','LX-020'].includes(id)?'#fff':blueStudio)} as CSSProperties;
}

function CopperDetail({src,edge}:{src:string;edge?:boolean}){
 return <span className="lx-detail" aria-hidden="true">
  <span><ProductImage src={src} sizes="(max-width: 700px) 48vw, 300px" alt="" style={{objectPosition:edge?'50% 1%':'50% 50%'}}/></span>
  <span className="lx-label">{edge?'Fringed edge':'Floral motifs'}</span>
 </span>
}

function Price({item}:{item:Product}){
 if(item.price===item.mrp)return <span className="lx-price">MRP {money(item.price!)}</span>
 return <span className="lx-price">{money(item.price!)} <del>MRP {money(item.mrp!)}</del> <small>{Math.round(100*(1-item.price!/item.mrp!))}% off</small></span>
}
function Piece({item,show,close,add}:{item:Product}&Pick<Props,'show'|'close'|'add'>){
 const [size,setSize]=useState('');
 const [yellow,setYellow]=useState(false);
 const colour=yellow && item.id==='LX-018'?'Dusty yellow':item.color;
 const coat=item.category==='Coats';
 const ref=useRef<HTMLDialogElement>(null);
 const group=pieces.filter(piece=>piece.subcategory===item.subcategory);
 const index=group.indexOf(item);
 useLayoutEffect(()=>{
  const dialog=ref.current!,previous=document.body.style.overflow;
  dialog.showModal();document.body.style.overflow='hidden';
  return ()=>{dialog.close();document.body.style.overflow=previous};
 },[]);
 const step=(delta:number)=>{setYellow(false);const target=group[index+delta];if(target)show(target.id)};
 return <dialog ref={ref} style={studioStyle(item.id)} className={(coat?'lx-dialog lx-light lx-coat':lightGroupFor(item)?'lx-dialog lx-light':'lx-dialog')+(hasBlueStudio(item.id)?' lx-blue':'')} data-lenis-prevent="" aria-labelledby="lx-name"
  onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current)close()}}>
  <div className="lx-bar"><span>Luxury edit &nbsp; / &nbsp; {item.id}</span>
   {group.length>1&&<><button aria-label={coat?"Previous coat":"Previous shawl"} disabled={index===0} onClick={()=>step(-1)}><ChevronLeft/></button>
   <button aria-label={coat?"Next coat":"Next shawl"} disabled={index===group.length-1} onClick={()=>step(1)}><ChevronRight/></button></>}
   <button aria-label={coat?"Close coat":"Close shawl"} onClick={close}><X/></button></div>
  <div className="lx-interior" key={item.id}>
   <ProductGallery name={item.name} front={item.image} garment={item.garmentImage}/>
   <div className="lx-copy"><span className="lx-label">{item.subcategory}</span><h2 id="lx-name">{coat?colour:item.color}</h2>
    <Price item={item}/><p>{item.description}</p>
    <dl>{item.detail&&<div><dt>Fabric</dt><dd>{item.detail}</dd></div>}{!coat&&<div><dt>Size</dt><dd>One size</dd></div>}</dl>
    {coat&&<>
     <fieldset className="product-colours"><legend>Colour{colour!==item.color?' · shown in '+item.color:''}</legend>
      {item.colourOptions?.map(c=><button key={c} aria-pressed={colour===c} onClick={()=>{
       const target=group.find(p=>p.color===c);
       setYellow(!target);
       show((target??group[0]).id);
      }}>{c}</button>)}
     </fieldset>
     <fieldset className="product-colours"><legend>Choose your size</legend>
      {['XS','S','M','L','XL'].map(s=><button key={s} aria-pressed={size===s} onClick={()=>setSize(s)}>{s}</button>)}
     </fieldset>
    </>}
    <button className="lx-buy" disabled={coat&&!size} onClick={()=>add(item,coat?size+' · '+colour:'One size')}><ShoppingBag size={17}/> Add to bag</button><small className="lx-note">Studio rendering based on the original {coat?'coat':'shawl'}. Fine motifs and colours may vary.</small>
    <SimilarPieces item={item} pool={pieces} choose={target=>{setYellow(false);setSize('');show(target.id);ref.current?.scrollTo(0,0)}}/>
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
   <h1><span>Kashmir in</span> <em>every thread</em></h1>
   <div className="lx-ornament" aria-hidden="true">
    <svg viewBox="-216 -40 432 80" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
     {ornament.map(({d,transform},i)=><path key={i} d={d} transform={transform}/>)}
     <circle r="5" fill="currentColor"/>
    </svg>
   </div></div>
  </section>
  {luxurySections.map(({groupName,group,light},i)=>{
   const title = groupName==='Jama shawl with Zari' ? 'Jama with Zari'
     : groupName==='Kani border shawl' ? 'Kani Border' : light?.title ?? groupName ?? group[0].name;
   const detail = light ? light.detail || (light.title==='Palledar' ? 'Sozni embroidery' : '') : group[0].detail;
   return <section key={groupName} className={light||group[0].category==='Coats'?'lx-set lx-light':'lx-set'} id={'lx-'+i}>
   {group.every(p=>p.price===4500) && !luxurySections[i-1]?.group.every(p=>p.price===4500) && <div className="lx-chapter lx-label">The light collection</div>}
   <header className="lx-heading">
    <div className="lx-label">
     <span>{String(i+1).padStart(2,'0')}</span>
     {detail && !title.includes(detail) && <span>{detail}</span>}
    </div>
    <h2>{title}</h2>
   </header>
   <div className="lx-grid">{group.map(p=><button key={p.id} className={p.id==='LX-017'?'lx-copper':undefined} onClick={()=>show(p.id)} aria-label={'View '+p.name+(p.category==='Coats'?' in '+p.color:'')}>
    <span className={"lx-frame"+(hasBlueStudio(p.id)?" lx-blue":"")} style={studioStyle(p.id)}>
     {p.id==='LX-017' && <CopperDetail src={p.image}/>}
     <ProductImage src={p.image} sizes="(max-width: 700px) 48vw, 300px" alt={p.name} width="720" height="1080"/>
     {p.id==='LX-017' && <CopperDetail src={p.image} edge/>}
     <ArrowUpRight/>
    </span>
    <span className="lx-name">{p.color}</span><Price item={p}/>
   </button>)}</div>
  </section>})}
  {count>0&&<button className="lx-selection" onClick={bag}><ShoppingBag size={16}/> View bag ({count})</button>}
  {item&&<Piece item={item} show={show} close={close} add={add}/>}
 </main>
}
