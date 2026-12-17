import {flushSync} from 'react-dom';
import LuxuryPage from './components/luxury-page';
import {luxuryProducts} from './luxury';
import {useEffect,useRef,useState} from 'react';
import {Check} from 'lucide-react';
import RunwayLookbook from './components/ui/runway-lookbook';
import {ClothingRailHero,type RailGarment} from './components/ui/product-rail-gallery';
import InkHeadline from './components/ui/ink-headline';
import SmoothScroll from './components/smooth-scroll';
import {ScrollTextSection,ScrollCollection} from './components/ui/text-scroll-animation';
import SiteNavigation from './components/site-navigation';
import BagCollection from './components/bag-collection';
import SiteFooter from './components/site-footer';
import ChapterDivider from './components/chapter-divider';
import {KashmirJournal,Craftsmanship} from './components/kashmir-journal';
import ShopPanel,{type ShopView} from './components/shop-panel';
import {products,productPrice,safeCart,type CartItem,type Product} from './shop';
import {HeroSlideshow,CommerceFeedback,commerceFeedback} from './components/storefront-extras';

const wraps:RailGarment[]=[
 {id:'ivory-vines',name:'Ivory botanical wrap',image:'/images/shawl-ivory.webp',color:'#e8e0c9',description:'An ivory ground traced with winding stems and colourful botanical motifs.',details:['One size','Botanical motifs','Studio interpretation']},
 {id:'navy-border',name:'Midnight floral wrap',image:'/images/shawl-navy.webp',color:'#15243b',description:'A deep navy wrap framed by rust and gold-toned floral borders.',details:['One size','Floral borders','Studio interpretation']},
 {id:'crimson-border',name:'Crimson botanical wrap',image:'/images/shawl-red.webp',color:'#e8e0c9',description:'Fine crimson flowers and flowing vines on an ivory ground.',details:['One size','Crimson florals','Studio interpretation']}
];
const runwayProducts=products.filter(p=>p.category==='Suits');
const looks=runwayProducts.map(p=>({src:p.image,sideSrc:p.sideImage,backSrc:p.backImage,alt:p.name,products:[{name:p.name,price:productPrice(p),crop:{top:.12,bottom:.79}},{name:p.category==='Jackets'?'Embroidery detail':'Border & textile detail',price:p.color,crop:{top:.29,bottom:.57}}]}));
function useStored<T>(key:string,fallback:T,validate:(v:unknown)=>T){const [value,setValue]=useState<T>(()=>{try{return validate(JSON.parse(localStorage.getItem(key)||'null'))}catch{return fallback}});useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{/* Still usable when storage is disabled. */}},[key,value]);return [value,setValue] as const;}

