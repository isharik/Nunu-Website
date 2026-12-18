import {luxuryProducts} from './luxury.ts';
import {cottonProducts} from './cotton-products.ts';
import {bagProducts} from './bag-products.ts';
export interface Product {id:string;name:string;category:string;color:string;description:string;image:string;sideImage?:string;backImage?:string;detail:string;subcategory?:string;price?:number;mrp?:number;colourOptions?:string[];}
export interface CartItem {productId:string;size:string;quantity:number;}
export const products:Product[]=[
 ...cottonProducts,
 {id:'KK-006',name:'Saffron vine jacket',category:'Jackets',color:'Burgundy',description:'A burgundy stand-collar jacket embroidered with saffron, pink and green leafy vines. The motif follows the front opening, cuffs and lower edge.',image:'/images/model-5.webp',sideImage:'/images/model-5-side.webp',backImage:'/images/model-5-back.webp',detail:'Stand collar · Embroidered cuffs'},
 ...[
  ['Stone','Stone Kani reversible shawl','The woven Kani pattern travels across muted stone and rose tones.'],
  ['Wine','Wine Kani reversible shawl','A rich wine ground carries an intricate woven border.'],
  ['Gold','Gold Kani reversible shawl','Warm gold is framed by an ornate reversible Kani pattern.'],
  ['Pink','Pink Kani reversible shawl','Bright pink tones reveal a finely worked Kani border.'],
  ['Mustard','Mustard Kani reversible shawl','Mustard and soft rose form a detailed reversible weave.'],
  ['Crimson','Crimson Kani reversible shawl','Deep crimson cloth is framed by a repeating Kani border.'],
  ['Rose','Rose Kani reversible shawl','Rose red motifs form a dense, framed reversible weave.']
 ].map(([color,name,description],i)=>({id:'KS-'+String(i+1).padStart(3,'0'),name,category:'Shawls',subcategory:'Kani reversible',color,description,image:'/images/regular-shawl-'+(i+1)+'.webp',detail:'Reversible · Polyester',mrp:1000,price:800})),
 {id:'KS-008',name:'Plain woolen reversible shawl',category:'Shawls',subcategory:'Plain woolen reversible',color:'Brown',colourOptions:['Brown','Black','Red','Pink','Blue'],description:'A soft plain woolen shawl, reversible and available in brown, black, red, pink and blue.',image:'/images/regular-shawl-8.webp',detail:'Reversible · Wool · Other colours are shown on request',mrp:3150,price:2362.5}
 ,...bagProducts
];
export const colourValue=(color:string)=>({
 'Olive':'#939268','Crimson':'#a51d4d','Midnight':'#252737','Mauve':'#a16d9a','Aqua':'#63b9c1','Peacock blue':'#097f9b','Stone':'#b2ae9a','Mustard':'#c6a122',
 'Ivory':'#e9dfc9','Navy':'#1f2b40','Rose':'#b87482','Burgundy':'#74343d','Black':'#252421','Grey':'#8a8880','Charcoal':'#51534f','Brown':'#73503e','Tan':'#a97d5d','Teal':'#2d7d78','Taupe':'#8e8075'
} as Record<string,string>)[color]||'#b0a58f';
export const money=(value:number)=>'₹'+value.toLocaleString('en-IN',{minimumFractionDigits:Number.isInteger(value)?0:2,maximumFractionDigits:2});
export const productPrice=(p:Product)=>p.price===undefined?'Price on request':money(p.price);
export const matchesSearch=(p:Product,query:string)=>{
 const text=[p.name,p.color,p.id,p.category,p.subcategory||''].join(' ').toLowerCase();
 return query.trim().toLowerCase().split(/\s+/).every(term=>text.includes(term));
};
// Keep the displayed order and filters, even when a search spans categories.
export function pieceSequence(article:Product, source:readonly Product[]=products){
 const group=source.filter(item=>item.category===article.category);
 return group.includes(article)?group:[article];
}
export const matchesCategory=(p:Product,category:string)=>category==='All pieces'||p.category===category||p.subcategory===category;
export const bagCategories=['Crewel hand bags','Leather sling bags','Leather pouches'];
export const productById=(id:string)=>products.find(p=>p.id===id)??luxuryProducts.find(p=>p.id===id);
export function selectionPrice(items:CartItem[]){
 const priced=items.every(item=>productById(item.productId)?.price!==undefined);
 return items.length&&priced?money(items.reduce((n,item)=>n+productById(item.productId)!.price!*item.quantity,0)):'Confirmed by the shop';
}
export function safeCart(value:unknown):CartItem[]{
 if(!Array.isArray(value))return [];
 return value.filter((x):x is CartItem=>!!x&&typeof x==='object'&&!!productById(x.productId)&&(['Shawls','Bags'].includes(productById(x.productId)!.category)?['One size']:['XS','S','M','L','XL']).includes(x.size)&&Number.isInteger(x.quantity)&&x.quantity>0&&x.quantity<=9);
}
export const storeConfig={
 // Set the full international number, digits only; e.g. country code followed by the shop number.
 whatsappNumber: String(import.meta.env?.VITE_WHATSAPP_NUMBER||'917006641368').replace(/\D/g,''),
 // Set the public website origin after deployment. Localhost URLs are omitted from WhatsApp messages.
 publicSiteUrl: String(import.meta.env?.VITE_PUBLIC_SITE_URL||'https://kashmirhandicraft.vercel.app'),
};
export function publicOrigin(configured=storeConfig.publicSiteUrl,current=typeof window!=='undefined'?window.location.origin:''){
 const value=configured||current;
 try{const u=new URL(value);if(!['https:','http:'].includes(u.protocol)||['localhost','127.0.0.1','::1','[::1]'].includes(u.hostname))return null;return u.origin}catch{return null}
}
export function buildOrderMessage(items:CartItem[],note='',origin:string|null=publicOrigin()){
 const rows=items.map((item,i)=>{const p=productById(item.productId);if(!p)return '';return [
 `${i+1}. ${p.name}`,`Article: ${p.id}`,`Colour: ${p.colourOptions?item.size.split(' · ')[1]:p.color}`,`Preferred size: ${item.size.split(' · ')[0]}`,`Quantity: ${item.quantity}`,...(p.price!==undefined?[`Unit price: ${productPrice(p)}`,`Line total: ${money(p.price*item.quantity)}`]:[]),
 ...(origin?[`Product: ${origin}/?article=${encodeURIComponent(p.id)}`,`Image: ${origin}${p.image}`]:[]),
 ].join('\n')}).filter(Boolean);
 return ['Hello, I would like to enquire about these pieces from Kashmir Handicrafts Pahalgam.','',...rows.flatMap(x=>[x,'']),...(note.trim()?['My note: '+note.trim(),'']:[]),'Please confirm the price, size availability and delivery details.'].join('\n').trim();
}
export function whatsappOrderUrl(number:string,message:string){const digits=number.replace(/\D/g,'');return /^\d{7,15}$/.test(digits)?`https://wa.me/${digits}?text=${encodeURIComponent(message)}`:null;}
