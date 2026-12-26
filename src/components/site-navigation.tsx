import ProductImage from './product-image';
import {useEffect,useEffectEvent,useRef,useState} from 'react';
import {Search,ShoppingBag,Heart,Menu,X,ChevronRight,ChevronDown,ArrowRight,ArrowUpRight,Ruler} from 'lucide-react';
import RefreshMark from './refresh-mark';
import NavigationCraft from './navigation-craft';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {products,matchesSearch,colourValue,bagCategories} from '../shop';
type Props={luxury:boolean;bagCount:number;savedCount:number;catalog:(category?:string)=>void;select:(index:number)=>void;go:(id:string)=>void;search:(query:string)=>void;open:(view:'bag'|'wishlist'|'contact')=>void;mobile:boolean;onMobileChange:(open:boolean)=>void;};
const categories=['Collection','Suits','Shawls','Jackets'];
const desktopCategories=[...categories,'Bags'];
const bagLinks=[['All bags','Bags'],...bagCategories.map(category=>[category,category])];
const featuredBags=bagCategories.flatMap(category=>products.filter(item=>item.subcategory===category).slice(0,1)).slice(0,2);
export default function SiteNavigation(p:Props){
 const {mobile,onMobileChange:setMobile}=p;
 const [hidden,setHidden]=useState(false),reduced=useReducedMotion();
 useEffect(()=>{
   let last=window.scrollY;
   setHidden(false);
   const scroll=()=>{
     const y=p.luxury?Math.max(0,Math.min(window.scrollY,document.documentElement.scrollHeight-window.innerHeight)):window.scrollY;
     if(Math.abs(y-last)<8&&y>0)return;
     setHidden(y>(p.luxury?12:180)&&y>last);
     last=y;
   };
   window.addEventListener('scroll',scroll,{passive:true});
   return()=>window.removeEventListener('scroll',scroll);
 },[p.luxury]);
 const [panel,setPanel]=useState<string|null>(null),[query,setQuery]=useState(''),[section,setSection]=useState('home');
 const root=useRef<HTMLElement>(null),drawer=useRef<HTMLDialogElement>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null),trigger=useRef<HTMLButtonElement|null>(null),input=useRef<HTMLInputElement>(null);
 const close=()=>{setPanel(null);setMobile(false)};
 const act=(fn:()=>void)=>{close();fn()};
 // Keep the phone menu in the modal stack so closing shopping returns here.
 const shopAct=(fn:()=>void)=>{
   if(mobile&&window.matchMedia('(max-width: 760px)').matches){setPanel(null);fn()}
   else act(fn);
 };
 useEffect(()=>{if(p.luxury)setMobile(false)},[p.luxury]);
 const cancelHover=()=>{if(timer.current)clearTimeout(timer.current)};
 const browse=(name:string)=>act(()=>name==='Bags'?p.go('bags'):p.catalog(name==='Collection'?'All pieces':name));
 useEffect(()=>{const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setPanel(null)};const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setPanel(null);trigger.current?.focus()}};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key);cancelHover()}},[]);
 useEffect(()=>{if(panel==='Search')input.current?.focus()},[panel]);
 useEffect(()=>{
   if(mobile)drawer.current?.showModal();
   else {drawer.current?.close();setQuery('')}
 },[mobile]);
 useEffect(()=>{const ids=['home','runway','shawls','kashmir','craftsmanship'];const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(visible[0])setSection(visible[0].target.id)},{rootMargin:'-15% 0px -45% 0px',threshold:[0,.2,.5]});ids.forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el)});return()=>observer.disconnect()},[]);
 const returnFromEdit=useEffectEvent(()=>{if(p.luxury)p.go('home')});
 // Observe gestures without taking over vertical scrolling or image swipes.
 useEffect(()=>{
   let start:Touch|null=null;
   let layer:Element|null=null;
   const reset=()=>{layer=null;start=null;document.removeEventListener('touchmove',move)};
   const begin=(e:TouchEvent)=>{
     reset();
     if(e.touches.length!==1 || !matchMedia('(max-width: 760px)').matches ||
       window.visualViewport && window.visualViewport.scale>1 ||
       (e.target as Element).closest('input,textarea,select,video,.pheran-window,.bag-collection-grid,.shawl-rail,.rwl-hit,[role="slider"]'))return;
     const target=e.target as Element;
     layer=target.closest('dialog[open],[role="dialog"][aria-modal="true"]');
     if(!layer && (document.querySelector('dialog[open],[role="dialog"][aria-modal="true"]') || target.closest('[data-lenis-prevent]')))return;
     // The photo owns angle swipes and pinch zoom. Reserve its left edge for Back.
     const edge=e.touches[0].clientX<=28;
     if(target.closest('.gallery-main') && ((!edge && !target.closest('.single-view')) || target.closest('.zoomed')))return;
     start=e.touches[0];
     document.addEventListener('touchmove',move,{passive:false});
     // Block Safari's history preview at the very edge, leaving vertical scroll elsewhere.
     if((start.clientX<=12 || start.clientX>=innerWidth-12) && e.cancelable && !target.closest('button,a'))e.preventDefault();
   };
   // Keep horizontal menu swipes out of the browser's history preview.
   const move=(e:TouchEvent)=>{
     if(!start || e.touches.length!==1 || !e.cancelable)return;
     const touch=e.touches[0];
     const dx=Math.abs(start.clientX-touch.clientX);
     if(dx>6 && dx>Math.abs(start.clientY-touch.clientY)*2.5)e.preventDefault();
   };
   const finish=(e:TouchEvent)=>{
     const first=start,active=layer;
     reset();
     const last=e.changedTouches[0];
     if(!first || !last || first.identifier!==last.identifier)return;
     const dx=first.clientX-last.clientX;
     if(Math.abs(dx)<=Math.max(64,innerWidth*.18) || Math.abs(dx)<=Math.abs(first.clientY-last.clientY)*2.5)return;
     if(active){
       if(dx>0 || !active.isConnected)return;
       if(active===drawer.current)close();
       else if(active instanceof HTMLDialogElement){
         const back=active.querySelector<HTMLButtonElement>('.checkout-back');
         if(back){back.click();return}
         if(active.open && active.dispatchEvent(new Event('cancel',{cancelable:true})))active.close();
       }else active.querySelector<HTMLButtonElement>('.journal-close,.rail-detail-close')?.click();
       return;
     }
     if(dx<0){
       if(mobile)setMobile(false);
       else if(p.luxury)returnFromEdit();
       else setMobile(true);
     }else if(!mobile&&!p.luxury){
       setPanel(null);
       setMobile(true);
     }
   };
   document.addEventListener('touchstart',begin,{passive:false});
   document.addEventListener('touchend',finish,{passive:true});
   document.addEventListener('touchcancel',reset);
   return ()=>{
     document.removeEventListener('touchstart',begin);
     document.removeEventListener('touchmove',move);
     document.removeEventListener('touchend',finish);
     document.removeEventListener('touchcancel',reset);
   };
 },[mobile,p.luxury,setMobile]);
 if(p.luxury)return <header className="lx-header" data-compact={hidden}>
   <RefreshMark luxury onStart={close}/><span>The Luxury Edit</span>
   <button onClick={()=>p.go('home')}><ArrowRight size={16}/>Main collection</button>
 </header>;
 const matches=products.filter(item=>matchesSearch(item,query));
 const searchForm=<form className="heritage-nav-search" onSubmit={e=>{e.preventDefault();e.currentTarget.querySelector('input')?.blur();shopAct(()=>p.search(query.trim()))}}><Search size={18}/><input ref={mobile?undefined:input} value={query} onChange={e=>setQuery(e.target.value)} type="search" enterKeyHint="search" aria-label="Search products" placeholder={mobile?'Search':'Try ivory, floral, or an article number'}/><button type="submit" aria-label="Show search results"><ArrowRight size={18}/></button></form>;
 const card=(index:number)=>{const item=products[index];return <button className="nav-product" key={item.id} onClick={()=>act(()=>p.select(index))}><span className="nav-product-photo" data-studio={item.garmentImage?"white":undefined}><ProductImage src={item.image} alt={item.name} width="180" height="220"/></span><span>{item.name}<ArrowUpRight size={13}/></span><small>{item.color} · View piece</small></button>};
 return <><header ref={root} className={'heritage-nav '+(panel?'has-panel':'')+(hidden&&!panel&&!mobile?' nav-hidden':'')} onPointerLeave={()=>{cancelHover();timer.current=setTimeout(()=>setPanel(null),280)}} onPointerEnter={cancelHover} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setPanel(null)}}>
  <div className="heritage-nav-bar"><button className="heritage-mobile-trigger" onClick={()=>setMobile(true)} aria-label="Open navigation" aria-expanded={mobile}><Menu size={21}/><span>Menu</span></button><RefreshMark onStart={()=>{cancelHover();close()}}/><nav className="heritage-nav-links" aria-label="Main navigation">{desktopCategories.map(name=><button key={name} aria-expanded={panel===name} aria-controls="heritage-navigation-panel" className={panel===name?'is-open':''} onPointerEnter={e=>{if(e.pointerType!=='mouse')return;cancelHover();timer.current=setTimeout(()=>setPanel(name),150)}} onClick={e=>{cancelHover();trigger.current=e.currentTarget;setPanel(panel===name?null:name)}} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();trigger.current=e.currentTarget;setPanel(name);requestAnimationFrame(()=>root.current?.querySelector<HTMLButtonElement>('.heritage-nav-panel button')?.focus())}}}>{name}<ChevronDown size={12}/></button>)}<button className="nav-luxury-link" onPointerEnter={()=>{cancelHover();setPanel(null)}} onClick={()=>act(()=>p.go('luxury'))}>Luxury <span>✧</span></button><span className="nav-link-rule"/>{[['Our Kashmir','kashmir'],['Craftsmanship','craftsmanship']].map(([label,id])=><button key={id} aria-current={section===id?'location':undefined} onPointerEnter={()=>{cancelHover();setPanel(null)}} onClick={()=>act(()=>p.go(id))}>{label}</button>)}</nav><div className="heritage-nav-utilities"><button className={panel==='Search'?'is-open':''} aria-label="Search products" aria-expanded={panel==='Search'} onClick={e=>{trigger.current=e.currentTarget;cancelHover();if(window.matchMedia('(max-width: 760px)').matches){setPanel(null);p.search('');return}setPanel(panel==='Search'?null:'Search')}}><Search size={19}/><span className="nav-search-word">Find a piece</span></button><button className="heritage-save" aria-label={`Saved pieces, ${p.savedCount}`} onClick={()=>act(()=>p.open('wishlist'))}><Heart size={19}/>{p.savedCount>0&&<i/>}</button><button className="heritage-bag" aria-label={`Shopping bag, ${p.bagCount} pieces`} onClick={()=>act(()=>p.open('bag'))}><ShoppingBag size={18}/><span className="bag-word">Bag</span><b>{p.bagCount}</b></button></div></div>
  <AnimatePresence initial={false} mode="wait">{panel&&<motion.div key={panel} initial={{opacity:0,y:-5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-3}} transition={{duration:reduced?0:.18}} className="heritage-nav-panel" id="heritage-navigation-panel">{panel!=='Search'&&<NavigationCraft section={panel==='Bags'?'Collection':panel}/>}<button className="nav-panel-close" onClick={()=>{setPanel(null);trigger.current?.focus()}} aria-label="Close navigation panel"><X size={18}/></button>{panel==='Search'?<div className="nav-search-content"><span className="nav-small-label">Find something to make your own</span>{searchForm}<div className="nav-search-suggestions">{(query?matches:products.slice(0,3)).slice(0,3).map(item=><button key={item.id} onClick={()=>act(()=>p.select(products.indexOf(item)))}><ProductImage src={item.image} alt=""/><span>{item.name}<small>{item.id} · {item.color}</small></span><ArrowUpRight size={15}/></button>)}{query&&!matches.length&&<p>No pieces match “{query}”. Try a colour or browse the collection.</p>}</div></div>:<><div className="nav-panel-intro"><span className="nav-small-label">Kashmir Handicrafts · Pahalgam</span><div className="nav-title-row"><h2>{panel==='Bags'?'Kashmir, carried with you.':panel==='Collection'?'Find your piece.':panel==='Shawls'?'A study in texture.':panel==='Jackets'?'The embroidered layer.':'Florals, beautifully worn.'}</h2></div><button className="nav-primary-action" onClick={()=>browse(panel)}>Explore {panel.toLowerCase()}<ArrowRight size={15}/></button></div><div className="nav-browse-links"><span className="nav-small-label">Browse the collection</span>{(panel==='Bags'?bagLinks:panel==='Collection'?[['All pieces','All pieces'],['Cotton Aari suits','Suits'],['Shawls & wraps','Shawls'],['Short coats','Jackets'],['Long velvet kurtis','Kurtis'],['Woolen pherans','Pherans']]:panel==='Suits'?[['All cotton Aari suits','Suits'],['Cotton suits with Aari work','Cotton suits with Aari work']]:panel==='Jackets'?[['Short coats','Jackets']]:[['Explore shawls','Shawls'],['Duhardar woolen shawls','Duhardar woolen'],['Duhardar fine wool shawls','Duhardar fine wool']]).map(([label,category])=><button key={label} onClick={()=>act(()=>p.catalog(category))}>{label}<ArrowUpRight size={14}/></button>)}{panel!=='Bags'&&<div className="nav-colour-links"><span>Find a colour</span>{['Olive','Mauve','Aqua'].map(colour=><button key={colour} onClick={()=>act(()=>p.search(colour))}><i style={{background:colourValue(colour)}}/>{colour}</button>)}</div>}</div><div className="nav-featured-pieces">{panel==='Shawls'?<button className="nav-rail-feature" onClick={()=>browse('Shawls')}><ProductImage sizes="180px" src="/images/shawl-ivory.webp" alt="Ivory botanical wrap on the shawl collection"/><span>Explore shawls <ArrowRight size={15}/></span></button>: (panel==='Bags'?featuredBags:panel==='Jackets'?products.filter(p=>p.category==='Jackets').slice(0,2):panel==='Suits'?products.filter(p=>p.category==='Suits').slice(0,2):[products[0],products.find(p=>p.category==='Jackets')!]).map(p=>card(products.indexOf(p)))}</div><div className="nav-panel-foot"><span>Details worth a closer look.</span><button onClick={()=>act(()=>p.open('contact'))}>Need a hand choosing?<ArrowUpRight size={13}/></button></div></>}</motion.div>}</AnimatePresence>
 </header>{panel&&<button className="heritage-nav-scrim" tabIndex={-1} aria-label="Close navigation" onClick={()=>setPanel(null)}/>}
 <dialog ref={drawer} className="heritage-mobile-dialog shop-menu" data-lenis-prevent aria-labelledby="mobile-nav-title"
   onClick={e=>{if(e.target===drawer.current && e.clientX<e.currentTarget.getBoundingClientRect().left)close()}}
   onCancel={e=>{e.preventDefault();close()}} onClose={event=>{if(!event.currentTarget.open)setMobile(false)}}>
   <div className="menu-heading">
     <span id="mobile-nav-title">Kashmir Handicrafts</span>
     <button autoFocus onClick={close} aria-label="Close navigation"><X size={21}/></button>
   </div>
   {searchForm}
   {query.trim()&&<div className="mobile-search-suggestions" aria-label="Search suggestions" aria-live="polite">
    {matches.slice(0,4).map(item=><button key={item.id} onClick={()=>shopAct(()=>p.select(products.indexOf(item)))}><ProductImage src={item.image} alt="" width="35" height="46"/><span>{item.name}<small>{item.category}</small></span><ChevronRight size={15}/></button>)}
    {matches.length?<button className="search-all" onClick={()=>shopAct(()=>p.search(query))}>See all {matches.length} results<ArrowRight size={15}/></button>:<p>No matches. Try suits, shawls or bags.</p>}
   </div>}
   <div className="menu-shortcuts">
     <button onClick={()=>shopAct(()=>p.open('wishlist'))}><Heart size={18}/>Saved <span>{p.savedCount}</span></button>
     <button onClick={()=>shopAct(()=>p.open('bag'))}><ShoppingBag size={18}/>Bag <span>{p.bagCount}</span></button>
   </div>
   <nav className="menu-shop" aria-label="Shop by category">
     {categories.map(name=><button key={name} onClick={()=>shopAct(()=>p.catalog(name==='Collection'?'All pieces':name))}>
       <ProductImage sizes="46px" src={'/images/nav-craft-'+name.toLowerCase()+'.webp'} width="46" height="46" alt=""/>
       {name==='Collection'?'Shop all pieces':name}<ChevronRight size={17}/>
     </button>)}
     <button onClick={()=>shopAct(()=>p.catalog('Pherans'))}><ProductImage sizes="46px" src="/images/nav-craft-pherans.webp" width="46" height="46" alt=""/>Pherans<ChevronRight size={17}/></button>
     <button onClick={()=>window.matchMedia('(max-width: 760px)').matches?shopAct(()=>p.catalog('Bags')):act(()=>p.go('bags'))}><ProductImage sizes="46px" src="/images/bags/bag-001-cutout.webp" width="46" height="46" alt=""/>Bags<ChevronRight size={17}/></button>
     <div className="mobile-bag-subcategories">{bagCategories.map(c=><button key={c} onClick={()=>shopAct(()=>p.catalog(c))}>{c}</button>)}</div>
     <button className="menu-edit" onClick={()=>act(()=>p.go('luxury'))}>The Luxury Edit<ArrowUpRight size={18}/></button>
   </nav>
   <nav className="menu-links" aria-label="Explore Kashmir">
     <button onClick={()=>act(()=>p.go('home'))}>Home</button>
     <button onClick={()=>act(()=>p.go('runway'))}>Florals in motion</button>
     <button onClick={()=>act(()=>p.go('shawls'))}>Shawls & wraps</button>
     <button onClick={()=>act(()=>p.go('kashmir'))}>Our Kashmir</button>
     <button onClick={()=>act(()=>p.go('craftsmanship'))}>Craftsmanship</button>
     <button onClick={()=>shopAct(()=>p.open('contact'))}>Contact & help</button>
   </nav>
 </dialog></>;
}
