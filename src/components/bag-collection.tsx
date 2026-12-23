import ProductImage from './product-image';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ShoppingBag,Plus} from 'lucide-react';
import {products,bagCategories,type Product} from '../shop';
import ProductPrice from './product-price';
const categories=['All bags',...bagCategories];
const featured = ['BG-001','BG-002','BG-006','BG-017','BG-022','BG-026','BG-029','BG-032'];
const shortLabels:Record<string,string> = {'Crewel hand bags':'Crewel bags','Leather sling bags':'Slings','Leather pouches':'Pouches'};
export default function BagCollection({select,add,catalog}:{select:(i:number,source:Product[])=>void;add:(p:Product,size:string)=>void;catalog:(c:string)=>void}){
 const gallery=useRef<HTMLDivElement>(null);
 const [category,setCategory]=useState('All bags');
 const [shown,setShown]=useState(category);
 const [visited,setVisited]=useState([category]);

 // Decode the incoming panel behind the visible one. A later tap supersedes this request.
 useEffect(()=>{
  if(category===shown)return;
  const panel=gallery.current?.querySelector<HTMLElement>('[data-pending="true"]');
  if(!panel)return;
  panel.scrollLeft=0;
  let current=true;
  const reveal=()=>{if(current)setShown(category)};
  const fallback=window.setTimeout(reveal,1200);
  const images=Array.from(panel.querySelectorAll('img'));
  Promise.allSettled(images.map(img=>img.decode?.())).then(reveal);
  return ()=>{current=false;window.clearTimeout(fallback)};
 },[category,shown]);

 const showCategory=category!=='All bags'&&products.filter(p=>p.subcategory===category).length>8;
 return <section id="bags" className="bag-collection" aria-labelledby="bag-title">
  <header className="bag-introduction">
    <div className="bag-heading"><span className="eyebrow">Kashmir, carried with you</span><h2 id="bag-title">The bag collection</h2></div>
  </header>
  <div className="bag-browse-bar">
    <div className="bag-category-tabs" role="group" aria-label="Bag categories">
     <span aria-hidden="true" className="bag-indicator" style={{transform:'translateX('+100*categories.indexOf(category)+'%)'}}/>
     {categories.map(c=>
      <button key={c} aria-pressed={category===c} onClick={()=>{setVisited(old=>old.includes(c)?old:[...old,c]);setCategory(c)}}>{shortLabels[c]??c}</button>
     )}
    </div>
  </div>
  <div className="bag-panels" ref={gallery} aria-busy={shown!==category}>
   {visited.map(name=>{
    const items=products.filter(p=>p.category==='Bags'&&(name==='All bags'||p.subcategory===name));
    const preview=name==='All bags'?items.filter(p=>featured.includes(p.id)):items.slice(0,8);
    return <div key={name} data-lenis-prevent-horizontal="" className="bag-collection-grid"
     data-pending={name===category&&name!==shown} inert={name!==shown} aria-label={name} role="group">
   {preview.map(p=><article key={p.id} className="bag-tile">
    <button className="bag-tile-image" onClick={()=>select(products.indexOf(p),items)} aria-label={'View '+p.name}>
     <ProductImage src={p.image} alt={p.name} width="960" height="1200" loading={name==="All bags"&&visited.length===1?"lazy":"eager"} decoding="async"/>
    </button>
    <button className="bag-tile-copy" onClick={()=>select(products.indexOf(p),items)}>
     <h3>{p.name}</h3><ProductPrice product={p}/>
    </button>
    <button className="bag-add" aria-label={'Quick add '+p.name} title="Add to bag" onClick={()=>add(p,'One size')}>
     <ShoppingBag size={18} strokeWidth={1.6}/><Plus size={10} strokeWidth={2}/>
    </button>
   </article>)}
    </div>
   })}
  </div>
  <button className="bag-view-all" onClick={()=>catalog(showCategory?category:'Bags')}>
   {showCategory?'View all '+category.toLowerCase():'View all bags'}<ArrowUpRight size={17}/>
  </button>
 </section>;
}
