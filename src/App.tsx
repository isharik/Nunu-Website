import {useEffect,useState} from 'react';
import {Check} from 'lucide-react';
import RunwayLookbook from './components/ui/runway-lookbook';
import {ClothingRailHero,type RailGarment} from './components/ui/product-rail-gallery';
import InkHeadline from './components/ui/ink-headline';
import SmoothScroll from './components/smooth-scroll';
import {ScrollTextSection,ScrollWrapSection,ScrollCollection} from './components/ui/text-scroll-animation';
import SiteNavigation from './components/site-navigation';
import BagCollection from './components/bag-collection';
import SiteFooter from './components/site-footer';
import ChapterDivider from './components/chapter-divider';
import {KashmirJournal,Craftsmanship} from './components/kashmir-journal';
import ShopPanel,{type ShopView} from './components/shop-panel';
import {products,safeCart,type CartItem,type Product} from './shop';
import {HeroSlideshow,LuxuryPage,CommerceFeedback,commerceFeedback} from './components/storefront-extras';

const wraps:RailGarment[]=[
 {id:'ivory-vines',name:'Ivory botanical wrap',image:'/images/shawl-ivory.webp',sideImage:'/images/shawl-ivory-side.webp',backImage:'/images/shawl-ivory-back.webp',color:'#e8e0c9',description:'Winding stems and coloured flowers over ivory. A textile study based on the cloth in your reference photograph.',details:['Textile concept','Generated studio views','Collection photography to follow']},
 {id:'navy-border',name:'Midnight floral wrap',image:'/images/shawl-navy.webp',sideImage:'/images/shawl-navy-side.webp',backImage:'/images/shawl-navy-back.webp',color:'#15243b',description:'Navy, rust and gold-toned floral borders. A hanging textile study based on the navy suit’s dupatta.',details:['Textile concept','Generated studio views','Based on the navy dupatta']},
 {id:'crimson-border',name:'Crimson botanical wrap',image:'/images/shawl-red.webp',sideImage:'/images/shawl-red-side.webp',backImage:'/images/shawl-red-back.webp',color:'#e8e0c9',description:'Fine red flowers and flowing vines over ivory. A hanging textile study based on the red suit’s dupatta.',details:['Textile concept','Generated studio views','Based on the crimson dupatta']}
];
const looks=products.filter(p=>['Suits','Jackets'].includes(p.category)).map(p=>({src:p.image,sideSrc:p.sideImage,backSrc:p.backImage,alt:p.name,products:[{name:p.name,price:'Price on request',crop:{top:.12,bottom:.79}},{name:p.category==='Jackets'?'Embroidery detail':'Border & textile detail',price:p.color,crop:{top:.29,bottom:.57}}]}));
function useStored<T>(key:string,fallback:T,validate:(v:unknown)=>T){const [value,setValue]=useState<T>(()=>{try{return validate(JSON.parse(localStorage.getItem(key)||'null'))}catch{return fallback}});useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{/* Still usable when storage is disabled. */}},[key,value]);return [value,setValue] as const;}

