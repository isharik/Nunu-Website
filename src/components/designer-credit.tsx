import {useEffect,useState,type MouseEvent} from 'react';
import {ArrowUpRight} from 'lucide-react';

const designers=[{name:'Basit',url:'https://basitbashir.vercel.app/'},{name:'Sharik',url:'https://portfolio-isharik.vercel.app/'}];
export default function DesignerCredit(){
 const [active,setActive]=useState<string|null>(null);
 useEffect(()=>{if(!active)return;const outside=(event:PointerEvent)=>{if(!(event.target instanceof Element)||!event.target.closest('.designer-credit a'))setActive(null)};const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')setActive(null)};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)}},[active]);
 function follow(event:MouseEvent<HTMLAnchorElement>,name:string){if(window.matchMedia('(max-width:760px) and (hover:none)').matches&&active!==name){event.preventDefault();setActive(name)}else setActive(null)}
 return <div className="designer-credit">Website design by {designers.map((designer,index)=><span className="designer-credit-name" key={designer.name}>{index===1?' and ':''}<a href={designer.url} target="_blank" rel="noopener noreferrer" data-credit-open={active===designer.name?'true':undefined} onClick={event=>follow(event,designer.name)}>{designer.name}<span role="tooltip">View portfolio <span className="footer-credit-desktop-arrow" aria-hidden="true">↗</span><ArrowUpRight className="footer-credit-phone-arrow" size={12} strokeWidth={1.5} aria-hidden="true"/></span></a></span>)}</div>;
}
