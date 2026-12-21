import {useState} from 'react';
import {storeConfig} from '../shop';
import './site-footer.css';
import {ArrowUpRight,ArrowUp,MessageCircle,Plus,Mail,Phone,MapPin} from 'lucide-react';
import InkHeadline from './ui/ink-headline';
import DesignerCredit from './designer-credit';

import type {ShopView} from './shop-panel';

export const contactDetails={email:String(import.meta.env.VITE_CONTACT_EMAIL||'').trim(),phone:String(import.meta.env.VITE_CONTACT_PHONE||'').trim()};
const chat='https://wa.me/'+storeConfig.whatsappNumber;
export function ContactView({care=false}:{care?:boolean}){
 const topics=[
  ['Choosing a size','Select your usual size on the product page. For help with measurements, send the article code and your preferred fit to the shop.'],
  ['Delivery & returns','Share your delivery postcode with the shop for shipping costs, timing and return terms before ordering.'],
  ['Order support','Send your order details in the same WhatsApp conversation to check availability or ask about dispatch.'],
  ['Product photography','Studio images are generated from garment photographs. Ask for a current photo to check colour and embroidery.'],
  ['Privacy','Your bag and saved pieces stay in this browser. You can review the enquiry in WhatsApp before sending it.']
 ];
 return <section className="shop-support">
  <h2 id="shop-panel-title">{care?'Customer care':'Contact & help'}</h2>
  <p>Ask about a piece, check your order or plan a visit.</p>
  <a className="support-chat" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Chat on WhatsApp<ArrowUpRight size={17}/></a>
  {contactDetails.phone&&<a href={'tel:'+contactDetails.phone.replace(/[^+\d]/g,'')}><Phone size={16}/>{contactDetails.phone}</a>}
  {contactDetails.email&&<a href={'mailto:'+contactDetails.email}><Mail size={16}/>{contactDetails.email}</a>}
  <div><MapPin size={16}/>Pahalgam, Jammu &amp; Kashmir</div>
  {topics.map(([name,body])=><details key={name} name="help-topic"><summary>{name}<Plus size={16}/></summary><p>{body}</p></details>)}
 </section>
}
export default function SiteFooter({open,go}:{open:(view:ShopView)=>void;go:(id:string)=>void}){
 const [expanded,setExpanded]=useState<string[]>([]);
 function groupHeading(title:string){
  const active=expanded.includes(title);
  return <h3><span>{title}</span><button className="valley-toggle" aria-expanded={active}
    onClick={()=>setExpanded(groups=>groups.includes(title)?groups.filter(group=>group!==title):[...groups,title])}>{title}<span aria-hidden="true">{active?'−':'+'}</span></button></h3>
 }
 return <footer id="footer" className="valley-footer">
  <div className="valley-signature">
   <span>Pahalgam · Kashmir</span>
   <InkHeadline as="h2" by="word" trigger="inView" duration={2400} stagger={300} ease="linear" className="footer-ink-title">Kashmir Handicrafts</InkHeadline>
  </div>
  <div className="valley-directory">
   <section>
    <h3>From Pahalgam</h3>
    <p>Jammu &amp; Kashmir, India</p>
    <a className="valley-chat" href={chat} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={16}/></a>
   </section>
   <nav aria-label="Discover Kashmir">
    {groupHeading('Discover')}
    <button onClick={()=>go('kashmir')}>Our Kashmir</button>
    <button onClick={()=>go('craftsmanship')}>Craftsmanship</button>
   </nav>
   <nav aria-label="Customer care">
    {groupHeading('Customer care')}
    <button onClick={()=>open('contact')}>Contact &amp; help</button>
    <button onClick={()=>open('care')}>Orders, delivery &amp; returns</button>
   </nav>
  </div>
  <button className="valley-top" onClick={()=>go('home')}>Back to top <ArrowUp size={16}/></button>
  <div className="valley-colophon">
   <span>© {new Date().getFullYear()} Kashmir Handicrafts</span>
   <DesignerCredit/>
   <a href="/image-credits.html" target="_blank" rel="noopener noreferrer">Image credits</a>
  </div>
 </footer>
}
