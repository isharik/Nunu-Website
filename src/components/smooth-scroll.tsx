import {useEffect,type ReactNode} from 'react';
import {ReactLenis,useLenis} from 'lenis/react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';
const options={autoRaf:true,lerp:.09,smoothWheel:true,anchors:true};
function Sync({locked}:{locked:boolean}){
 const lenis=useLenis(()=>ScrollTrigger.update());
 useEffect(()=>{if(!lenis||!window.location.hash)return;let cancelled=false;let timer:ReturnType<typeof setTimeout>;document.fonts.ready.then(()=>{timer=setTimeout(()=>{if(cancelled)return;const target=document.getElementById(decodeURIComponent(window.location.hash.slice(1)));if(target){ScrollTrigger.refresh();lenis.scrollTo(target,{immediate:true})}},600)});return()=>{cancelled=true;clearTimeout(timer)}},[lenis]);
 useEffect(()=>{if(!lenis)return;if(locked)lenis.stop();else lenis.start();return()=>{lenis.start()}},[lenis,locked]);
 return null;
}
export default function SmoothScroll({children,locked}:{children:ReactNode;locked:boolean}){return <ReactLenis root options={options}><Sync locked={locked}/>{children}</ReactLenis>}
