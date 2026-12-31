import {decemberProducts} from './december-products.ts';
import {luxuryProducts} from './luxury.ts';
import {cottonProducts} from './cotton-products.ts';
import {bagProducts} from './bag-products.ts';
export interface Product {id:string;name:string;category:string;color:string;description:string;image:string;garmentImage?:string;sideImage?:string;backImage?:string;detail:string;subcategory?:string;price?:number;mrp?:number;colourOptions?:string[];}
export interface CartItem {productId:string;size:string;quantity:number;}
export const products:Product[]=[
 ...cottonProducts,
 ...[
  ['Bottle green','Orange and crimson'],
  ['Navy','Rust and coral'],
  ['Taupe','Red and pink'],
  ['Burgundy','Mint and lavender'],
  ['Lilac','Orange and red']
 ].map(([color,thread],i)=>({
  id:'SC-00'+(i+1),name:color+' Aari short coat',category:'Jackets',subcategory:'Short coats',color,
  description:thread+' Chinar leaves follow curling stems across a woollen coat with a stand collar and covered buttons.',
  detail:'Wool · Aari embroidery on front and back',mrp:2500,price:2000,
  image:'/images/short-coat-'+(i+1)+'.webp',garmentImage:'/images/short-coat-'+(i+1)+'-only.webp'
 })),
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
 ,{id:'VK-001',name:'Mustard long velvet kurti',category:'Kurtis',color:'Mustard',description:'Coral flowers and teal leaves fan out from the split neckline on mustard velvet.',detail:'Velvet · Embroidered neckline, cuffs and hem',image:'/images/kurti-mustard.webp',garmentImage:'/images/kurti-mustard-only.webp',mrp:1200,price:1000},
 {id:'VK-002',name:'Forest green long velvet kurti',category:'Kurtis',color:'Forest green',description:'Silver and mint vines frame the neckline, finishing in a cluster of Chinar leaves.',detail:'Velvet · Embroidered neckline, cuffs and hem',image:'/images/kurti-forest.webp',garmentImage:'/images/kurti-forest-only.webp',mrp:1200,price:1000},
 ...bagProducts,
 ...decemberProducts
];
const collectionTitles = new Map([
 ['Suits','Florals in motion'],
 ['Shawls','Shawls & wraps'],
 ['Kurtis','Long velvet kurtis'],
 ['Jackets','Short coats'],
 ['Pherans','Kashmiri pherans'],
 ['Bags','The bag collection']
]);

// Preserve the chosen sort within each section and include any new categories last.
export function collectionGroups(items:readonly Product[]){
 const groups=new Map<string,Product[]>();
 for(const category of collectionTitles.keys()) groups.set(category,[]);
 for(const item of items){
  if(!groups.has(item.category)) groups.set(item.category,[]);
  groups.get(item.category)!.push(item);
 }
 return Array.from(groups,([category,pieces])=>({
  category,title:collectionTitles.get(category)??category,pieces
 })).filter(group=>group.pieces.length);
}
export const colourValue=(color:string)=>({
 'Fuchsia':'#d6007f','Emerald':'#006846','Royal blue':'#1757b8','Sand':'#c8a05a','Silver grey':'#aaa9a2','Saffron':'#dea807','Coral':'#ef543c','Cobalt':'#155391','Sage':'#a5b295','Mint':'#6bd2a4','Bottle green':'#133425','Lilac':'#9b9cd3','Forest green':'#143624','Olive':'#939268','Crimson':'#a51d4d','Midnight':'#252737','Mauve':'#a16d9a','Aqua':'#63b9c1','Peacock blue':'#097f9b','Stone':'#b2ae9a','Mustard':'#c6a122',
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
 return value.filter((x):x is CartItem=>{
  if(!x || typeof x.size!=='string'||!Number.isInteger(x.quantity)||x.quantity<1||x.quantity>9)return false;
  const product=productById(x.productId);
  if(!product)return false;
  const [size,colour,...extra]=x.size.split(' · ');
  if(extra.length || (colour!==undefined&&!product.colourOptions?.includes(colour)))return false;
  return (['Shawls','Bags'].includes(product.category)?['One size']:['XS','S','M','L','XL']).includes(size);
 });
}
export const storeConfig={
 // Set the full international number, digits only; e.g. country code followed by the shop number.
 whatsappNumber: String(import.meta.env?.VITE_WHATSAPP_NUMBER||'917006641368').replace(/\D/g,''),
 // Set the public website origin after deployment. Localhost URLs are omitted from WhatsApp messages.
 publicSiteUrl: String(import.meta.env?.VITE_PUBLIC_SITE_URL||'https://kashmirhandicraft.vercel.app'),
};
export function publicOrigin(configured=String(import.meta.env?.VITE_PUBLIC_SITE_URL||''),current=typeof window!=='undefined'?window.location.origin:''){
 for(const value of [configured,current,storeConfig.publicSiteUrl]){
  try{const u=new URL(value);if(['https:','http:'].includes(u.protocol)&&!['localhost','127.0.0.1','::1','[::1]'].includes(u.hostname))return u.origin}catch{}
 }
 return null;
}

export function productSection(p:Product){
 const section=collectionTitles.get(p.category)??p.category;
 return (p.id.startsWith('LX-')?'The Luxury Edit':'Main collection')+' / '+section+(p.subcategory?' / '+p.subcategory:'');
}
export function buildOrderMessage(items:CartItem[],note='',origin:string|null=publicOrigin()){
 const rows=items.map((item,i)=>{const p=productById(item.productId);if(!p)return '';return [
 `${i+1}. ${p.name}`,`Section: ${productSection(p)}`,`Article: ${p.id}`,`Colour: ${item.size.split(' · ')[1]??p.color}`,`Preferred size: ${item.size.split(' · ')[0]}`,`Quantity: ${item.quantity}`,...(p.price!==undefined?[`Unit price: ${productPrice(p)}`,`Line total: ${money(p.price*item.quantity)}`]:[]),
 ...(origin?[`Product: ${origin}/?article=${encodeURIComponent(p.id)}`,`Image: ${origin}${p.image}`]:[]),
 ].join('\n')}).filter(Boolean);
 return ['Hello, I would like to enquire about these pieces from Kashmir Handicrafts Pahalgam.','',...rows.flatMap(x=>[x,'']),...(note.trim()?['My note: '+note.trim(),'']:[]),'Please confirm the price, size availability and delivery details.'].join('\n').trim();
}
export function whatsappOrderUrl(number:string,message:string){const digits=number.replace(/\D/g,'');return /^\d{7,15}$/.test(digits)?`https://wa.me/${digits}?text=${encodeURIComponent(message)}`:null;}
