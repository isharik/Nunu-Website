import CollectionStripe from './collection-stripe';
import PheranGallery from './pheran-gallery';
import {ArrowRight,ArrowUpRight} from 'lucide-react';
import {products,productPrice,money} from '../shop';
import ProductImage from './product-image';
import './velvet-kurtis.css';



export default function VelvetKurtis({select,catalog,coats=false,pherans=false}:{coats?:boolean;pherans?:boolean;select:(index:number)=>void;catalog:()=>void}){
 if(pherans)return <PheranGallery select={select} catalog={catalog}/>;
 const items=products.filter(p=>p.category===(coats?'Jackets':'Kurtis'));
 const id=coats?'short-coats':'kurtis';
 return <section id={id} className="velvet" aria-labelledby={id+'-title'}>
  <CollectionStripe id={coats?"short-coats-title":"kurtis-title"} title={coats?"Short coats":"Long velvet kurtis"} label={coats?"Aari embroidery":"Embroidered velvet"}/>
  {items.slice(0,4).map(p=><button key={p.id} onClick={()=>select(products.indexOf(p))} aria-label={'View '+p.name}>
   <ProductImage src={p.image} alt={p.name} width="1024" height="1536" sizes="(max-width:700px) 46vw, 340px"/>
   <span>{p.color} <ArrowUpRight size={17}/></span>
   <strong>{productPrice(p)}</strong> {p.mrp&&<del>MRP {money(p.mrp)}</del>}
  </button>)}
  <div className="garment-action">
   <button type="button" onClick={catalog}>View all {coats?'short coats':'kurtis'} <ArrowRight size={17}/></button>
  </div>
 </section>
}
