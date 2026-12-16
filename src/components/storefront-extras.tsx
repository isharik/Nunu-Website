import BagArrival from "./bag-arrival";
import {useCallback,useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {ArrowRight,ArrowLeft,Pause,Play,ShoppingBag,Heart,Plus,X} from 'lucide-react';
import InkHeadline from './ui/ink-headline';
import BrandMark from './brand-mark';
import {products,type Product} from '../shop';

const warmedSlides=new Map<string,Promise<boolean>>();
function warmSlide(src:string){let ready=warmedSlides.get(src);if(!ready){ready=new Promise<boolean>(resolve=>{const image=new Image();image.fetchPriority='low';image.onload=()=>{if(image.decode)image.decode().catch(()=>{}).then(()=>resolve(true));else resolve(true)};image.onerror=()=>{warmedSlides.delete(src);resolve(false)};image.src=src});warmedSlides.set(src,ready)}return ready}

export function HeroSlideshow({go}:{go:(id:string)=>void}){
 const [slide,setSlide]=useState(0),[paused,setPaused]=useState(false),reduced=useReducedMotion(),ref=useRef<HTMLElement>(null),[visible,setVisible]=useState(true);
 const slides=[{image:'/images/chinar-wide.webp',title:'Kashmir Handicrafts',label:'Pahalgam',action:'Explore the collection',target:'runway',copy:''},{image:'/images/home-traditional-textiles.webp',title:'The art of the hand.',label:'The living craft',action:'Explore craftsmanship',target:'craftsmanship',copy:'Quiet skill, passed from hand to hand.'},{image:'/images/home-pashmina.webp',title:'Woven into Kashmir.',label:'Shawls & wraps',action:'Explore the textile rail',target:'shawls',copy:'Colour, texture, and a closer connection.'}];
 useEffect(()=>{const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});if(ref.current)observer.observe(ref.current);return()=>observer.disconnect()},[]);
 useEffect(()=>{if(paused||reduced||!visible)return;let cancelled=false;const next=(slide+1)%3;const src=next===0?(matchMedia('(max-width:760px)').matches?'/images/chinar-mobile.webp':matchMedia('(max-aspect-ratio:1.7/1)').matches?'/images/chinar-home.webp':slides[0].image):slides[next].image;void warmSlide(src);let timer:ReturnType<typeof setTimeout>;const advance=async()=>{const loaded=await warmSlide(src);if(cancelled)return;if(loaded)setSlide(next);else timer=setTimeout(advance,2000)};timer=setTimeout(advance,slide===0?10000:8000);return()=>{cancelled=true;clearTimeout(timer)}},[paused,reduced,visible,slide]);
 const item=slides[slide];
 return <section ref={ref} id="home" className={'cinema-hero slide-'+slide} aria-label="Kashmir Handicrafts highlights" aria-roledescription="carousel" onFocusCapture={()=>setPaused(true)}>
  <AnimatePresence initial={false}><motion.div className="cinema-slide" key={slide} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.6}}><picture>{slide===0&&<><source media="(max-width:760px)" srcSet="/images/chinar-mobile.webp"/><source media="(max-aspect-ratio: 1.7/1)" srcSet="/images/chinar-home.webp"/></>}<img src={item.image} alt="" loading="eager" decoding="async" fetchPriority={slide===0?'high':undefined}/></picture><div className="cinema-shade"/></motion.div></AnimatePresence>
  <AnimatePresence initial={false} mode="wait"><motion.div key={slide} className="cinema-copy" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.25}}>{slide!==0&&<span className="eyebrow">{item.label}</span>}{slide===0?<InkHeadline as="h1" by="word" trigger="inView" duration={3200} stagger={500} ease="linear" className="cinema-title">Kashmir Handicrafts</InkHeadline>:<h2 className="cinema-title">{slide===1?<><span>The art of</span><span>the hand.</span></>:item.title}</h2>}{item.copy&&<p>{item.copy}</p>}{slide!==0&&<button onClick={()=>go(item.target)}>{item.action}<ArrowRight size={17}/></button>}</motion.div></AnimatePresence>
  <AnimatePresence initial={false}>
    {slide===0 && <motion.button className="cinema-explore" onClick={()=>go(item.target)}
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.25}}>
      {item.action}<ArrowRight size={17} aria-hidden="true"/>
    </motion.button>}
  </AnimatePresence>
  <div className="cinema-foot"><span>Pahalgam · Kashmir</span><div className="cinema-progress" aria-hidden="true"><span key={slide} style={{animationDuration:(slide===0?10:8)+'s',animationPlayState:paused||!visible?'paused':'running'}}/></div></div>
 </section>;
}



