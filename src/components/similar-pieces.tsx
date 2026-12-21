import {money,type Product} from '../shop';
import ProductImage from './product-image';

export default function SimilarPieces({item,pool,choose}:{item:Product;pool:readonly Product[];choose:(piece:Product)=>void}){
 const matches=pool.filter(p=>p.id!==item.id&&p.category===item.category);
 const score=(p:Product)=>Number(p.subcategory===item.subcategory)*2+Number(p.color===item.color);
 const suggestions=matches.sort((a,b)=>score(b)-score(a)).slice(0,3);
 if(!suggestions.length)return null;
 return <section className="similar-pieces" aria-label="Similar pieces">
  <h3>You may also like</h3>
  <div>{suggestions.map(p=><button key={p.id} onClick={()=>choose(p)}>
   <ProductImage src={p.image} sizes="140px" width="140" height="168" alt=""/>
   <span>{p.category==='Coats'?p.color:p.name}</span>
   {p.price!=null&&<strong>{money(p.price)}</strong>}
  </button>)}</div>
 </section>
}