export default function App(){
 const [luxury,setLuxury]=useState(()=>new URLSearchParams(location.search).get('collection')==='luxury');
 useEffect(()=>{const previous=history.scrollRestoration;history.scrollRestoration='manual';return()=>{history.scrollRestoration=previous}},[]);
 useEffect(()=>{if(luxury)requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}))},[luxury]);
 useEffect(()=>{const sync=()=>{const params=new URLSearchParams(location.search);setLuxury(params.get('collection')==='luxury');const id=params.get('article');const index=products.findIndex(p=>p.id===id);if(index>=0){setSelected(index);setView('product')}else setView(null)};window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync)},[]);
 // Mobile swipes switch views in place so Forward cannot reopen the edit.
 const setCollectionUrl=(url:string)=>{
   if(matchMedia('(max-width: 760px)').matches) history.replaceState(history.state,'',url);
   else history.pushState({},'',url);
 };
 const navigateLuxury=()=>{setCollectionUrl('?collection=luxury');setLuxury(true);setView(null);requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}))};
 const leaveLuxury=(id='home')=>{setCollectionUrl(location.pathname);setLuxury(false);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}))};
 const [journalOpen,setJournalOpen]=useState(false),[mobileNavOpen,setMobileNavOpen]=useState(false),[searchSeed,setSearchSeed]=useState('');
 const [view,setView]=useState<ShopView>(null),[selected,setSelected]=useState(0),[category,setCategory]=useState('All pieces'),[activeLook,setActiveLook]=useState(0),[toast,setToast]=useState('');
 const [cart,setCart]=useStored<CartItem[]>('kk-cart-v2',[],safeCart);
 const [wishlist,setWishlist]=useStored<string[]>('kk-wishlist-v2',[],v=>Array.isArray(v)?v.filter((id):id is string=>typeof id==='string'&&products.some(p=>p.id===id)):[]);
 const total=cart.reduce((n,x)=>n+x.quantity,0);
 const notify=(message:string)=>setToast(message);
 useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),2800);return()=>clearTimeout(id)},[toast]);
 useEffect(()=>{const id=new URLSearchParams(window.location.search).get('article');const index=products.findIndex(p=>p.id===id);if(index>=0){setSelected(index);setView('product')}},[]);
 const open=(v:ShopView)=>{if(v==='wishlist')setCategory('All pieces');setView(v)};
 const select=(i:number)=>{
   const url=new URL(location.href);
   const phone=matchMedia('(max-width: 760px)').matches;
   const browsing=phone && url.searchParams.has('article');
   if(browsing && !history.state?.phoneProduct){
     // A shared product link has no underlying collection entry yet.
     url.searchParams.delete('article');
     history.replaceState(history.state,'',url);
   }
   url.searchParams.set('article',products[i].id);
   if(browsing && history.state?.phoneProduct) history.replaceState(history.state,'',url);
   else history.pushState(phone?{phoneProduct:true}:{},'',url);
   setSelected(i);
   open('product');
 };
 const catalog=(c='All pieces')=>{setSearchSeed('');setCategory(c);open('catalog')};
 const go=(id:string)=>{if(id==='luxury'){navigateLuxury();return}if(luxury){leaveLuxury(id);return}setView(null);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))};
 const quickAdd=(article:Product,size:string)=>{setCart(previous=>{const exists=previous.some(item=>item.productId===article.id&&item.size===size);return exists?previous.map(item=>item.productId===article.id&&item.size===size?{...item,quantity:Math.min(9,item.quantity+1)}:item):[...previous,{productId:article.id,size,quantity:1}]});commerceFeedback('bag',article);notify('Added to your selection')};
 const toggleWish=(id:string)=>{const exists=wishlist.includes(id);if(!exists){const article=products.find(p=>p.id===id);if(article)commerceFeedback('wish',article)}setWishlist(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);notify(exists?'Removed from saved pieces':'Saved to your collection')};
 return <SmoothScroll locked={view!==null||journalOpen||mobileNavOpen}>
  <a className="skip-link" href="#main">Skip to content</a>
  <SiteNavigation luxury={luxury} bagCount={total} savedCount={wishlist.length} catalog={catalog} select={select} go={go} open={open} onMobileChange={setMobileNavOpen} search={query=>{setSearchSeed(query);setCategory('All pieces');setView('search')}}/>
  {luxury?<LuxuryPage back={()=>leaveLuxury()} contact={()=>open('contact')}/>:<main id="main">
   <HeroSlideshow go={go}/>
   <ScrollTextSection text="The Kashmir collection"/>
   <section id="runway" className="runway-section" aria-label="Modeled suit collection"><div className="chapter-heading"><span>The suit collection</span><span>Scroll through the looks</span><button onClick={()=>go('shawls')}>The shawl rail</button></div><RunwayLookbook looks={looks} loop={false} height="calc(100svh - var(--header))" title="Florals in motion" blurb="Ivory, rose, midnight blue. See the embroidery, the borders and the way each suit falls." fontSrc={null} tabs={[]} nav={[]} onShopLook={select} ctaLabel="View this piece" onIndexChange={setActiveLook} scrollPerLook={.65}/><div className="runway-bottom"><span>{products[activeLook].name}</span><button className="text-link" onClick={()=>catalog()}>View all pieces</button><span>Six looks · One collection</span></div></section>
   <ScrollWrapSection images={wraps.map(w=>w.image!)} onOpen={()=>go('shawls')}/>
   <section id="shawls" className="shawl-section"><div className="section-top"><div><span className="eyebrow">The textile rail</span><h2>Shawls, within reach.</h2></div><p>Brush across a wrap. Slide a hanger.<br/>Lift a piece to see its details.</p></div><ClothingRailHero onShopItem={item=>{const index=products.findIndex(product=>product.image===item.image);if(index>=0)select(index)}} items={wraps} hanger="none" autoplay={false} caption="Touch a textile to bring it forward" className="shawl-rail"/><div className="rail-note"><span>Textile studies</span><p>Wrap concepts based on your reference textiles. The final shawl collection will use dedicated shawl photographs.</p></div></section>
   <BagCollection select={select} add={quickAdd} catalog={catalog}/>
   <ChapterDivider number="01" label="Our story" line="A landscape remembered in thread."/>
   <KashmirJournal onModalChange={setJournalOpen}/>
   <ChapterDivider number="02" label="The making" line="Before a shawl, there is a pair of hands."/>
   <Craftsmanship/>
   <ChapterDivider number="03" label="The collection" line="Made slowly. Chosen personally."/>
   <ScrollCollection onQuickAdd={quickAdd} items={[products[0],products[4],products[5]]} onOpen={id=>select(products.findIndex(p=>p.id===id))}/>
  </main>}
  <SiteFooter open={open} catalog={catalog} go={go}/>
  <ShopPanel initialQuery={searchSeed} view={view} setView={setView} selected={selected} select={select} category={category} setCategory={setCategory} wishlist={wishlist} toggleWish={toggleWish} cart={cart} setCart={setCart} notify={notify} go={go} message={toast}/><CommerceFeedback/><div className={'refined-toast '+(toast?'visible':'')} role="status"><Check size={15}/><span>{toast}</span></div>
 </SmoothScroll>;
}