export function QuickAdd({article,add}:{article:Product;add:(size:string)=>void}){const [open,setOpen]=useState(false),[size,setSize]=useState(['Shawls','Bags'].includes(article.category)?'One size':''),[error,setError]=useState(false);return <div className={'quick-add '+(open?'expanded':'')}><button className="quick-add-trigger" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-label={'Quick add '+article.name}>{open?<X size={14}/>:<Plus size={14}/>}Quick add</button>{open&&<div className="quick-add-options"><span>{article.category==='Bags'?'One size · Ready to add':'Select your size'}</span><div>{(['Shawls','Bags'].includes(article.category)?['One size']:['XS','S','M','L','XL']).map(value=><button key={value} aria-pressed={value===size} onClick={()=>{setSize(value);setError(false)}}>{value}</button>)}</div>{error&&<small role="alert">Choose a size first.</small>}<button className="quick-add-confirm" onClick={()=>{if(!size){setError(true);return}add(size);setOpen(false)}}><ShoppingBag size={14}/>Add to bag</button></div>}</div>}

export function commerceFeedback(kind:'bag'|'wish',article:Product){const origin=document.activeElement?.getBoundingClientRect();window.dispatchEvent(new CustomEvent('kh-commerce',{detail:{kind,article,x:origin?origin.left+origin.width/2:innerWidth/2,y:origin?origin.top+origin.height/2:innerHeight/2}}))}
export function CommerceFeedback(){
 const [event,setEvent]=useState<{kind:'bag'|'wish';article:Product;x:number;y:number;tx:number;ty:number;id:number}|null>(null),ref=useRef<HTMLDivElement>(null),reduced=useReducedMotion();
 useEffect(()=>{const listen=(e:Event)=>{const detail=(e as CustomEvent).detail;const target=document.querySelector(detail.kind==='bag'?'.heritage-bag':'.heritage-save')?.getBoundingClientRect();if(reduced&&detail.kind==='bag')return;setEvent({...detail,tx:target?target.left+target.width/2:innerWidth-30,ty:target?target.top+target.height/2:30,id:Date.now()})};window.addEventListener('kh-commerce',listen);return()=>window.removeEventListener('kh-commerce',listen)},[reduced]);
 const dismiss=useCallback(()=>setEvent(null),[]);
 useEffect(()=>{if(!event||event.kind==="bag")return;ref.current?.showPopover?.();const timer=setTimeout(()=>{ref.current?.hidePopover?.();setEvent(null)},reduced?500:1350);return()=>clearTimeout(timer)},[event,reduced]);
 if(event?.kind==='bag')return reduced?null:<BagArrival key={event.id} article={event.article} dismiss={dismiss}/>;
 return <div ref={ref} popover="manual" className="commerce-feedback" aria-hidden="true">{event&&<motion.div key={event.id} className={'commerce-flight '+event.kind} initial={{x:event.x-35,y:event.y-45,opacity:0,scale:.8}} animate={{x:reduced?event.tx-35:[event.x-35,event.x-35,event.x-35,event.tx-35],y:reduced?event.ty-45:[event.y-90,event.y-110,event.y-110,event.ty-45],opacity:reduced?[1,0]:[0,1,1,0],scale:reduced ? .5 : [.8,1,.95,.2]}} transition={{duration:reduced?.4:1.25,times:reduced?undefined:[0,.25,.55,1],ease:[.2,.8,.2,1]}}><Heart size={48} strokeWidth={1.2} fill="#b38b65"/></motion.div>}</div>;
}
