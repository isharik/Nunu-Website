import {useState} from 'react';
import {storeConfig} from '../shop';
import './site-footer.css';
import {ArrowUpRight,ArrowUp,Heart,ShoppingBag,Mail,Phone,MapPin} from 'lucide-react';
import InkHeadline from './ui/ink-headline';
import DesignerCredit from './designer-credit';

import type {ShopView} from './shop-panel';

export const contactDetails={email:String(import.meta.env.VITE_CONTACT_EMAIL||'').trim(),phone:String(import.meta.env.VITE_CONTACT_PHONE||'').trim()};
export function ContactView(){return <div className="contact-page"><span className="eyebrow">Pahalgam · Kashmir</span><h2 id="shop-panel-title">A conversation<br/>starts here.</h2><p>For a piece you love, a question about fit, or a visit to the shop.</p><div className="contact-methods"><div><Mail size={20} strokeWidth={1.2}/><span><small>Email us</small>{contactDetails.email?<a href={'mailto:'+contactDetails.email}>{contactDetails.email}<ArrowUpRight size={16}/></a>:<strong>Email address to be added</strong>}</span></div><div><Phone size={20} strokeWidth={1.2}/><span><small>Call the shop</small>{contactDetails.phone?<a href={'tel:'+contactDetails.phone.replace(/[^+\d]/g,'')}>{contactDetails.phone}<ArrowUpRight size={16}/></a>:<strong>Phone number to be added</strong>}</span></div><div><MapPin size={20} strokeWidth={1.2}/><span><small>Find us</small><strong>Pahalgam, Jammu & Kashmir</strong></span></div></div><p className="contact-footnote">Kashmir Handicrafts · Pahalgam</p></div>}
export default function SiteFooter({open,catalog,go}:{open:(view:ShopView)=>void;catalog:(category?:string)=>void;go:(id:string)=>void}){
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
  <div className="valley-shortcuts">
   <button onClick={()=>open('wishlist')}><Heart size={16} strokeWidth={1.5}/>Saved pieces</button>
   <button onClick={()=>open('bag')}><ShoppingBag size={16} strokeWidth={1.5}/>Shopping bag</button>
  </div>
  <div className="valley-directory">
   <section>
    <h3>Visit the shop</h3>
    <p>Pahalgam, Jammu &amp; Kashmir</p>
    {contactDetails.phone&&<a href={'tel:'+contactDetails.phone.replace(/[^+\d]/g,'')}>{contactDetails.phone}</a>}
    {contactDetails.email&&<a href={'mailto:'+contactDetails.email}>{contactDetails.email}</a>}
    <a className="valley-chat" href={'https://wa.me/'+storeConfig.whatsappNumber} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={16}/></a>
   </section>
   <nav aria-label="Shop collections">
    {groupHeading('Shop')}
    <button onClick={()=>catalog('Suits')}>Suits</button>
    <button onClick={()=>catalog('Shawls')}>Shawls &amp; wraps</button>
    <button onClick={()=>catalog('Kurtis')}>Velvet kurtis</button>
    <button onClick={()=>catalog('Jackets')}>Short coats</button>
    <button onClick={()=>catalog('Bags')}>Bags</button>
   </nav>
   <nav aria-label="Discover Kashmir">
    {groupHeading('Discover')}
    <button onClick={()=>go('kashmir')}>Our Kashmir</button>
    <button onClick={()=>go('craftsmanship')}>Craftsmanship</button>
    <button className="valley-saved" onClick={()=>open('wishlist')}>Saved pieces</button>
   </nav>
   <nav aria-label="Customer care">
    {groupHeading('Customer care')}
    <button onClick={()=>open('contact')}>Contact us</button>
    <button onClick={()=>open('care')}>Delivery &amp; returns</button>
    <button onClick={()=>open('care')}>Sizes &amp; fit</button>
    <button onClick={()=>open('care')}>Privacy &amp; care</button>
   </nav>
   <button className="valley-top" aria-label="Back to the beginning" onClick={()=>go('home')}><ArrowUp size={19} strokeWidth={1.5}/></button>
  </div>
  <div className="valley-colophon">
   <span>© {new Date().getFullYear()} Kashmir Handicrafts</span>
   <DesignerCredit/>
   <a href="/image-credits.html" target="_blank" rel="noopener noreferrer">Image credits</a>
  </div>
 </footer>
}
