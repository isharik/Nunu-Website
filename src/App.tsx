import {useEffect,useRef,useState} from 'react';
import {Search,ShoppingBag,Heart,Menu,X,ChevronDown,Plus,Check} from 'lucide-react';
import RunwayLookbook from './components/ui/runway-lookbook';
import {ClothingRailHero,type RailGarment} from './components/ui/product-rail-gallery';
import InkHeadline from './components/ui/ink-headline';
import SmoothScroll from './components/smooth-scroll';
import {ScrollTextSection,ScrollWrapSection,ScrollCollection} from './components/ui/text-scroll-animation';
import BrandMark from './components/brand-mark';
import SiteFooter from './components/site-footer';
import ChapterDivider from './components/chapter-divider';
import {KashmirJournal,Craftsmanship} from './components/kashmir-journal';
import ShopPanel,{type ShopView} from './components/shop-panel';
import {products,safeCart,type CartItem} from './shop';

const wraps:RailGarment[]=[
 {id:'ivory-vines',name:'Ivory botanical wrap',image:'/images/shawl-ivory.webp',sideImage:'/images/shawl-ivory-side.webp',backImage:'/images/shawl-ivory-back.webp',color:'#e8e0c9',description:'Winding stems and coloured flowers over ivory. A textile study based on the cloth in your reference photograph.',details:['Textile concept','Generated studio views','Collection photography to follow']},
 {id:'navy-border',name:'Midnight floral wrap',image:'/images/shawl-navy.webp',sideImage:'/images/shawl-navy-side.webp',backImage:'/images/shawl-navy-back.webp',color:'#15243b',description:'Navy, rust and gold-toned floral borders. A hanging textile study based on the navy suit’s dupatta.',details:['Textile concept','Generated studio views','Based on the navy dupatta']},
 {id:'crimson-border',name:'Crimson botanical wrap',image:'/images/shawl-red.webp',sideImage:'/images/shawl-red-side.webp',backImage:'/images/shawl-red-back.webp',color:'#e8e0c9',description:'Fine red flowers and flowing vines over ivory. A hanging textile study based on the red suit’s dupatta.',details:['Textile concept','Generated studio views','Based on the crimson dupatta']}
];
const looks=products.map(p=>({src:p.image,alt:p.name,products:[{name:p.name,price:'Price on request',crop:{top:.12,bottom:.79}},{name:p.category==='Jackets'?'Embroidery detail':'Border & textile detail',price:p.color,crop:{top:.29,bottom:.57}}]}));
const nav=['Collection','Suits','Shawls','Jackets','Our Kashmir','Craftsmanship'];
function useStored<T>(key:string,fallback:T,validate:(v:unknown)=>T){const [value,setValue]=useState<T>(()=>{try{return validate(JSON.parse(localStorage.getItem(key)||'null'))}catch{return fallback}});useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{/* Still usable when storage is disabled. */}},[key,value]);return [value,setValue] as const;}

