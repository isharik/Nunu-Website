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
function ChinarLeaf(){
 const motif=useRef<SVGSVGElement>(null);
 const visible=useInView(motif,{once:true,amount:0.35});
 return <svg ref={motif} className="valley-leaf" data-visible={visible} viewBox="0 0 120 132" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
  <g transform="rotate(18 60 66)">
   <path pathLength="1" d="M59 94Q47 88 25 101L29 90L15 89Q24 80 31 78Q21 66 7 61L16 58L3 42L24 46L22 37Q39 44 43 57Q46 43 31 22L46 27L46 16L52 20L61 2L68 21L77 14L75 29L89 24Q76 45 78 56Q86 42 99 36L98 46L117 40L105 58L114 62Q96 66 89 78Q100 81 105 90L90 89L94 101Q73 89 59 94Z"/>
   <path pathLength="1" d="M53 127Q64 114 59 94Q56 68 61 13M59 94Q46 69 13 49M59 94Q75 68 108 49M59 94Q43 85 24 87M59 94Q79 85 96 87"/>
   <path pathLength="1" strokeWidth="1" d="M58 69Q54 49 39 30M58 64Q64 49 81 33M59 45L51 30M60 41L69 31M39 71L20 62M39 71L30 49M80 71L99 62M80 71L91 50M48 90L34 95M71 90L84 95"/>
  </g>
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
   <ChinarLeaf/><ChinarLeaf/>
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
