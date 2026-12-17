import {useState,useRef,useId} from 'react';
import {ArrowUpRight,ArrowRight,Check} from 'lucide-react';
import ProductImage from './product-image';
import {products} from '../shop';

const pieces=[
 {image:'/images/shawl-ivory.webp',name:'Ivory botanical wrap',detail:'Winding stems and bright blooms on ivory cloth.',position:'ivory',path:'M30 542 Q128 352 230 330 Q392 288 430 191 Q495 -23 724 52 L663 74 Q656 433 504 508 Q343 511 323 630 L274 664 Z'},
 {image:'/images/shawl-navy.webp',name:'Midnight floral wrap',detail:'Rust and gold flowers frame the deep navy cloth.',position:'midnight',path:'M303 697 Q341 493 500 510 Q575 482 659 397 Q741 364 810 470 Q861 558 1055 548 Q1244 563 1292 754 Q1304 818 1410 878 Q1147 955 964 904 Q376 770 303 697 Z'},
 {image:'/images/shawl-red.webp',name:'Crimson botanical wrap',detail:'Fine crimson flowers and flowing vines on ivory.',position:'crimson',path:'M872 217 Q943 151 1065 164 Q1111 170 1173 338 L1274 385 Q1420 431 1496 550 L1655 680 Q1414 746 1217 619 Q1158 538 960 544 L941 237 Z'}
];
function WovenDivider(){
 const id=useId();
 return <div className="shawl-transition" aria-hidden="true">
  <svg width="100%" height="100%">
   <defs>
    <pattern id={id} width="96" height="18" patternUnits="userSpaceOnUse">
     <g fill="none" strokeLinecap="round">
      <path d="M0 2H96M0 16H96" stroke="#aa9063" strokeWidth=".7" strokeDasharray="2 3"/>
      {[0,48].map(x=><g key={x} transform={`translate(${x} 0)`}>
       <path d="M0 9Q12 1 24 9T48 9" stroke="#ac8b4b" strokeWidth="1.2"/>
       <path d="M0 9Q12 17 24 9T48 9" stroke="#a7ae91" strokeWidth=".9"/>
       <path d="M0 8.5Q12 .5 24 8.5T48 8.5" stroke="#e4d2a8" strokeWidth=".55" strokeDasharray="1 1.4"/>
       <path d="M8 9l4-2 4 2-4 2zM32 9l4-2 4 2-4 2z" fill="#b5a072"/>
      </g>)}
     </g>
    </pattern>
   </defs>
   <rect width="100%" height="100%" fill={`url(#${id})`}/>
  </svg>
 </div>
}

export default function ShawlDisplay({select,catalog}:{select:(index:number)=>void;catalog:()=>void}){
 const [selected,setSelected]=useState(1);
 const current=pieces[selected];
 const visual=useRef<HTMLDivElement>(null);
 const clipId=useId();
 const [lift,setLift]=useState<{src:string;index:number;key:number}|null>(null);
 const marker={left:["12%","51%","85%"][selected],top:["13%","100%","24%"][selected]};
 const choose=(index:number)=>{
  setSelected(index);
  const photo=visual.current?.querySelector('img');
  if(photo?.dataset.imageReady==='true' && window.matchMedia('(max-width:1000px) and (prefers-reduced-motion:no-preference)').matches){
   const src=photo.currentSrc;
   setLift(previous=>({src,index,key:(previous?.key??0)+1}));
  }
 };
 const open=(index:number)=>{
  setSelected(index);
  const item=products.findIndex(product=>product.image===pieces[index].image);
  if(item>=0)select(item);
 };
 return <section id="shawls" className="shawl-display" aria-labelledby="shawl-display-title">
  <WovenDivider/>
  <div className="shawl-stage">
   <div className="shawl-visual" ref={visual} data-piece={current.position}>
   <ProductImage className="shawl-still-life" src="/images/shawl-studio.avif" alt="Ivory botanical, midnight floral and crimson shawls draped across round white plinths" sizes="(max-width: 1000px) 100vw, 64vw" width="1672" height="941"/>
   <svg className="shawl-products" viewBox="0 0 1672 941" preserveAspectRatio="xMaxYMid meet" role="group" aria-label="Shop the displayed shawls">
    {/* Reuse the loaded responsive source, isolating just the tapped fabric. */}
    {lift && lift.index===selected && <g key={lift.key} aria-hidden="true" pointerEvents="none">
     <defs><clipPath id={clipId}><path d={current.path}/></clipPath></defs>
     <g className="shawl-lift" clipPath={`url(#${clipId})`} onAnimationEnd={()=>setLift(null)}>
      <image href={lift.src} width="1672" height="941" preserveAspectRatio="none"/>
     </g>
    </g>}
    {pieces.map((piece,index)=><g key={piece.image}>
     <path d={piece.path} role="button" tabIndex={0} aria-label={'View '+piece.name} aria-pressed={selected===index} className="shawl-hit" onPointerEnter={event=>{if(event.pointerType==='mouse')setSelected(index)}} onFocus={()=>setSelected(index)} onClick={()=>open(index)} onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open(index)}}}/>
    </g>)}

   </svg>

   </div>
   <div className="shawl-intro">
    <span className="eyebrow">Shawls &amp; wraps</span>
    <h2 id="shawl-display-title">The shawl<br/> collection.</h2>
    <p>Botanical embroidery. Framed borders.<br className="shawl-desktop-break"/> Colour, considered in every detail.</p>
   <button type="button" className="shawl-selected" onClick={()=>open(selected)} aria-live="polite">
    <span key={current.name}><span className="shawl-selection-label"><Check size={12}/> Selected shawl</span>{current.name}<small>{current.detail}</small></span><ArrowUpRight size={20}/>
   </button>
    <div className="shawl-choice-guide">Choose your shawl</div>
    <div className="shawl-swatches" role="group" aria-label="Choose a shawl">
     {pieces.map((piece,index)=><button type="button" key={piece.image} onClick={()=>choose(index)} aria-label={'Select '+piece.name} aria-pressed={index===selected}><span className="shawl-sample" style={{backgroundImage:`url("${piece.image}")`}}/>{index===selected&&<Check className="shawl-sample-check" size={12} aria-hidden="true"/>}<small>{["Ivory","Midnight","Crimson"][index]}</small></button>)}
    </div>
    <div className="shawl-actions"><button type="button" className="shawl-explore" onClick={()=>open(selected)}>View shawl <ArrowRight size={20}/></button>
    <button type="button" className="shawl-all" onClick={catalog}>All shawls <ArrowUpRight size={15}/></button></div>
   </div>

   <div className="shawl-selection-tray"><button type="button" className="shawl-near-selection" style={marker} onClick={()=>open(selected)}><span className="shawl-seal" aria-hidden="true"><Check size={12}/></span><span className="shawl-seal-copy"><strong>{["Ivory","Midnight","Crimson"][selected]}</strong></span></button></div>
  </div>
  <WovenDivider/>
 </section>;
}
