import SocialMark from './social-marks';
import {ArrowRight,ArrowLeft} from 'lucide-react';
import SimilarPieces from './similar-pieces';
import ProductImage from './product-image';
import ProductPrice from './product-price';
import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {X,Heart,ShoppingBag,Search,Plus,Minus,Check,ChevronLeft,ChevronRight,Maximize2,MessageCircle,Copy,Share2,Download,SlidersHorizontal} from 'lucide-react';
import ProductGallery from './product-gallery';
import SizeGuide from './size-guide';
import CheckoutPanel from './checkout-panel';
import {QuickAdd,commerceFeedback} from './storefront-extras';
import {ContactView} from './site-footer';
import {products,collectionGroups,matchesSearch,colourValue,productById,selectionPrice,money,productPrice,bagCategories,matchesCategory,buildOrderMessage,storeConfig,whatsappOrderUrl,type Product,type CartItem} from '../shop';

export type ShopView='catalog'|'search'|'wishlist'|'bag'|'order'|'care'|'contact'|'menu'|'product'|null;
type Props={openLuxury:(id:string)=>void;closePanel:()=>void;initialQuery?:string;view:ShopView;setView:(v:ShopView)=>void;selected:number;sequence:Product[];select:(i:number,source?:Product[])=>void;category:string;setCategory:(s:string)=>void;wishlist:string[];toggleWish:(id:string)=>void;cart:CartItem[];setCart:React.Dispatch<React.SetStateAction<CartItem[]>>;notify:(s:string)=>void;go:(id:string)=>void;message:string;};
export default function ShopPanel(p:Props){
 const dialog=useRef<HTMLDialogElement>(null),returnFocus=useRef<HTMLElement|null>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const [phone,setPhone]=useState(()=>window.matchMedia('(max-width: 760px)').matches);
 useEffect(()=>{
   const query=window.matchMedia('(max-width: 760px)');
   const update=()=>setPhone(query.matches);
   query.addEventListener('change',update);
   return ()=>query.removeEventListener('change',update);
 },[]);
 const [closing,setClosing]=useState(false);
 const [filtersOpen,setFiltersOpen]=useState(false);
 const isCatalog=p.view==='catalog'||p.view==='search'||p.view==='wishlist';
 useLayoutEffect(()=>{
   if(!p.view)setFiltersOpen(false);
   if(p.view!=='product')setClosing(false);
 },[p.view]);

 const [query,setQuery]=useState(''),[colour,setColour]=useState('All colours'),[sort,setSort]=useState('Collection order');
 const catalogPosition=useRef<{view:ShopView;top:number;focus:HTMLElement|null}|null>(null);
 const selectFromPanel=(index:number)=>{
   catalogPosition.current={view:p.view,top:dialog.current?.scrollTop||0,focus:document.activeElement as HTMLElement};
   p.select(index,p.view==='bag'?undefined:items);
 };
 const lastView=useRef(p.view),filterView=useRef(p.view);
 useLayoutEffect(()=>{
   const previous=lastView.current;lastView.current=p.view;
   const saved=catalogPosition.current;
   if(previous==='product'&&saved&&p.view===saved.view){
     if(dialog.current)dialog.current.scrollTop=saved.top;
     requestAnimationFrame(()=>{if(dialog.current)dialog.current.scrollTop=saved.top;if(saved.focus?.isConnected)saved.focus.focus({preventScroll:true})});
   }
 },[p.view]);
 const close=()=>{
   if(closing)return;
   if(phone){p.closePanel();return}
   setClosing(true);
   timer.current=setTimeout(()=>{
     p.closePanel();
     setClosing(false);
   },180);
 };

 useLayoutEffect(()=>{const d=dialog.current;if(p.view){if(!d?.open){returnFocus.current=document.activeElement as HTMLElement;d?.showModal()}document.body.style.overflow='hidden'}else{d?.close();document.body.style.overflow='';returnFocus.current?.focus({preventScroll:true})}return()=>{document.body.style.overflow=''}},[!!p.view]);
 useLayoutEffect(()=>{const previous=filterView.current;filterView.current=p.view;if(p.view==='product'||(previous==='product'&&catalogPosition.current?.view===p.view))return;
 if(dialog.current)dialog.current.scrollTop=0;
 if(phone&&p.view==='search')dialog.current?.querySelector<HTMLInputElement>('input[type=search]')?.focus({preventScroll:true});
 setQuery(p.view==='search'?(p.initialQuery||''):'');setColour('All colours');setSort('Collection order')},[p.view,p.initialQuery]);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 useLayoutEffect(() => {
   if (p.view==='product' && phone) {
     dialog.current?.scrollTo({top:0,behavior:'instant'});
   }
 }, [p.view,p.selected,phone]);
 const title=p.view==='product'?products[p.selected].name:p.view==='bag'?'Your selection':p.view==='order'?'Your WhatsApp enquiry':p.view==='wishlist'?'Saved pieces':p.view==='care'?'How can we help?':p.view==='menu'?'The collection':p.view==='search'?'Find a piece':'The collection';
 const items=products.filter(x=>(p.view!=='wishlist'||p.wishlist.includes(x.id))&&matchesCategory(x,p.category)&&(colour==='All colours'||x.color===colour)&&matchesSearch(x,query)).sort((a,b)=>sort==='Name A–Z'?a.name.localeCompare(b.name):a.id.localeCompare(b.id));
 const position=p.sequence.indexOf(products[p.selected]);
 const navigateTo=(item?:Product)=>item?()=>p.select(products.indexOf(item),p.sequence):undefined;
 const previous=navigateTo(p.sequence[position-1]);
 const next=navigateTo(p.sequence[position+1]);
 const addQuick=(article:typeof products[number],size:string)=>{p.setCart(previous=>{const exists=previous.some(item=>item.productId===article.id&&item.size===size);return exists?previous.map(item=>item.productId===article.id&&item.size===size?{...item,quantity:Math.min(9,item.quantity+1)}:item):[...previous,{productId:article.id,size,quantity:1}]});commerceFeedback('bag',article);p.notify('Added to your selection')};
 const count=p.cart.reduce((n,x)=>n+x.quantity,0);
 const changeQty=(id:string,size:string,delta:number)=>p.setCart(prev=>prev.map(x=>x.productId===id&&x.size===size?{...x,quantity:Math.max(1,Math.min(9,x.quantity+delta))}:x));
 const remove=(id:string,size:string)=>{p.setCart(prev=>prev.filter(x=>x.productId!==id||x.size!==size));p.notify('Piece removed from your selection')};
 const filterCount=Number(p.category!=='All pieces')+Number(colour!=='All colours')+Number(sort!=='Collection order');
 const allPieces=p.view==='catalog'&&p.category==='All pieces';
 const renderGrid=(pieces:Product[])=><div className={`shop-grid ${p.view==='wishlist'?'saved-grid':''}`}>{pieces.map(article=><article className="shop-card has-quick-add" data-category={article.category} data-studio={article.image.startsWith('/images/dec23/')?'white':undefined} key={article.id}><div className="shop-card-image"><button onClick={()=>article.id.startsWith('LX-')?p.openLuxury(article.id):selectFromPanel(products.indexOf(article))} aria-label={`View ${article.name}`}><ProductImage src={article.image} alt={article.name} width="340" height="510" loading="lazy"/></button><button className={'control-button card-save '+(p.wishlist.includes(article.id)?'is-saved':'')} aria-label={`${p.wishlist.includes(article.id)?'Unsave':'Save'} ${article.name}`} aria-pressed={p.wishlist.includes(article.id)} onClick={()=>p.toggleWish(article.id)}><Heart size={18} fill={p.wishlist.includes(article.id)?'currentColor':'none'}/></button></div><QuickAdd article={article} add={size=>addQuick(article,size)}/><div className="shop-card-info"><button onClick={()=>article.id.startsWith('LX-')?p.openLuxury(article.id):selectFromPanel(products.indexOf(article))}><span>{article.name}</span><small>{article.color}</small><ProductPrice product={article}/></button><button className="control-button" aria-label={`View ${article.name}`} onClick={()=>article.id.startsWith('LX-')?p.openLuxury(article.id):selectFromPanel(products.indexOf(article))}><Plus size={18}/></button></div></article>)}</div>;
 const drawer=p.view==='bag'||p.view==='menu';
 return <dialog data-lenis-prevent="" ref={dialog} aria-labelledby="shop-panel-title" className={`shop-modal ${p.view==='bag'?'selection-drawer':''} ${isCatalog?'catalog-panel':''} ${phone&&isCatalog?'phone-catalog':''} ${drawer?'shop-drawer':''} ${p.view==='product'?'product-modal '+(products[p.selected].category==='Bags'?'bag-product-modal':products[p.selected].category==='Shawls'?'shawl-product-modal':''):''} ${p.view==='order'?'order-modal':''} ${p.view==='contact'||p.view==='care'?'support-modal':p.view==='search'?'search-panel':''} ${closing?'is-closing':''}`} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current)close()}}>
  <div className="shop-modal-frame">
   <div className="shop-modal-header">{p.view==='bag'?<>
    <div className="bag-heading-copy">
     <span>Kashmir Handicrafts · Pahalgam</span>
     <h2 id="shop-panel-title">Your bag <small>{count} {count===1?'piece':'pieces'}</small></h2>
    </div>
   </>:isCatalog ? <div className="catalog-title"><h2 id="shop-panel-title">{p.view==='catalog'?p.category:title}</h2>{!allPieces&&<span>{items.length} {items.length===1?'piece':'pieces'}</span>}</div> : phone && p.view==='product' ? <div className="phone-articles" role="group" aria-label="Browse other products">
     <button aria-label="Previous article" disabled={!previous} onClick={previous}><ChevronLeft size={18}/></button>
     <span>Piece {position+1} of {p.sequence.length}</span>
     <button aria-label="Next article" disabled={!next} onClick={next}><ChevronRight size={18}/></button>
    </div> : <span className="panel-kicker">{p.view==='contact'||p.view==='care'?'Kashmir Handicrafts':'Kashmir · The collection'}</span>}<button autoFocus className="control-button" aria-label="Close panel" onClick={close}><X size={20}/></button></div>
   <div className="shop-modal-body" key={p.view==='product'?`product-${p.selected}`:p.view}>
    {p.view==='product'?<ProductDetail suggest={item=>p.select(products.indexOf(item),p.sequence.includes(item)?p.sequence:undefined)} phone={phone} key={products[p.selected].id} index={p.selected} previous={previous} next={next} saved={p.wishlist.includes(products[p.selected].id)} toggleWish={p.toggleWish} add={(size,quantity)=>{const id=products[p.selected].id;commerceFeedback('bag',products[p.selected]);p.setCart(prev=>{const exists=prev.some(x=>x.productId===id&&x.size===size);return exists?prev.map(x=>x.productId===id&&x.size===size?{...x,quantity:Math.min(9,x.quantity+quantity)}:x):[...prev,{productId:id,size,quantity}]});p.notify('Added to your selection');p.setView('bag')}}/>
    :p.view==='menu'?<><h2 id="shop-panel-title">The collection</h2><div className="mobile-collection-menu">{['All pieces','Suits','Shawls','Jackets','Kurtis','Pherans','Our Kashmir','Craftsmanship'].map(x=><button key={x} onClick={()=>{if(x==='Shawls'||x==='Our Kashmir'||x==='Craftsmanship'){p.setView(null);p.go(x==='Shawls'?'shawls':x==='Craftsmanship'?'craftsmanship':'kashmir')}else{p.setCategory(x);p.setView('catalog')}}}>{x}<Plus size={18}/></button>)}</div><button className="quiet-button" onClick={()=>p.setView('care')}>Customer care</button></>
    :p.view==='bag'?<>{p.cart.length===0?<EmptyState kind="bag" action={()=>{p.setCategory('All pieces');p.setView('catalog')}}/>:<><div className="cart-list">{p.cart.map(item=>{const article=productById(item.productId)!;return <article className="cart-row" key={item.productId+item.size}><button className="cart-image" aria-label={'View '+article.name} onClick={()=>article.id.startsWith('LX-')?p.openLuxury(article.id):selectFromPanel(products.indexOf(article))}><ProductImage src={article.image} alt={article.name} width="170" height="255"/></button><div className="cart-row-content"><span className="product-article">{article.id}</span><button className="cart-name" onClick={()=>article.id.startsWith('LX-')?p.openLuxury(article.id):selectFromPanel(products.indexOf(article))}>{article.name}</button><span className="cart-variant">{item.size.split(' · ')[1]??article.color}{item.size.split(' · ')[0]==='One size'?'':item.size==='Custom'?' · Custom size':' · Size '+item.size.split(' · ')[0]}</span><span className="cart-price">{article.price===undefined?productPrice(article):money(article.price*item.quantity)}{item.quantity>1&&article.price!==undefined&&<small>{productPrice(article)} each</small>}</span><div className="cart-row-actions"><Quantity value={item.quantity} change={delta=>changeQty(item.productId,item.size,delta)}/><button className="remove-button" aria-label={`Remove ${article.name}, size ${item.size}`} onClick={()=>remove(item.productId,item.size)}>Remove</button></div></div></article>})}</div><div className="cart-footer"><div aria-live="polite"><span>Subtotal</span><strong>{selectionPrice(p.cart)}</strong></div><p>We’ll confirm availability and shipping before you pay.</p><button className="shop-button full" onClick={()=>p.setView('order')}><SocialMark brand="whatsapp"/>Order on WhatsApp<ArrowRight size={18}/></button><button className="quiet-button" onClick={()=>{p.setCategory('All pieces');p.setView('catalog')}}><ArrowLeft size={14}/>Continue browsing</button></div></>}</>
    :p.view==='order'?<CheckoutPanel items={p.cart} notify={p.notify} back={()=>p.setView('bag')}/>
    :p.view==='contact'||p.view==='care'?<ContactView care={p.view==='care'}/>
    :<>{p.view==='wishlist'&&!p.wishlist.length?<EmptyState kind="wishlist" action={()=>{p.setCategory('All pieces');p.setView('catalog')}}/>:<><div className="shop-filters"><label className="shop-search"><Search size={18}/><span className="sr-only">Search articles</span><input autoFocus={p.view==='search'&&!phone} value={query} onChange={e=>setQuery(e.target.value)} type="search" enterKeyHint="search" onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur()}} placeholder={phone?'Search':'Search pieces'}/></label>
    <button className="catalog-filter-toggle" aria-label="Filters" aria-expanded={filtersOpen} aria-controls="catalog-filters" onClick={()=>setFiltersOpen(value=>!value)}><SlidersHorizontal size={16}/>Filters{filterCount>0&&<span>{filterCount}</span>}</button>
    <div id="catalog-filters" hidden={!filtersOpen} className="filter-selects"><label><span>Category</span><select value={p.category} onChange={e=>p.setCategory(e.target.value)}>{['All pieces','Suits','Shawls','Jackets','Kurtis','Pherans','Bags','Cotton suits with Aari work','Duhardar woolen','Duhardar fine wool',...bagCategories].map(x=><option key={x}>{x}</option>)}</select></label><label><span>Colour</span><select value={colour} onChange={e=>setColour(e.target.value)}>{['All colours',...new Set(products.map(p=>p.color))].map(x=><option key={x}>{x}</option>)}</select></label><label><span>Sort by</span><select value={sort} onChange={e=>setSort(e.target.value)}><option>Collection order</option><option>Name A–Z</option></select></label></div></div>
    {phone&&p.view==='search'&&!query.trim()&&!filterCount&&!filtersOpen&&<div className="search-ideas"><h3>Browse by category</h3>{['Suits','Shawls','Pherans','Kurtis','Jackets','Bags'].map(name=><button key={name} onClick={()=>setQuery(name)}>{name}</button>)}</div>}
    {items.length?(allPieces ? collectionGroups(items).map(({category,title,pieces})=>(
      <section key={category} className="catalog-section" aria-labelledby={`catalog-${category}`}>
       <h3 id={`catalog-${category}`}>{title}</h3>
       {renderGrid(pieces)}
      </section>
     )) : renderGrid(items)):<div className="no-results"><SlidersHorizontal size={24}/><h3>No pieces found</h3><p>Try another colour or a shorter search.</p><button className="quiet-button" onClick={()=>{setQuery('');setColour('All colours');p.setCategory('All pieces')}}>Clear filters</button></div>}</>}</>}
   </div>
   {p.message&&<div className="panel-feedback" role="status"><Check size={14}/><span>{p.message}</span></div>}
  </div>
 </dialog>
}