function luxuryId(){const id=new URLSearchParams(location.search).get('article');return luxuryProducts.find(item=>item.id===id)?.id}
function fadeCollection(change:()=>void){
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){change();return}
   if(document.startViewTransition){
     document.startViewTransition(()=>flushSync(change));
   }else{
     const root=document.getElementById('root')!;
     root.animate([{opacity:1},{opacity:0}],180).finished.then(()=>{
       flushSync(change);root.animate([{opacity:0},{opacity:1}],300);
     });
   }
}
export default function App(){
 const [piece,setPiece]=useState(luxuryId);
 // A phone preview is local UI. Keep one reusable Back boundary, never an
 // article entry that a browser can preview during an edge swipe.
 const previewOrigin=useRef<{view:ShopView;url:string;luxury:boolean}|null>(null);
 const beginPhonePreview=()=>{
   if(!matchMedia('(max-width: 760px)').matches)return false;
   if(previewOrigin.current)return true;
   const url=new URL(location.href);
   url.searchParams.delete('article');
   const fromLink=view==='product'||!!piece;
   if(fromLink&&piece)url.searchParams.set('collection','luxury');
   previewOrigin.current={view:fromLink?null:view,url:url.href,luxury};
   if(!history.state?.phoneBoundary){
     history.replaceState({},'',url);
     history.pushState({phoneBoundary:true},'',url);
   }
   return true;
 };
 const endPhonePreview=(back=false)=>{
   const origin=previewOrigin.current;
   if(!origin)return false;
   previewOrigin.current=null;
   // A native Back can leave a cached preview in Forward. Discard it.
   if(back)history.pushState({phoneBoundary:true},'',origin.url);
   else history.replaceState({phoneBoundary:true},'',origin.url);
   setPiece(undefined);
   setLuxury(origin.luxury);
   setView(origin.view);
   return true;
 };
 const showLuxury=(id:string)=>{
   if(beginPhonePreview()){setView(null);setLuxury(true);setPiece(id);return}
   const url=new URL(location.pathname,location.origin);
   url.searchParams.set('collection','luxury');url.searchParams.set('article',id);
   if(piece)history.replaceState(history.state,'',url);
   else {
     history.replaceState({...history.state,shopView:view},'',location.href);
     history.pushState({luxuryPiece:true},'',url);
   }
   setView(null);setLuxury(true);setPiece(id);
 };
 const dismissPiece=()=>{
   if(endPhonePreview())return;
   if(history.state?.luxuryPiece){history.back();return}
   history.replaceState({},'','?collection=luxury');setPiece(undefined);
 };
 const [luxury,setLuxury]=useState(()=>!!luxuryId()||new URLSearchParams(location.search).get('collection')==='luxury');
 useEffect(()=>{const previous=history.scrollRestoration;history.scrollRestoration='manual';return()=>{history.scrollRestoration=previous}},[]);
 useEffect(()=>{if(luxury)requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}))},[luxury]);
 useEffect(()=>{
   const restore=()=>{
     if(endPhonePreview(true))return;
     const url=new URL(location.href);
     const state=history.state;
     const mobile=matchMedia('(max-width: 760px)').matches;
     // Opening a product uses pushState, which never fires popstate. Reaching
     // its entry by a mobile history gesture means the preview was dismissed.
     const revisit=mobile && (state?.productOverlay || state?.luxuryPiece);
     if(revisit){
       url.searchParams.delete('article');
       history.replaceState({},'',url);
     }
     const id=url.searchParams.get('article');
     const index=products.findIndex(p=>p.id===id);
     const nextPiece=luxuryId();
     const next=!!nextPiece || url.searchParams.get('collection')==='luxury';
     const sync=()=>{
       setPiece(nextPiece);
       setLuxury(next);
       if(revisit && !next)setMobileNavOpen(true);
       if(index>=0){
         setSelected(index);
         setView('product');
       }else{
         setView(['catalog','search','wishlist','bag'].includes(state?.shopView)?state.shopView:null);
         if(state?.shopCategory)setCategory(state.shopCategory);
       }
     };
     if(next!==luxury)fadeCollection(sync);else sync();
   };
   window.addEventListener('popstate',restore);
   return()=>window.removeEventListener('popstate',restore);
 },[luxury]);
 // Mobile swipes switch views in place so Forward cannot reopen the edit.
 const setCollectionUrl=(url:string)=>{
   if(matchMedia('(max-width: 760px)').matches) history.replaceState(history.state,'',url);
   else history.pushState({},'',url);
 };
 const navigateLuxury=()=>fadeCollection(()=>{setCollectionUrl('?collection=luxury');setLuxury(true);setView(null);window.scrollTo({top:0,behavior:'instant'})});
 const leaveLuxury=(id='home')=>fadeCollection(()=>{setCollectionUrl(location.pathname);setLuxury(false);window.scrollTo({top:0,behavior:'instant'});if(id!=='home')requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'instant'}))});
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
   if(beginPhonePreview()){setSelected(i);open('product');return}
   const url=new URL(location.href);
   const browsing=view==='product' && history.state?.productOverlay;
   if(browsing) {
     url.searchParams.set('article',products[i].id);
     history.replaceState(history.state,'',url);
   } else {
     const underlying=new URL(location.href);underlying.searchParams.delete('article');
     history.replaceState({...history.state,shopView:view==='product'?null:view,shopCategory:category},'',underlying);
     url.searchParams.set('article',products[i].id);
     history.pushState({productOverlay:true},'',url);
   }
   setSelected(i);
   open('product');
 };
 const closePanel=()=>{
   if(endPhonePreview())return;
   if(view==='product' && history.state?.productOverlay){
     // Remove the article before the browser caches this entry for Forward.
     if(matchMedia('(max-width: 760px)').matches){
       const url=new URL(location.href);
       url.searchParams.delete('article');
       history.replaceState({productOverlay:true},'',url);
     }
     history.back();
     return;
   }
   const url=new URL(location.href);url.searchParams.delete('article');
   history.replaceState(history.state?.phoneBoundary?{phoneBoundary:true}:{},'',url);setView(null);
 };
 const catalog=(c='All pieces')=>{setSearchSeed('');setCategory(c);open('catalog')};
 const go=(id:string)=>{if(id==='luxury'){navigateLuxury();return}if(luxury){leaveLuxury(id);return}setView(null);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))};
 const quickAdd=(article:Product,size:string)=>{setCart(previous=>{const exists=previous.some(item=>item.productId===article.id&&item.size===size);return exists?previous.map(item=>item.productId===article.id&&item.size===size?{...item,quantity:Math.min(9,item.quantity+1)}:item):[...previous,{productId:article.id,size,quantity:1}]});commerceFeedback('bag',article);notify('Added to your selection')};
 const toggleWish=(id:string)=>{const exists=wishlist.includes(id);if(!exists){const article=products.find(p=>p.id===id);if(article)commerceFeedback('wish',article)}setWishlist(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);notify(exists?'Removed from saved pieces':'Saved to your collection')};
 return <SmoothScroll locked={!!piece||view!==null||journalOpen||mobileNavOpen}>
  <a className="skip-link" href="#main">Skip to content</a>
  <SiteNavigation luxury={luxury} bagCount={total} savedCount={wishlist.length} catalog={catalog} select={select} go={go} open={open} mobile={mobileNavOpen} onMobileChange={setMobileNavOpen} search={query=>{setSearchSeed(query);setCategory('All pieces');setView('search')}}/>
  {luxury?<LuxuryPage bag={()=>open('bag')} count={total} piece={piece} show={showLuxury} close={dismissPiece} add={article=>{quickAdd(article,"One size");if(previewOrigin.current){previewOrigin.current=null;history.replaceState({phoneBoundary:true},"","?collection=luxury");setPiece(undefined);return}history.replaceState({},"","?collection=luxury");setPiece(undefined)}}/>:<main id="main">
   <HeroSlideshow go={go}/>
   <ScrollTextSection text="The Kashmir collection"/>
   <section id="runway" className="runway-section" aria-label="Modeled suit collection"><div className="chapter-heading"><span>The suit collection</span><span>Scroll through the looks</span><button onClick={()=>go('shawls')}>The shawl rail</button></div><RunwayLookbook looks={looks} loop={false} height="calc(100svh - var(--header))" title="Florals in motion" blurb="Cotton, white Aari work and eight colours. Explore the embroidery, the borders and the drape." fontSrc={null} tabs={[]} nav={[]} onShopLook={i=>select(products.indexOf(runwayProducts[i]))} ctaLabel="View this piece" onIndexChange={setActiveLook} scrollPerLook={.65}/><div className="runway-bottom"><span>{runwayProducts[activeLook].name}</span><button className="text-link" onClick={()=>catalog('Suits')}>View all pieces</button><span>Eight looks · Cotton Aari work</span></div></section>
   <div className="rail-chapter-divider" aria-hidden="true"><span/>Shawls &amp; wraps<span/></div>
   <section id="shawls" className="shawl-section"><div className="section-top rail-section-heading"><div><span className="eyebrow">The textile collection</span><h2>The shawl rail.</h2><p>Explore the drape, colour and embroidered borders.<br/>Select a shawl for a closer look.</p></div><span className="rail-heading-detail">Colour · Border · Drape</span></div><ClothingRailHero onShopItem={item=>{const index=products.findIndex(product=>product.image===item.image);if(index>=0)select(index)}} items={wraps} hanger="none" autoplay={false} caption="Drag to explore · Select a shawl to view" className="shawl-rail"/><div className="rail-note"><span>Textile studies</span><p>Studio interpretations of the collection. Fabric and dimensions are confirmed with the shop.</p></div></section>
   <BagCollection select={select} add={quickAdd} catalog={catalog}/>
   <ChapterDivider number="01" label="Our story" line="A landscape remembered in thread."/>
   <KashmirJournal onModalChange={setJournalOpen}/>
   <ChapterDivider number="02" label="The making" line="Before a shawl, there is a pair of hands."/>
   <Craftsmanship/>
   <ChapterDivider number="03" label="The collection" line="Made slowly. Chosen personally."/>
   <ScrollCollection onQuickAdd={quickAdd} items={[runwayProducts[0],runwayProducts[4],products.find(p=>p.category==='Jackets')!]} onOpen={id=>select(products.findIndex(p=>p.id===id))}/>
  </main>}
  <SiteFooter open={open} catalog={catalog} go={go}/>
  <ShopPanel openLuxury={showLuxury} closePanel={closePanel} initialQuery={searchSeed} view={view} setView={next=>{if(next!=='product')previewOrigin.current=null;setView(next)}} selected={selected} select={select} category={category} setCategory={setCategory} wishlist={wishlist} toggleWish={toggleWish} cart={cart} setCart={setCart} notify={notify} go={go} message={toast}/><CommerceFeedback/><div className={'refined-toast '+(toast?'visible':'')} role="status"><Check size={15}/><span>{toast}</span></div>
 </SmoothScroll>;
}
