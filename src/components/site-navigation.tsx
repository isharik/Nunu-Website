import {useEffect,useEffectEvent,useRef,useState} from 'react';
import {Search,ShoppingBag,Heart,Menu,X,ChevronRight,ChevronDown,ArrowRight,ArrowUpRight,Ruler} from 'lucide-react';
import BrandMark from './brand-mark';
import NavigationCraft from './navigation-craft';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {products,bagCategories} from '../shop';
type Props={luxury:boolean;bagCount:number;savedCount:number;catalog:(category?:string)=>void;select:(index:number)=>void;go:(id:string)=>void;search:(query:string)=>void;open:(view:'bag'|'wishlist'|'contact')=>void;onMobileChange:(open:boolean)=>void;};
const categories=['Collection','Suits','Shawls','Jackets'];
export default function SiteNavigation(p:Props){
 const [hidden,setHidden]=useState(false),reduced=useReducedMotion();
 useEffect(()=>{let last=window.scrollY;const scroll=()=>{const y=window.scrollY;if(Math.abs(y-last)<8)return;setHidden(y>180&&y>last);last=y};window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll)},[]);
 const [panel,setPanel]=useState<string|null>(null),[query,setQuery]=useState(''),[mobile,setMobile]=useState(false),[section,setSection]=useState('home');
 const root=useRef<HTMLElement>(null),drawer=useRef<HTMLDialogElement>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null),trigger=useRef<HTMLButtonElement|null>(null),input=useRef<HTMLInputElement>(null);
 const close=()=>{setPanel(null);setMobile(false)};
 const act=(fn:()=>void)=>{close();fn()};
 const cancelHover=()=>{if(timer.current)clearTimeout(timer.current)};
 const browse=(name:string)=>act(()=>name==='Shawls'?p.go('shawls'):p.catalog(name==='Collection'?'All pieces':name));
 useEffect(()=>{const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setPanel(null)};const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setPanel(null);trigger.current?.focus()}};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key);cancelHover()}},[]);
 useEffect(()=>{if(panel==='Search')input.current?.focus()},[panel]);
 useEffect(()=>{p.onMobileChange(mobile);if(mobile){drawer.current?.showModal()}else drawer.current?.close();return()=>p.onMobileChange(false)},[mobile,p.onMobileChange]);
 useEffect(()=>{const ids=['home','runway','shawls','kashmir','craftsmanship'];const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(visible[0])setSection(visible[0].target.id)},{rootMargin:'-15% 0px -45% 0px',threshold:[0,.2,.5]});ids.forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el)});return()=>observer.disconnect()},[]);
 const returnFromEdit=useEffectEvent(()=>{if(p.luxury)p.go('home')});
 // Observe gestures without taking over vertical scrolling or image swipes.
 useEffect(()=>{
   let start:Touch|null=null;
   const reset=()=>{start=null};
   const begin=(e:TouchEvent)=>{
     reset();
     if(e.touches.length!==1 || !matchMedia('(max-width: 760px)').matches ||
       window.visualViewport && window.visualViewport.scale>1 ||
       (e.target as Element).closest('input,textarea,select,video,.shawl-rail,.rwl-hit,[role="slider"]'))return;
     if(!mobile && (document.querySelector('dialog[open],[role="dialog"][aria-modal="true"]') ||
       (e.target as Element).closest('[data-lenis-prevent]')))return;
     start=e.touches[0];
   };
   const finish=(e:TouchEvent)=>{
     const first=start;
     reset();
     const last=e.changedTouches[0];
     if(!first || !last || first.identifier!==last.identifier)return;
     const dx=first.clientX-last.clientX;
     if(Math.abs(dx)<=Math.max(64,innerWidth*.18) || Math.abs(dx)<=Math.abs(first.clientY-last.clientY)*2.5)return;
     if(dx<0){
       if(mobile)setMobile(false);
       else returnFromEdit();
     }else if(!mobile){
       setPanel(null);
       setMobile(true);
     }
   };
   document.addEventListener('touchstart',begin,{passive:true});
   document.addEventListener('touchend',finish,{passive:true});
   document.addEventListener('touchcancel',reset);
   return ()=>{
     document.removeEventListener('touchstart',begin);
     document.removeEventListener('touchend',finish);
     document.removeEventListener('touchcancel',reset);
   };
 },[mobile]);
 const matches=products.filter(item=>`${item.name} ${item.color} ${item.id}`.toLowerCase().includes(query.trim().toLowerCase()));
 const searchForm=<form className="heritage-nav-search" onSubmit={e=>{e.preventDefault();act(()=>p.search(query.trim()))}}><Search size={18}/><input ref={mobile?undefined:input} value={query} onChange={e=>setQuery(e.target.value)} aria-label="Search products" placeholder={mobile?'Search by name or colour':'Try ivory, floral, or an article number'}/><button type="submit" aria-label="Show search results"><ArrowRight size={18}/></button></form>;
 const card=(index:number)=>{const item=products[index];return <button className="nav-product" key={item.id} onClick={()=>act(()=>p.select(index))}><span className="nav-product-photo"><img src={item.image} alt={item.name} width="180" height="220"/></span><span>{item.name}<ArrowUpRight size={13}/></span><small>{item.color} · View piece</small></button>};
 return <><header ref={root} className={'heritage-nav '+(panel?'has-panel':'')+(hidden&&!panel&&!mobile?' nav-hidden':'')} onPointerLeave={()=>{cancelHover();timer.current=setTimeout(()=>setPanel(null),280)}} onPointerEnter={cancelHover} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setPanel(null)}}>
  <div className="heritage-nav-bar"><button className="heritage-mobile-trigger" onClick={()=>setMobile(true)} aria-label="Open navigation" aria-expanded={mobile}><Menu size={21}/><span>Menu</span></button><a className="heritage-nav-brand" href="#home" aria-label="Kashmir Handicrafts home" onClick={event=>{event.preventDefault();act(()=>p.go('home'))}}><BrandMark/></a><nav className="heritage-nav-links" aria-label="Main navigation">{categories.map(name=><button key={name} aria-expanded={panel===name} aria-controls="heritage-navigation-panel" className={panel===name?'is-open':''} onPointerEnter={e=>{if(e.pointerType!=='mouse')return;cancelHover();timer.current=setTimeout(()=>setPanel(name),150)}} onClick={e=>{cancelHover();trigger.current=e.currentTarget;setPanel(panel===name?null:name)}} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();trigger.current=e.currentTarget;setPanel(name);requestAnimationFrame(()=>root.current?.querySelector<HTMLButtonElement>('.heritage-nav-panel button')?.focus())}}}>{name}<ChevronDown size={12}/></button>)}<button onPointerEnter={()=>{cancelHover();setPanel(null)}} onClick={()=>act(()=>p.go('bags'))}>Bags</button><button className="nav-luxury-link" onPointerEnter={()=>{cancelHover();setPanel(null)}} onClick={()=>act(()=>p.go('luxury'))}>Luxury <span>✧</span></button><span className="nav-link-rule"/>{[['Our Kashmir','kashmir'],['Craftsmanship','craftsmanship']].map(([label,id])=><button key={id} aria-current={section===id?'location':undefined} onPointerEnter={()=>{cancelHover();setPanel(null)}} onClick={()=>act(()=>p.go(id))}>{label}</button>)}</nav><div className="heritage-nav-utilities"><button className={panel==='Search'?'is-open':''} aria-label="Search products" aria-expanded={panel==='Search'} onClick={e=>{trigger.current=e.currentTarget;cancelHover();setPanel(panel==='Search'?null:'Search')}}><Search size={19}/><span className="nav-search-word">Find a piece</span></button><button className="heritage-save" aria-label={`Saved pieces, ${p.savedCount}`} onClick={()=>act(()=>p.open('wishlist'))}><Heart size={19}/>{p.savedCount>0&&<i/>}</button><button className="heritage-bag" aria-label={`Shopping bag, ${p.bagCount} pieces`} onClick={()=>act(()=>p.open('bag'))}><ShoppingBag size={18}/><span className="bag-word">Bag</span><b>{p.bagCount}</b></button></div></div>
  <AnimatePresence initial={false} mode="wait">{panel&&<motion.div key={panel} initial={{opacity:0,y:-5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-3}} transition={{duration:reduced?0:.18}} className="heritage-nav-panel" id="heritage-navigation-panel">{panel!=='Search'&&<NavigationCraft section={panel}/>}<button className="nav-panel-close" onClick={()=>{setPanel(null);trigger.current?.focus()}} aria-label="Close navigation panel"><X size={18}/></button>{panel==='Search'?<div className="nav-search-content"><span className="nav-small-label">Find something to make your own</span>{searchForm}<div className="nav-search-suggestions">{(query?matches:products.slice(0,3)).slice(0,3).map(item=><button key={item.id} onClick={()=>act(()=>p.select(products.indexOf(item)))}><img src={item.image} alt=""/><span>{item.name}<small>{item.id} · {item.color}</small></span><ArrowUpRight size={15}/></button>)}{query&&!matches.length&&<p>No pieces match “{query}”. Try a colour or browse the collection.</p>}</div></div>:<><div className="nav-panel-intro"><span className="nav-small-label">Kashmir Handicrafts · Pahalgam</span><div className="nav-title-row"><h2>{panel==='Collection'?'Find your piece.':panel==='Shawls'?'A study in texture.':panel==='Jackets'?'The embroidered layer.':'Florals, beautifully worn.'}</h2></div><button className="nav-primary-action" onClick={()=>browse(panel)}>Explore {panel.toLowerCase()}<ArrowRight size={15}/></button></div><div className="nav-browse-links"><span className="nav-small-label">Browse the collection</span>{(panel==='Collection'?['All pieces','Suits & co-ords','Shawls & wraps','Embroidered jackets']:panel==='Shawls'?['Explore the shawl rail','Ivory botanical wrap','Midnight floral wrap','Crimson botanical wrap']:panel==='Jackets'?['All embroidered jackets','Saffron vine jacket']:['All suits & co-ords','Ivory & crimson suit','Rose garden suit','Midnight floral suit']).map((label,i)=><button key={label} onClick={()=>{if(panel==='Collection')act(()=>i===2?p.go('shawls'):p.catalog(i===1?'Suits':i===3?'Jackets':'All pieces'));else if(panel==='Shawls')act(()=>p.go('shawls'));else if(i===0)browse(panel);else act(()=>p.select(panel==='Jackets'?5:i===1?0:i===2?1:4))}}>{label}<ArrowUpRight size={14}/></button>)}<div className="nav-colour-links"><span>Find a colour</span>{['Ivory','Rose','Navy'].map(colour=><button key={colour} onClick={()=>act(()=>p.search(colour))}><i style={{background:colour==='Ivory'?'#dfd5ba':colour==='Rose'?'#bc7c88':'#26394b'}}/>{colour}</button>)}</div></div><div className="nav-featured-pieces">{panel==='Shawls'?<button className="nav-rail-feature" onClick={()=>act(()=>p.go('shawls'))}><img src="/images/shawl-ivory.webp" alt="Ivory botanical wrap on the interactive textile rail"/><span>Explore the textile rail <ArrowRight size={15}/></span></button>: (panel==='Jackets'?[5]:panel==='Suits'?[0,1]:[4,5]).map(card)}</div><div className="nav-panel-foot"><span>Details worth a closer look.</span><button onClick={()=>act(()=>p.open('contact'))}>Need a hand choosing?<ArrowUpRight size={13}/></button></div></>}</motion.div>}</AnimatePresence>
 </header>{panel&&<button className="heritage-nav-scrim" tabIndex={-1} aria-label="Close navigation" onClick={()=>setPanel(null)}/>}
 <dialog ref={drawer} className="heritage-mobile-dialog shop-menu" data-lenis-prevent aria-labelledby="mobile-nav-title"
   onClick={e=>{if(e.target===drawer.current && e.clientX<e.currentTarget.getBoundingClientRect().left)close()}}
   onCancel={e=>{e.preventDefault();close()}} onClose={()=>setMobile(false)}>
   <div className="menu-heading">
     <span id="mobile-nav-title">Kashmir Handicrafts</span>
     <button autoFocus onClick={close} aria-label="Close navigation"><X size={21}/></button>
   </div>
   {searchForm}
   <div className="menu-shortcuts">
     <button onClick={()=>act(()=>p.open('wishlist'))}><Heart size={18}/>Saved <span>{p.savedCount}</span></button>
     <button onClick={()=>act(()=>p.open('bag'))}><ShoppingBag size={18}/>Bag <span>{p.bagCount}</span></button>
   </div>
   <nav className="menu-shop" aria-label="Shop by category">
     {categories.map(name=><button key={name} onClick={()=>act(()=>p.catalog(name==='Collection'?'All pieces':name))}>
       <img src={'/images/nav-craft-'+name.toLowerCase()+'.webp'} width="46" height="46" alt=""/>
       {name==='Collection'?'Shop all pieces':name}<ChevronRight size={17}/>
     </button>)}
     <button onClick={()=>act(()=>p.go('bags'))}><img src="/images/bags/bag-001.webp" width="46" height="46" alt=""/>Bags<ChevronRight size={17}/></button>
     <div className="mobile-bag-subcategories">{bagCategories.map(c=><button key={c} onClick={()=>act(()=>p.catalog(c))}>{c}</button>)}</div>
     <button className="menu-edit" onClick={()=>act(()=>p.go('luxury'))}>The Luxury Edit<ArrowUpRight size={18}/></button>
   </nav>
   <nav className="menu-links" aria-label="Explore Kashmir">
     <button onClick={()=>act(()=>p.go('home'))}>Home</button>
     <button onClick={()=>act(()=>p.go('runway'))}>Florals in motion</button>
     <button onClick={()=>act(()=>p.go('shawls'))}>Shawl rail</button>
     <button onClick={()=>act(()=>p.go('kashmir'))}>Our Kashmir</button>
     <button onClick={()=>act(()=>p.go('craftsmanship'))}>Craftsmanship</button>
     <button onClick={()=>act(()=>p.open('contact'))}>Contact & help</button>
   </nav>
 </dialog></>;
}
