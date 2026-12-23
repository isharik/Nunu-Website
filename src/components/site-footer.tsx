import SocialMark from './social-marks';
import {useInView} from 'framer-motion';
import {useRef,useState} from 'react';
import {storeConfig} from '../shop';
import './site-footer.css';
import {ChevronDown,ArrowUpRight,ArrowUp,ArrowRight,MessageCircle,Plus,Mail,Phone,MapPin} from 'lucide-react';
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
function PaisleyThread(){
 const motif=useRef<SVGSVGElement>(null);
 const visible=useInView(motif,{once:true,amount:0.35});
 return <svg ref={motif} className="valley-thread" data-visible={visible} viewBox="0 0 240 180" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
  <path pathLength="1" d="M5 175C87 158 18 66 97 29C144 7 202 29 191 63C184 86 149 76 161 57C166 49 176 54 173 60C159 36 123 61 130 100C142 163 68 182 5 175Z"/>
  <path pathLength="1" d="M27 169C89 143 32 68 104 36C137 21 180 32 182 52M150 43C104 55 130 107 117 131C103 156 66 165 27 169"/>
  <path pathLength="1" d="M49 159C125 122 57 94 111 48M78 137Q85 113 67 100Q60 121 78 137M91 116Q115 108 111 84Q89 95 91 116M88 91Q92 75 81 68Q74 81 88 91M11 156C39 134 18 70 63 37Q86 19 96 5M103 167C169 145 122 90 201 88Q223 87 233 72"/>
  <path d="M18 165C70 129 16 68 93 23M61 170Q136 159 136 108" strokeDasharray="1 5" strokeWidth="2"/>
 </svg>
}

export default function SiteFooter({open,go,luxury}:{luxury:boolean;open:(view:ShopView)=>void;go:(id:string)=>void}){
 const [expanded,setExpanded]=useState<string[]>([]);
 function groupHeading(title:string){
  const active=expanded.includes(title);
  return <h3><span>{title}</span><button className="valley-toggle" aria-expanded={active}
    onClick={()=>setExpanded(groups=>groups.includes(title)?groups.filter(group=>group!==title):[...groups,title])}>{title}<ChevronDown size={18} aria-hidden="true"/></button></h3>
 }
 return <footer id="footer" className={luxury?'valley-footer edit-footer':'valley-footer'}>
  {luxury?<section className="edit-service">
   <div aria-hidden="true" className="edit-flower">
    <svg viewBox="-24 -24 48 48" fill="none" stroke="currentColor" strokeWidth="1.2">
     {Array.from({length:8},(_,i)=><path key={i} transform={'rotate('+i*45+')'} d="M0 -5 C-6 -10 -4 -16 0 -21 C4 -16 6 -10 0 -5Z M0 -8V-14"/>)}
     <circle r="2.5" fill="currentColor"/>
    </svg>
   </div>
   <span>Kashmir Handicrafts · Pahalgam</span>
   <h2>The <em>Luxury</em> Edit</h2>
   <p>Ask our team about the weave, colours or availability of a piece.</p>
   <button className="edit-help" aria-haspopup="dialog" onClick={()=>open('contact')}>
    Contact &amp; help <ArrowRight size={17} strokeWidth={1.6} aria-hidden="true"/>
   </button>
  </section>:<>

  <div className="valley-signature">
   <PaisleyThread/><PaisleyThread/>
   <span>Pahalgam · Kashmir</span>
   <InkHeadline as="h2" by="word" trigger="inView" duration={2400} stagger={300} ease="linear" className="footer-ink-title">Kashmir Handicrafts</InkHeadline>
  </div>
  <div className="valley-directory">
   <section>
    <h3>From Pahalgam</h3>
    <p>Main Market, Pahalgam<br/>Jammu &amp; Kashmir, India</p>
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
    <div className="valley-socials" role="group" aria-label="Connect with Kashmir Handicrafts">
     <a href="https://www.instagram.com/kashmirhandicrafts_/" target="_blank" rel="noopener noreferrer" aria-label="Kashmir Handicrafts on Instagram"><SocialMark brand="instagram"/></a>
     <a href={chat} target="_blank" rel="noopener noreferrer" aria-label="Chat with Kashmir Handicrafts on WhatsApp"><SocialMark brand="whatsapp"/></a>
     {contactDetails.email?<a href={'mailto:'+contactDetails.email} aria-label="Email Kashmir Handicrafts"><Mail size={18}/></a>:<span className="footer-social-pending" role="img" aria-label="Email address coming soon" title="Email address coming soon"><Mail size={18}/></span>}
    </div>
   </nav>
  </div>
  </>}
  <button className="valley-top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top <span aria-hidden="true"><ArrowUp size={16}/><ArrowUp size={16}/></span></button>
  <div className="valley-colophon">
   <span>© {new Date().getFullYear()} Kashmir Handicrafts</span>
   <DesignerCredit/>
   <a href="/image-credits.html" target="_blank" rel="noopener noreferrer">Image credits</a>
  </div>
 </footer>
}