function Quantity({value,change}:{value:number;change:(n:number)=>void}){return <div className="quantity-control" role="group" aria-label="Quantity"><button aria-label="Decrease quantity" disabled={value<=1} onClick={()=>change(-1)}><Minus size={14}/></button><span aria-live="polite">{value}</span><button aria-label="Increase quantity" disabled={value>=9} onClick={()=>change(1)}><Plus size={14}/></button></div>}
function EmptyState({kind,action}:{kind:'bag'|'wishlist';action:()=>void}){return <div className="shop-empty"><div className="empty-icon">{kind==='bag'?<ShoppingBag size={30} strokeWidth={1}/>:<Heart size={30} strokeWidth={1}/>}</div><h3>{kind==='bag'?'Your selection starts here.':'Save something beautiful.'}</h3><p>{kind==='bag'?'Choose a piece, select a size, and we’ll take it from there.':'Tap the heart on a piece to keep it here.'}</p><button className="shop-button" onClick={action}>See the collection</button></div>}
function ProductDetail({suggest,phone,index,previous,next,saved,toggleWish,add}:{suggest:(item:Product)=>void;phone:boolean;index:number;previous?:()=>void;next?:()=>void;saved:boolean;toggleWish:(id:string)=>void;add:(size:string,qty:number)=>void}){
 const article=products[index], [selectedColour,setSelectedColour]=useState(article.color), [size,setSize]=useState(['Shawls','Bags'].includes(article.category)?'One size':''),[qty,setQty]=useState(1),[error,setError]=useState('');
 const sizePanel=useRef<HTMLDetailsElement>(null);
 const sizeControls=<>{!['Shawls','Bags'].includes(article.category)&&<SizeGuide category={article.category} onChoose={value=>{setSize(value);setError('')}}/>}<fieldset className="size-picker" aria-label="Choose your size">{!phone&&<legend>Choose your size <span>We’ll confirm the fit with you</span></legend>}<div>{(['Shawls','Bags'].includes(article.category)?['One size']:['XS','S','M','L','XL']).map(s=><button key={s} aria-pressed={size===s} onClick={()=>{setSize(s);setError('')}}>{s}</button>)}</div>{error&&<p className="field-error" role="alert">{error}</p>}</fieldset></>;
 const submit = () => {
   if (size) return add(article.colourOptions?size+' · '+selectedColour:size, qty);
   setError('Choose a preferred size to continue.');
   if (sizePanel.current) {
     sizePanel.current.open=true;
     requestAnimationFrame(()=>sizePanel.current?.scrollIntoView({block:'center',behavior:'instant'}));
   }
 };
 return <div className="refined-product" data-shawl={article.category==='Shawls'?article.id:undefined} data-category={article.category}><ProductGallery name={article.name} front={article.image} garment={article.garmentImage} side={article.sideImage} back={article.backImage} previous={previous} next={next}/><div className="refined-product-copy"><div className="article-line"><span>{article.category} / {article.id}</span><button className={'control-button '+(saved?'is-saved':'')} aria-label={saved?'Remove from saved pieces':'Save this piece'} aria-pressed={saved} onClick={()=>toggleWish(article.id)}><Heart size={19} fill={saved?'currentColor':'none'}/></button></div><h2 id="shop-panel-title">{article.name}</h2><div className="product-availability"><ProductPrice product={article}/><span>Personal ordering</span></div>{!phone&&<p className="refined-description">{article.description}</p>}<div className="colour-line"><span>{article.category==='Bags' || (phone && article.category==='Shawls') ? 'One size' : 'Colour'}</span><span><i style={{background:colourValue(selectedColour)}}/>{selectedColour}</span></div>{article.colourOptions&&<fieldset className="product-colours"><legend>Available colours</legend>{article.colourOptions.map(color=><button key={color} aria-pressed={selectedColour===color} onClick={()=>setSelectedColour(color)}><i style={{background:colourValue(color)}}/>{color}</button>)}</fieldset>}{!phone&&article.category!=='Bags'&&sizeControls}<div className="purchase-row"><Quantity value={qty} change={delta=>setQty(v=>Math.max(1,Math.min(9,v+delta)))}/><button className="shop-button" onClick={submit}><ShoppingBag size={17}/>Add to bag</button></div>{!phone&&<p className="ordering-hint"><MessageCircle size={15}/>Complete your enquiry on WhatsApp.</p>}<div className="product-accordions">
   {phone && !['Shawls','Bags'].includes(article.category) && <details ref={sizePanel} className="phone-size"
      onToggle={e=>{if(e.currentTarget.open)e.currentTarget.scrollIntoView({block:'nearest',behavior:'instant'})}}>
     <summary>Choose your size <span>{size}</span><Plus size={17}/></summary>
     {sizeControls}
   </details>}
   <details>
     <summary>Details & materials<Plus size={15}/></summary>
     {article.category==='Bags' ? <p>{article.description} {article.detail}. Please confirm dimensions with the shop.</p> : phone ? <>
       <p>{article.description}</p>
       <p>{article.detail}{!['Shawls','Bags'].includes(article.category) && ' · Fabric and measurements confirmed by the shop.'}</p>
     </> : <p>{article.detail}. Fabric composition, exact measurements and availability are confirmed personally by the shop.</p>}
   </details><details><summary>About these images<Plus size={15}/></summary><p>The studio gallery is generated from the supplied product photographs. Side and back angles infer details that were not visible in those references. Colours and fine embroidery need confirmation with the shop.</p></details><details><summary>Delivery & ordering<Plus size={15}/></summary><p>Add your chosen pieces to the bag and prepare a WhatsApp enquiry. The shop confirms availability, delivery and payment with you before the order is final.</p></details></div>
 <SimilarPieces item={article} pool={products} choose={suggest}/>
 </div></div>
}
