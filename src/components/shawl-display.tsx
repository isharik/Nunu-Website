import {useState,useRef,useId} from 'react';
import {ArrowUpRight,ArrowRight,Check} from 'lucide-react';
import ProductImage from './product-image';
import {products} from '../shop';

const pieces=[
 {image:'/images/regular-shawl-3.webp',name:'Gold Kani reversible shawl',detail:'A warm golden weave with intricate Kani borders.',position:'gold',path:'M0 714 L14 665 Q95 555 128 440 L78 411 L177 89 Q190 39 238 34 Q413 8 465 49 L469 65 L407 70 Q393 199 401 494 Q404 637 381 797 Q110 804 0 732Z'},
 {image:'/images/regular-shawl-2.webp',name:'Wine Kani reversible shawl',detail:'Rich wine tones and a patterned reversible border.',position:'wine',path:'M348 892 C430 795 504 750 535 628 Q560 530 577 433 Q583 405 618 389 Q663 361 787 360 Q990 366 1046 388 Q1080 406 1086 441 Q1107 622 1127 669 C1157 776 1219 814 1270 880 Q1040 939 670 929 Q440 920 348 892Z'},
 {image:'/images/regular-shawl-8.webp',name:'Plain woolen reversible shawl',detail:'Soft wool.\nFive available colours.',position:'brown',path:'M1246 256 Q1237 213 1311 202 Q1416 181 1480 190 Q1500 194 1501 215 Q1567 210 1581 272 L1634 664 L1672 713 L1672 730 Q1546 792 1292 791 Q1275 742 1282 593 Q1292 415 1305 284 Q1306 276 1298 275 C1274 271 1254 273 1246 256Z'}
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
 const marker={left:["14%","52%","85%"][selected],top:"100%"};
 const choose=(index:number)=>{
  setSelected(index);
  const photo=visual.current?.querySelector('img');
  if(photo?.dataset.imageReady==='true' && window.matchMedia('(prefers-reduced-motion:no-preference)').matches){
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
  <header className="garment-heading phone-shawl-stripe">
   <span className="eyebrow">Kashmir &middot; Weaves</span>
   <h2 id="shawl-display-title">Shawls &amp; wraps</h2>
  </header>
  <div className="shawl-stage">
   <div className="shawl-visual" ref={visual} data-piece={current.position}>
   <ProductImage className="shawl-still-life" src="/images/shawl-studio-new.webp" alt="Golden Kani, wine Kani and brown woolen shawls draped across white plinths" sizes="(max-width: 1000px) 100vw, 64vw" width="1672" height="941"/>
   <svg className="shawl-products" viewBox="0 0 1672 941" preserveAspectRatio="xMaxYMid meet" role="group" aria-label="Shop the displayed shawls">
    {/* Reuse the loaded responsive source, isolating just the selected fabric. */}
    {lift && lift.index===selected && <g key={lift.key} aria-hidden="true" pointerEvents="none">
     <defs><clipPath id={clipId}><path d={current.path}/></clipPath></defs>
     <g className="shawl-lift" clipPath={`url(#${clipId})`} onAnimationEnd={()=>setLift(null)}>
      <image href={lift.src} width="1672" height="941" preserveAspectRatio="none"/>
     </g>
    </g>}
    {pieces.map((piece,index)=><g key={piece.image}>
     <path d={piece.path} role="button" tabIndex={0} aria-label={'View '+piece.name} aria-pressed={selected===index} className="shawl-hit" onPointerEnter={event=>{if(event.pointerType==='mouse')choose(index)}} onFocus={()=>setSelected(index)} onClick={()=>open(index)} onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open(index)}}}/>
    </g>)}

   </svg>

   </div>
   <div className="shawl-intro">
    <p>Kani patterns. Soft wool.<br className="shawl-desktop-break"/> Shawls for every day.</p>
   <button type="button" className="shawl-selected" onClick={()=>open(selected)} aria-live="polite">
    <span key={current.name}><span className="shawl-selection-label"><Check size={12}/> Selected shawl</span>{current.name}<small style={{whiteSpace:'pre-line'}}>{current.detail}</small></span><ArrowUpRight size={20}/>
   </button>
    <div className="shawl-choice-guide">Choose your shawl</div>
    <div className="shawl-swatches" role="group" aria-label="Choose a shawl">
     {pieces.map((piece,index)=><button type="button" key={piece.image} onClick={()=>choose(index)} aria-label={'Select '+piece.name} aria-pressed={index===selected}><span className="shawl-sample" style={{backgroundImage:`url("${piece.image}")`}}/>{index===selected&&<Check className="shawl-sample-check" size={12} aria-hidden="true"/>}<small>{["Gold","Wine","Brown"][index]}</small></button>)}
    </div>
    <div className="shawl-actions"><button type="button" className="shawl-explore" onClick={()=>open(selected)}>View shawl <ArrowRight size={20}/></button>
    <button type="button" className="shawl-all" onClick={catalog}>All shawls <ArrowUpRight size={15}/></button></div>
   </div>

   <div className="shawl-selection-tray"><button type="button" className="shawl-near-selection" style={marker} onClick={()=>open(selected)}><span className="shawl-seal" aria-hidden="true"><Check size={12}/></span><span className="shawl-seal-copy"><strong>{["Gold","Wine","Brown"][selected]}</strong></span></button></div>
  </div>
  <WovenDivider/>
 </section>;
}
