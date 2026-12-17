import ProductImage from './product-image';
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {products,bagCategories,type Product} from '../shop';
import ProductPrice from './product-price';
import {QuickAdd} from './storefront-extras';
export default function BagCollection({select,add,catalog}:{select:(i:number)=>void;add:(p:Product,size:string)=>void;catalog:(c:string)=>void}){
 const [category,setCategory]=useState('All bags');
 const items=products.filter(p=>p.category==='Bags'&&(category==='All bags'||p.subcategory===category));
 return <section id="bags" className="bag-collection">
  <header className="bag-introduction">
    <div className="bag-heading"><span className="eyebrow">Kashmir, carried with you</span><h2>The bag collection<span>.</span></h2></div>
    <div className="bag-introduction-copy"><p>Aari florals on leather. Crewel work on cloth.<br/>Everyday pieces with a little of the valley.</p><button className="text-link" onClick={()=>catalog('Bags')}>Explore all bags<ArrowUpRight size={17}/></button></div>
  </header>
  <div className="bag-browse-bar"><span className="bag-browse-label">Find your everyday piece</span>
    <div className="bag-category-tabs" role="group" aria-label="Bag categories">{['All bags',...bagCategories].map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
  </div>
  <div className="bag-collection-grid">{items.slice(0,8).map(p=><article key={p.id} className="bag-tile has-quick-add"><div className="bag-tile-image"><button onClick={()=>select(products.indexOf(p))} aria-label={'View '+p.name}><ProductImage src={p.image} alt={p.name} width="960" height="1200" loading="lazy" decoding="async"/></button><QuickAdd article={p} add={size=>add(p,size)}/></div><button className="bag-tile-copy" onClick={()=>select(products.indexOf(p))}><small>{p.subcategory}</small><h3>{p.name}</h3><span><ProductPrice product={p}/><ArrowUpRight size={15}/></span></button></article>)}</div>{items.length>8&&<button className="shop-button bag-view-all" onClick={()=>catalog(category==='All bags'?'Bags':category)}>View all bags<ArrowUpRight size={17}/></button>}
 </section>;
}
