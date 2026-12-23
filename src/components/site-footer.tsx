import {brandInitials} from './brand-mark';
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
function ChinarBackdrop(){
 const field=useRef<HTMLDivElement>(null);
 const visible=useInView(field,{once:true,amount:0.1});
 return <div className="valley-canopy" ref={field} data-visible={visible} aria-hidden="true">
  {['left','middle','right'].map(side=>
   <svg className={'valley-leaf leaf-'+side} key={side} viewBox="-120 0 240 260" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
    {[1,-1].map(direction=><g key={direction} transform={'scale('+direction+' 1)'}>
     <path fill="currentColor" fillOpacity=".17" strokeWidth=".72" d="M0 5Q4 25 16 44L19 34Q21 54 26 61Q32 60 43 44C40 65 23 94 33 109Q46 104 55 77L58 88Q72 85 81 62L82 76Q95 77 117 61Q108 79 94 90L106 89Q85 100 83 112L96 115C81 117 60 125 53 137Q63 145 79 139L76 145Q85 148 106 143Q94 154 81 157L89 164Q75 161 64 169L70 180C43 165 22 191 0 185"/>
     <path strokeWidth=".83" d="M0 185Q8 117 1 22M0 185C18 141 65 102 106 72M0 185Q39 152 94 148"/>
     <path strokeWidth=".48" d="M4 133Q7 97 36 58M4 102Q5 79 19 57M3 76L12 45M8 111L9 89M17 91L30 77M25 77L27 65M18 153Q18 127 28 111M34 134Q39 127 55 90M48 120Q66 99 78 76M62 107L96 96M44 124Q59 115 81 115M32 138Q41 132 53 132M67 102L74 87M81 92L88 78M24 169Q35 153 54 144M16 175Q38 172 57 175M41 161Q58 158 74 160M62 154L78 153"/>
     <path strokeWidth=".32" opacity=".75" d="M3 165L13 130M6 163L30 144M11 169L34 153M27 174L44 178M50 162L63 166M53 155L67 146M38 158L51 149M38 135L49 136M55 116L68 110M66 103L84 98M79 94L86 88M32 132L37 114M45 117L49 100M56 105L62 91M66 91L70 83M11 104L25 91M7 122L25 98M13 99L16 78M7 95L17 76M3 64L7 50"/>
    </g>)}
    <path strokeWidth="1.35" d="M0 185Q-4 225 18 253"/>
   </svg>
  )}
 </div>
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

  <ChinarBackdrop/>
  <div className="valley-signature">
   <span>Pahalgam · Kashmir</span>
   <InkHeadline initialMarks={brandInitials} as="h2" by="word" trigger="inView" duration={2400} stagger={300} ease="linear" className="footer-ink-title">Kashmir Handicrafts</InkHeadline>
  </div>
  <div className="valley-directory">
   <section>
    <h3>From Pahalgam</h3>
    <p>Main Market, Pahalgam<br/>Jammu &amp; Kashmir, India</p>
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
