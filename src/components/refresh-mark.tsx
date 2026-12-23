import {useEffect, useState} from 'react';
import {createPortal} from 'react-dom';
import BrandMark from './brand-mark';

export default function RefreshMark({luxury=false,onStart}:{luxury?:boolean;onStart:()=>void}){
 const [pending,setPending]=useState(false);
 useEffect(()=>{
  if(!pending)return;
  // Let the medallion paint, then return home without restarting the mobile app.
  const frame=requestAnimationFrame(()=>{
   window.scrollTo({top:0,behavior:'instant'});
   window.dispatchEvent(new Event('kh-home-refresh'));
  });
  const timer=window.setTimeout(()=>setPending(false),1100);
  return ()=>{cancelAnimationFrame(frame);window.clearTimeout(timer)};
 },[pending]);
 return <><a href={luxury?'?collection=luxury':'#home'} className={luxury?'lx-refresh':'heritage-nav-brand'}
  aria-label={luxury?'Refresh the Luxury Edit':'Refresh Kashmir Handicrafts home'}
  onClick={event=>{
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   if(pending)return;
   onStart();
   const url=new URL(window.location.href);
   url.hash='';
   url.search=luxury?'?collection=luxury':'';
   history.replaceState(history.state?.phoneBoundary?{phoneBoundary:true}:{},'',url);
   if(window.matchMedia('(max-width:760px), (pointer:coarse)').matches)setPending(true);
   else window.location.reload();
  }}><BrandMark/></a>
  {pending&&createPortal(<Medallion/>,document.body)}
 </>;
}

// Mount once per document, including browser reloads and logo clicks.
export function BrandIntro(){
 const [visible,setVisible]=useState(true);
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Count the intro from its first frame, even on a busy mobile startup.
  let timer:number;
  const frame=requestAnimationFrame(()=>{
   timer=window.setTimeout(()=>setVisible(false),reduced?500:1250);
  });
  return ()=>{cancelAnimationFrame(frame);window.clearTimeout(timer)};
 },[]);
 return visible?<Medallion/>:null;
}

function Medallion(){
 return <div className="kh-refresh" role="status" aria-label="Loading Kashmir Handicrafts">
   <div className="kh-medallion">
    <svg className="kh-thread" viewBox="0 0 144 144" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
     <circle cx="72" cy="72" r="54" strokeDasharray="1 4" opacity=".55"/>
     <circle cx="72" cy="72" r="61" opacity=".2"/>
     <g className="kh-loop">
      {Array.from({length:16},(_,i)=><path key={i} transform={`rotate(${i*22.5} 72 72)`} d="M60.1 12.17Q72 3.5 83.9 12.17Q72 19 60.1 12.17Z" opacity={.2+.8*i/15}/>)}
      <path d="M11 72A61 61 0 0 1 72 11" strokeWidth="1.6"/>
      <path d="M69 11Q76 5 83 12Q76 17 69 11" fill="currentColor"/>
     </g>
    </svg>
    <BrandMark/>
   </div>
 </div>;
}
