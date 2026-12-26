import InstagramJournal from './components/instagram-journal';
import {flushSync} from 'react-dom';
import LuxuryPage from './components/luxury-page';
import {luxuryProducts} from './luxury';
import {useEffect,useEffectEvent,useRef,useState} from 'react';
import {ArrowDown,Check} from 'lucide-react';
import RunwayLookbook from './components/ui/runway-lookbook';
import ShawlDisplay from './components/shawl-display';
import InkHeadline from './components/ui/ink-headline';
import SmoothScroll from './components/smooth-scroll';
import LuxuryEntrance from './components/ui/collection-weave';
import SiteNavigation from './components/site-navigation';
import VelvetKurtis from './components/velvet-kurtis';
import BagCollection from './components/bag-collection';
import SiteFooter from './components/site-footer';
import CollectionStripe from './components/collection-stripe';
import ChapterDivider from './components/chapter-divider';
import {KashmirJournal,Craftsmanship} from './components/kashmir-journal';
import ShopPanel,{type ShopView} from './components/shop-panel';
import {products,pieceSequence,productPrice,safeCart,type CartItem,type Product} from './shop';
import {HeroSlideshow,CommerceFeedback,commerceFeedback} from './components/storefront-extras';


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
function restoredSequence(index:number){
 const ids=history.state?.pieceIds;
 const source=Array.isArray(ids)?ids.flatMap(id=>products.filter(item=>item.id===id)):products;
 return pieceSequence(products[index],source);
}
export default function App(){
 const [sequence,setSequence]=useState<Product[]>([]);
 const [piece,setPiece]=useState(luxuryId);
 // A phone preview is local UI. Keep one reusable Back boundary, never an
 // article entry that a browser can preview during an edge swipe.
 const previewOrigin=useRef<{view:ShopView;url:string;luxury:boolean}|null>(null);
 // Establish a neutral same-page entry before the first phone layer opens.
 const guardPhoneBack=()=>{
   if(!matchMedia('(max-width: 760px)').matches||history.state?.phoneBoundary)return;
   const url=new URL(location.href);
   url.searchParams.delete('article');
   history.replaceState({},'',url);
   history.pushState({phoneBoundary:true},'',url);
 };
 const beginPhonePreview=()=>{
   if(!matchMedia('(max-width: 760px)').matches)return false;
   if(previewOrigin.current)return true;
   const url=new URL(location.href);
   url.searchParams.delete('article');
   const fromLink=view==='product'||!!piece;
   if(fromLink&&piece)url.searchParams.set('collection','luxury');
   previewOrigin.current={view:fromLink?null:view,url:url.href,luxury};
   guardPhoneBack();
   return true;
 };
 const endPhonePreview=(back=false)=>{
   const origin=previewOrigin.current;
   if(!origin)return false;
   previewOrigin.current=null;
   // A native Back can leave a cached preview in Forward. Discard it.
   if(back){history.replaceState({},'',origin.url);history.pushState({phoneBoundary:true},'',origin.url)}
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
 const [entering,setEntering]=useState(false);
 const [luxury,setLuxury]=useState(()=>!!luxuryId()||new URLSearchParams(location.search).get('collection')==='luxury');
 useEffect(()=>{const previous=history.scrollRestoration;history.scrollRestoration='manual';return()=>{history.scrollRestoration=previous}},[]);
 useEffect(()=>{if(luxury)requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}))},[luxury]);
 useEffect(()=>{
   const restore=()=>{
     if(handleMobileBack())return;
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
       setEntering(false);
       setLuxury(next);
       if(revisit && !next)setMobileNavOpen(true);
       if(index>=0){
         setSequence(restoredSequence(index));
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
 const navigateLuxury=()=>{guardPhoneBack();fadeCollection(()=>{setCollectionUrl('?collection=luxury');setEntering(!matchMedia('(prefers-reduced-motion: reduce)').matches);setLuxury(true);setView(null);window.scrollTo({top:0,behavior:'instant'})})};
 const leaveLuxury=(id='home')=>fadeCollection(()=>{setCollectionUrl(location.pathname);setEntering(false);setLuxury(false);window.scrollTo({top:0,behavior:'instant'});if(id!=='home')requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'instant'}))});
 const [journalOpen,setJournalOpen]=useState(false),[mobileNavOpen,setMobileNavOpen]=useState(false),[searchSeed,setSearchSeed]=useState('');
 const [view,setView]=useState<ShopView>(null),[selected,setSelected]=useState(0),[category,setCategory]=useState('All pieces'),[activeLook,setActiveLook]=useState(0),[toast,setToast]=useState('');
 const [cart,setCart]=useStored<CartItem[]>('kk-cart-v2',[],safeCart);
 const [wishlist,setWishlist]=useStored<string[]>('kk-wishlist-v2',[],v=>Array.isArray(v)?v.filter((id):id is string=>typeof id==='string'&&products.some(p=>p.id===id)):[]);
 const total=cart.reduce((n,x)=>n+x.quantity,0);
 const notify=(message:string)=>setToast(message);
 useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),2800);return()=>clearTimeout(id)},[toast]);
 useEffect(()=>{const id=new URLSearchParams(window.location.search).get('article');const index=products.findIndex(p=>p.id===id);if(index>=0){setSequence(restoredSequence(index));setSelected(index);setView('product')}},[]);
 const handleMobileBack=useEffectEvent(()=>{
   if(!matchMedia('(max-width: 760px)').matches)return false;
   if(!view&&!piece&&!mobileNavOpen&&!luxury&&!journalOpen)return false;
   const nested=document.querySelector<HTMLDialogElement>('.size-guide-dialog[open],.order-review-dialog[open]');
   if(nested){
     guardPhoneBack();
     if(nested.dispatchEvent(new Event('cancel',{cancelable:true})))nested.close();
     return true;
   }
   if(previewOrigin.current)return endPhonePreview(true);
   guardPhoneBack();
   if(view==='order')document.querySelector<HTMLButtonElement>('.checkout-back')?.click();
   else if(view)setView(null);
   else if(piece)dismissPiece();
   else if(mobileNavOpen)setMobileNavOpen(false);
   else if(journalOpen)document.querySelector<HTMLButtonElement>('.journal-close')?.click();
   else leaveLuxury();
   return true;
 });
 const open=(v:ShopView)=>{if(v)guardPhoneBack();if(v==='wishlist')setCategory('All pieces');setView(v)};
 const select=(i:number,source?:readonly Product[])=>{
   const group=pieceSequence(products[i],source);
   setSequence(group);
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
     history.pushState({productOverlay:true,pieceIds:group.map(item=>item.id)},'',url);
   }
   setSelected(i);
   open('product');
 };
 const closePanel=()=>{
   if(endPhonePreview())return;
   if(view==='order'&&matchMedia('(max-width:760px)').matches){setView('bag');return}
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
 return <SmoothScroll locked={entering||!!piece||view!==null||journalOpen||mobileNavOpen}>
  <a className="skip-link" href="#main">Skip to content</a>
  {luxury && entering && <LuxuryEntrance onDone={()=>setEntering(false)}/>}
  <SiteNavigation luxury={luxury} bagCount={total} savedCount={wishlist.length} catalog={catalog} select={select} go={go} open={open} mobile={mobileNavOpen} onMobileChange={next=>{if(next)guardPhoneBack();setMobileNavOpen(next)}} search={query=>{setSearchSeed(query);setCategory('All pieces');open('search')}}/>
  {luxury?<LuxuryPage bag={()=>open('bag')} count={total} piece={piece} show={showLuxury} close={dismissPiece} add={(article,size)=>{quickAdd(article,size);if(previewOrigin.current){previewOrigin.current=null;history.replaceState({phoneBoundary:true},"","?collection=luxury");setPiece(undefined);return}history.replaceState({},"","?collection=luxury");setPiece(undefined)}}/>:<main id="main">
   <HeroSlideshow go={go}/>
   <section id="runway" className="runway-section" aria-label="Modeled suit collection"><CollectionStripe id="florals-title" label="The suit collection" title="Florals in motion" action={<button onClick={()=>go('shawls')} aria-label="Go to Shawls and wraps"><span>Shawls<span> &amp; wraps</span></span><ArrowDown aria-hidden="true" size={16} strokeWidth={1.6}/></button>}/><RunwayLookbook looks={looks} loop={false} height="calc(100svh - var(--header))" title="" blurb="Cotton, white Aari work and eight colours. Explore the embroidery, the borders and the drape." fontSrc={null} tabs={[]} nav={[]} onShopLook={i=>select(products.indexOf(runwayProducts[i]))} ctaLabel="View this piece" onIndexChange={setActiveLook} scrollPerLook={.65}/><div className="runway-bottom"><span>{runwayProducts[activeLook].name}</span><button className="text-link" onClick={()=>catalog('Suits')}>View all pieces</button><span>Eight looks · Cotton Aari work</span></div></section>
   <ShawlDisplay select={select} catalog={()=>catalog('Shawls')}/>
   <VelvetKurtis select={select} catalog={()=>catalog('Kurtis')}/>
   <VelvetKurtis coats select={select} catalog={()=>catalog('Jackets')}/>
   <VelvetKurtis pherans select={select} catalog={()=>catalog('Pherans')}/>
   <BagCollection select={select} add={quickAdd} catalog={catalog}/>
   <ChapterDivider number="01" label="Our story" line="A landscape remembered in thread."/>
   <KashmirJournal onModalChange={setJournalOpen}/>
   <ChapterDivider number="02" label="The making" line="Before a shawl, there is a pair of hands."/>
   <Craftsmanship/>
   <InstagramJournal/>
  </main>}
  <SiteFooter key={luxury ? "luxury" : "main"} open={open} go={luxury ? undefined : go}/>
  <ShopPanel openLuxury={showLuxury} closePanel={closePanel} initialQuery={searchSeed} view={view} setView={next=>{if(next!=='product')previewOrigin.current=null;setView(next)}} selected={selected} sequence={sequence} select={select} category={category} setCategory={setCategory} wishlist={wishlist} toggleWish={toggleWish} cart={cart} setCart={setCart} notify={notify} go={go} message={toast}/><CommerceFeedback/><div className={'refined-toast '+(toast?'visible':'')} role="status"><Check size={15}/><span>{toast}</span></div>
 </SmoothScroll>;
}
