import SimilarPieces from './similar-pieces';
import {useLayoutEffect,useState,useRef,type CSSProperties} from 'react';
import {ArrowUpRight,ChevronLeft,ChevronRight,ShoppingBag,X} from 'lucide-react';
import {luxuryProducts as pieces,lightGroupFor,luxurySections} from '../luxury';
import {money,type Product} from '../shop';
import ProductImage from './product-image';
import ProductGallery from './product-gallery';

type Props={piece?:string;show:(id:string)=>void;close:()=>void;bag:()=>void;count:number;add:(item:Product,size:string)=>void};
// Match the studio edges in the card, preview and zoom. Portrait originals
// exported from 3:4 to 2:3 have a 5.56% matte at each end.
const studios:Record<string,[string,boolean]>={
 'LX-021':['#fff',false],
 'LX-022':['#fff',false],
 'LX-023':['#fff',false],
 'LX-024':['#fff',false],
 'LX-025':['#fff',false],
 'LX-026':['#fff',false],
 'LX-027':['#fff',false],
 'LX-018':['#fff',false],
 'LX-019':['#fff',false],
 'LX-020':['#fff',false],
 'LX-007':['#fef7ec',true],
 'LX-008':['#fdf6eb',true],
 'LX-009':['#fdf6ed',true],
 'LX-010':['#fdf4ec',true],
 'LX-011':['#faf3eb',false],
 'LX-012':['linear-gradient(#fdf3e7,#fdf6eb)',false],
 'LX-013':['#fdf3e8',true],
 'LX-014':['#fbf2ea',true],
 'LX-015':['#fdf7ed',true],
 'LX-016':['#fcf6ef',true],
 'LX-017':['#fef9f4',false]
};
function studioStyle(id:string){
 const studio=studios[id];
 if(!studio)return;
 return {'--studio':studio[0],'--matte':studio[1]?'5.65%':'0%'} as CSSProperties;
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
 return <dialog ref={ref} style={studioStyle(item.id)} className={coat?'lx-dialog lx-light lx-coat':lightGroupFor(item)?'lx-dialog lx-light':'lx-dialog'} data-lenis-prevent="" aria-labelledby="lx-name"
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
    <svg viewBox="0 0 64 20" fill="none" stroke="currentColor" strokeWidth="1.15">
     <path d="M32 2Q39 10 32 18Q25 10 32 2ZM27 10Q22 3 13 6Q19 12 27 10ZM37 10Q42 3 51 6Q45 12 37 10ZM8 10Q17 17 27 12M56 10Q47 17 37 12"/>
     <path fill="currentColor" d="M32 8l1 2-1 2-1-2z"/>
     <circle cx="3" cy="10" r="1"/><circle cx="61" cy="10" r="1"/>
    </svg>
   </div></div>
  </section>
  {luxurySections.map(({groupName,group,light},i)=>{
   return <section key={groupName} className={light||group[0].category==='Coats'?'lx-set lx-light':'lx-set'} id={'lx-'+i}>
   {group.every(p=>p.price===4500) && !luxurySections[i-1]?.group.every(p=>p.price===4500) && <div className="lx-chapter lx-label">The light collection</div>}
   <header><span className="lx-label">0{i+1}</span><h2>{groupName==='Jama shawl with Zari'?'Jama with Zari':groupName==='Kani border shawl'?'Kani Border':light?.title??groupName}</h2><span className="lx-label">{light?(light.detail|| (light.title==='Palledar'?'Sozni embroidery':'')):group[0].detail}</span></header>
   <div className="lx-grid">{group.map(p=><button key={p.id} className={p.id==='LX-017'?'lx-copper':undefined} onClick={()=>show(p.id)} aria-label={'View '+p.name+(p.category==='Coats'?' in '+p.color:'')}>
    <span className="lx-frame" style={studioStyle(p.id)}>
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
