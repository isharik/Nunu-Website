import {useEffect,useState,type MouseEvent} from 'react';
import {ArrowUpRight} from 'lucide-react';

const designers=[{name:'Basit',url:'https://basitbashir.vercel.app/'},{name:'Sharik',url:'https://portfolio-isharik.vercel.app/'}];
export default function DesignerCredit(){
 const [active,setActive]=useState<string|null>(null);
 useEffect(()=>{if(!active)return;const outside=(event:PointerEvent)=>{if(!(event.target instanceof Element)||!event.target.closest('.designer-credit a'))setActive(null)};const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')setActive(null)};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)}},[active]);
 function follow(event:MouseEvent<HTMLAnchorElement>,name:string){if(window.matchMedia('(max-width:760px) and (hover:none)').matches&&active!==name){event.preventDefault();setActive(name)}else setActive(null)}
 return <div className="designer-credit">
  <span className="credit-caption">Website design by</span>{' '}
  {designers.map(({name,url},index)=><span className="designer-credit-name" key={name}>
   {index===1?' and ':''}
   <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name}’s portfolio`}
    data-credit-open={active===name?'true':undefined} onClick={event=>follow(event,name)}>
    <span className="credit-name">{name}</span>
    <span className="credit-visit" aria-hidden="true">Visit <ArrowUpRight size={13} strokeWidth={1.8}/></span>
   </a>
  </span>)}
 </div>;
}
