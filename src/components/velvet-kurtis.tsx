import {ArrowRight,ArrowUpRight} from 'lucide-react';
import {products,productPrice,money} from '../shop';
import ProductImage from './product-image';
import './velvet-kurtis.css';



export default function VelvetKurtis({select,catalog,coats=false,pherans=false}:{coats?:boolean;pherans?:boolean;select:(index:number)=>void;catalog:()=>void}){
 const items=products.filter(p=>p.category===(pherans?'Pherans':coats?'Jackets':'Kurtis'));
 const shown=pherans?items.slice(0,4):items;
 const id=pherans?'pherans':coats?'short-coats':'kurtis';
 return <section id={id} className="velvet" aria-labelledby={id+'-title'}>
  <header>
   <span className="eyebrow">Kashmir · Embroidery</span>
   <h2 id={id+'-title'}>{pherans?'Kashmiri pherans':coats?'Short coats':'Long velvet kurtis'}</h2>
   <button onClick={catalog}>View all {pherans?'pherans':coats?'short coats':'kurtis'} <ArrowRight size={17}/></button>
  </header>
  {shown.map(p=><button key={p.id} onClick={()=>select(products.indexOf(p))} aria-label={'View '+p.name}>
   <ProductImage src={p.image} alt={p.name} width="1024" height="1536" sizes="(max-width:700px) 46vw, 340px"/>
   <span>{p.color} <ArrowUpRight size={17}/></span>
   <strong>{productPrice(p)}</strong> {p.mrp&&<del>MRP {money(p.mrp)}</del>}
  </button>)}
 </section>
}