export default function App(){
 const [journalOpen,setJournalOpen]=useState(false);
 const [view,setView]=useState<ShopView>(null),[selected,setSelected]=useState(0),[category,setCategory]=useState('All pieces'),[menu,setMenu]=useState<string|null>(null),[activeLook,setActiveLook]=useState(0),[toast,setToast]=useState('');
 const [cart,setCart]=useStored<CartItem[]>('kk-cart-v2',[],safeCart);
 const [wishlist,setWishlist]=useStored<string[]>('kk-wishlist-v2',[],v=>Array.isArray(v)?v.filter((id):id is string=>typeof id==='string'&&products.some(p=>p.id===id)):[]);
 const navRef=useRef<HTMLElement>(null),[scrolled,setScrolled]=useState(false);
 const total=cart.reduce((n,x)=>n+x.quantity,0);
 const notify=(message:string)=>setToast(message);
 useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),2800);return()=>clearTimeout(id)},[toast]);
 useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>30);window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll)},[]);
 useEffect(()=>{if(!menu)return;const outside=(e:PointerEvent)=>{if(!navRef.current?.contains(e.target as Node))setMenu(null)};const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(null)};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key)}},[menu]);
 useEffect(()=>{const id=new URLSearchParams(window.location.search).get('article');const index=products.findIndex(p=>p.id===id);if(index>=0){setSelected(index);setView('product')}},[]);
 const open=(v:ShopView)=>{setMenu(null);if(v==='wishlist')setCategory('All pieces');setView(v)};
 const select=(i:number)=>{setSelected(i);open('product')};
 const catalog=(c='All pieces')=>{setCategory(c);open('catalog')};
 const go=(id:string)=>{setMenu(null);setView(null);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))};
 const toggleWish=(id:string)=>{const exists=wishlist.includes(id);setWishlist(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);notify(exists?'Removed from saved pieces':'Saved to your collection')};
 return <SmoothScroll locked={view!==null||journalOpen}>
  <a className="skip-link" href="#main">Skip to content</a>
  <header ref={navRef} className={'site-header refined-header '+(scrolled?'has-scrolled':'')}>
   <div className="refined-nav-inner">
    <button className="control-button refined-mobile-menu" aria-label="Open collection menu" aria-expanded={view==='menu'} onClick={()=>open('menu')}><Menu size={21} strokeWidth={1.4}/></button>
    <a className="minimal-wordmark" href="#home" aria-label="Kashmir Handicrafts home"><BrandMark/></a>
    <nav className="refined-links" aria-label="Main navigation">{nav.map(name=><button key={name} aria-expanded={['Our Kashmir','Craftsmanship'].includes(name)?undefined:menu===name} onClick={()=>name==='Our Kashmir'?go('kashmir'):name==='Craftsmanship'?go('craftsmanship'):setMenu(menu===name?null:name)} className={menu===name||(!menu&&name==='Collection')?'active':''}>{name}{!['Our Kashmir','Craftsmanship'].includes(name)&&<ChevronDown size={12} strokeWidth={1.4}/>}</button>)}</nav>
    <div className="refined-utilities"><button className="control-button nav-search-control" aria-label="Search collection" onClick={()=>{setCategory('All pieces');open('search')}}><Search size={18} strokeWidth={1.5}/><span className="nav-control-label">Search</span></button><button className="control-button refined-wishlist" aria-label={`Saved pieces, ${wishlist.length}`} onClick={()=>open('wishlist')}><Heart size={18} strokeWidth={1.5}/>{wishlist.length>0&&<i/>}</button><span className="nav-utility-rule" aria-hidden="true"/><button className="control-button refined-bag" aria-label={`Shopping bag, ${total} pieces`} onClick={()=>open('bag')}><ShoppingBag size={18} strokeWidth={1.5}/><span className="nav-bag-label">Bag</span><span className="nav-bag-count">{total}</span></button></div>
   </div>
   {menu&&<div className="refined-mega" key={menu}><div className="mega-intro"><span className="panel-kicker">Kashmir Handicrafts</span><h2>{menu==='Collection'?'The collection':menu}</h2><p>{menu==='Shawls'?'Colour, texture and an invitation to look closer.':menu==='Jackets'?'Embroidered vines. Considered details.':'A collection of florals, borders and colour.'}</p><button className="quiet-button" onClick={()=>menu==='Shawls'?go('shawls'):catalog(menu==='Collection'?'All pieces':menu)}>View {menu.toLowerCase()}</button></div><div className="mega-categories">{(menu==='Shawls'?['The interactive rail','Ivory botanicals','Midnight florals']:menu==='Jackets'?['All jackets','Saffron vine jacket']:['All pieces','Suits & co-ords','Ivory & crimson','Midnight florals']).map((text,i)=><button key={text} onClick={()=>{if(menu==='Shawls')go('shawls');else if(menu==='Jackets')i===0?catalog('Jackets'):select(5);else if(i===2)select(0);else if(i===3)select(4);else catalog(i===1?'Suits':'All pieces')}}><span>{text}</span><Plus size={14}/></button>)}</div><button className="mega-feature" onClick={()=>menu==='Shawls'?go('shawls'):select(menu==='Jackets'?5:4)}><img src={menu==='Shawls'?'/images/shawl-ivory.webp':menu==='Jackets'?products[5].image:products[4].image} alt={menu==='Shawls'?'Ivory botanical wrap':menu==='Jackets'?products[5].name:products[4].name} width="200" height="300"/><span>{menu==='Shawls'?'The textile rail':menu==='Jackets'?'Saffron vine':'Midnight floral'}</span></button><button className="control-button mega-dismiss" aria-label="Close category menu" onClick={()=>setMenu(null)}><X size={18}/></button></div>}
  </header>
  <main id="main">
   <section id="home" className="minimal-hero"><div className="hero-shawl-texture" aria-hidden="true"><picture><source media="(min-aspect-ratio: 2/1)" srcSet="/images/chinar-wide.webp"/><source media="(max-width: 760px)" srcSet="/images/chinar-mobile.webp"/><source media="(max-aspect-ratio: 4/5)" srcSet="/images/chinar-mobile.webp"/><img src="/images/chinar-home.webp" alt="" width="1672" height="941" fetchPriority="high"/></picture></div><div className="minimal-title-block"><InkHeadline as="h1" by="word" trigger="inView" duration={3200} stagger={500} ease="linear" bleed={.6} feather={.12} noiseScale={2.2} className="minimal-hero-title">Kashmir Handicrafts</InkHeadline></div><div className="minimal-hero-foot"><span className="hero-place">Pahalgam</span><a href="#runway" className="hero-enter-collection" aria-label="View the collection"><span>View collection</span><span className="hero-fine-line"/></a></div></section>
   <ScrollTextSection text="The Kashmir collection"/>
   <section id="runway" className="runway-section" aria-label="Modeled suit collection"><div className="chapter-heading"><span>The suit collection</span><span>Scroll through the looks</span><button onClick={()=>go('shawls')}>The shawl rail</button></div><RunwayLookbook looks={looks} loop={false} height="calc(100svh - var(--header))" title="Florals in motion" blurb="Ivory, rose, midnight blue. See the embroidery, the borders and the way each suit falls." fontSrc={null} tabs={[]} nav={[]} onShopLook={select} ctaLabel="View this piece" onIndexChange={setActiveLook} scrollPerLook={.65}/><div className="runway-bottom"><span>{products[activeLook].name}</span><button className="text-link" onClick={()=>catalog()}>View all pieces</button><span>Six looks · One collection</span></div></section>
   <ScrollWrapSection images={wraps.map(w=>w.image!)} onOpen={()=>go('shawls')}/>
   <section id="shawls" className="shawl-section"><div className="section-top"><div><span className="eyebrow">The textile rail</span><h2>Shawls, within reach.</h2></div><p>Brush across a wrap. Slide a hanger.<br/>Lift a piece to see its details.</p></div><ClothingRailHero items={wraps} hanger="none" autoplay={false} caption="Touch a textile to bring it forward" className="shawl-rail"/><div className="rail-note"><span>Textile studies</span><p>Wrap concepts based on your reference textiles. The final shawl collection will use dedicated shawl photographs.</p></div></section>
   <ChapterDivider number="01" label="Our story" line="A landscape remembered in thread."/>
   <KashmirJournal onModalChange={setJournalOpen}/>
   <ChapterDivider number="02" label="The making" line="Before a shawl, there is a pair of hands."/>
   <Craftsmanship/>
   <ChapterDivider number="03" label="The collection" line="Made slowly. Chosen personally."/>
   <ScrollCollection items={[products[0],products[4],products[5]]} onOpen={id=>select(products.findIndex(p=>p.id===id))}/>
  </main>
  <SiteFooter open={open} catalog={catalog} go={go}/>
  <ShopPanel view={view} setView={setView} selected={selected} select={select} category={category} setCategory={setCategory} wishlist={wishlist} toggleWish={toggleWish} cart={cart} setCart={setCart} notify={notify} go={go} message={toast}/><div className={'refined-toast '+(toast?'visible':'')} role="status"><Check size={15}/><span>{toast}</span></div>
 </SmoothScroll>;
}
