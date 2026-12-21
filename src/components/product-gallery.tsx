import {productThumbnail} from '../lib/image-variants.mjs';
import ProductImage from './product-image';
import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Minus,Plus,RotateCcw,ImageOff} from 'lucide-react';
type View='garment'|'front'|'side'|'back';
type Props={name:string;front:string;garment?:string;side?:string;back?:string;previous?:()=>void;next?:()=>void;};
export default function ProductGallery({name,front,garment,side,back,previous,next}:Props){
 const [view,setView]=useState<View>('front'),[zoom,setZoom]=useState(1),[pan,setPan]=useState({x:0,y:0}),[loaded,setLoaded]=useState(''),[failed,setFailed]=useState('');
 const main=useRef<HTMLDivElement>(null);
 const current=useRef({zoom,pan});current.current={zoom,pan};
 const pinching=useRef(false);
 useEffect(()=>{
  const el=main.current;if(!el)return;
  const luxuryGesture=front.startsWith('/images/luxury/');
  const clamp=(n:number,max:number)=>Math.max(-max,Math.min(max,n));
  const apply=(value:number,x:number,y:number,base=current.current)=>{
   const z=Math.max(1,Math.min(3,value)),r=el.getBoundingClientRect();
   setZoom(z);
   setPan({x:clamp(x-(x-base.pan.x)*z/base.zoom,r.width*(z-1)/2),y:clamp(y-(y-base.pan.y)*z/base.zoom,r.height*(z-1)/2)});
  };
  let start:{distance:number;zoom:number;pan:{x:number;y:number};x:number;y:number}|null=null;
  const touchStart=(e:TouchEvent)=>{
   if(e.touches.length!==2)return;
   if(luxuryGesture&&e.cancelable)e.preventDefault();
   const [a,b]=Array.from(e.touches),r=el.getBoundingClientRect();
   pinching.current=true;drag.current=null;
   start={distance:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),...current.current,x:(a.clientX+b.clientX)/2-r.left-r.width/2,y:(a.clientY+b.clientY)/2-r.top-r.height/2};
  };
  const touchMove=(e:TouchEvent)=>{
   if(!start||e.touches.length!==2)return;
   if(e.cancelable)e.preventDefault();
   const [a,b]=Array.from(e.touches);
   apply(start.zoom*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/Math.max(1,start.distance),start.x,start.y,start);
  };
  const touchEnd=()=>{start=null;pinching.current=false;drag.current=null};
  const wheel=(e:WheelEvent)=>{
   if(!matchMedia('(pointer:fine)').matches|| (e.target as Element).closest('button'))return;
   e.preventDefault();e.stopPropagation();
   const r=el.getBoundingClientRect(),delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?r.height:1);
   apply(current.current.zoom*Math.exp(-delta*.002),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);
  };
  el.addEventListener('wheel',wheel,{passive:false});
  el.addEventListener('touchstart',touchStart,{passive:false});
  el.addEventListener('touchmove',touchMove,{passive:false});
  el.addEventListener('touchend',touchEnd);el.addEventListener('touchcancel',touchEnd);
  return()=>{el.removeEventListener('wheel',wheel);el.removeEventListener('touchstart',touchStart);el.removeEventListener('touchmove',touchMove);el.removeEventListener('touchend',touchEnd);el.removeEventListener('touchcancel',touchEnd)};
 },[]);
 const drag=useRef<{x:number;y:number;px:number;py:number}|null>(null);
 const views:View[]=['front',...(garment?['garment' as const]:[]),...(side?['side' as const]:[]),...(back?['back' as const]:[])];const sources={front,garment,side,back},src=sources[view]||front;
 useEffect(()=>{if(loaded!==front)return;for(const source of [side,back,garment && productThumbnail(garment)]){if(!source)continue;const image=new Image();image.fetchPriority='low';image.src=source;image.decode?.().catch(()=>{})}},[front,side,back,garment,loaded]);
 const choose=(v:View)=>{setView(v);setZoom(1);setPan({x:0,y:0})};
 const step=(delta:number)=>choose(views[(views.indexOf(view)+delta+views.length)%views.length]);
 const changeZoom=(value:number)=>{setZoom(Math.max(1,Math.min(3,value)));setPan({x:0,y:0})};
 const display=src;
 const luxury=src.startsWith('/images/luxury/');
 const [detail,setDetail]=useState(false);
 useEffect(()=>{if(luxury&&zoom>1)setDetail(true)},[luxury,zoom]);
 const hd=src.replace(/(model-\d|shawl-(ivory|navy|red))\.webp$/,'$1-hd.webp');
 return <div className={'refined-gallery product-angle-gallery '+(views.length===1?'single-view ':'')+(zoom>1?'zoomed':'')} role="group" aria-label={`${name} gallery`} tabIndex={0} onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}if(e.key==='+'||e.key==='='){e.preventDefault();changeZoom(zoom+.5)}if(e.key==='-'){e.preventDefault();changeZoom(zoom-.5)}}}>
  <div ref={main} className="gallery-main" style={{touchAction:luxury?'none':undefined,cursor:zoom>1?'grab':undefined}} onDoubleClick={()=>changeZoom(zoom>1?1:2)} onPointerDown={e=>{if((e.target as HTMLElement).closest('button')||(e.pointerType==='touch'&&e.clientX<=28&&zoom===1&&window.matchMedia('(max-width:760px)').matches))return;drag.current={x:e.clientX,y:e.clientY,px:pan.x,py:pan.y};if(zoom>1)e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(pinching.current||!drag.current||zoom<=1)return;const r=e.currentTarget.getBoundingClientRect(),limitX=r.width*(zoom-1)/2,limitY=r.height*(zoom-1)/2;setPan({x:Math.max(-limitX,Math.min(limitX,drag.current.px+e.clientX-drag.current.x)),y:Math.max(-limitY,Math.min(limitY,drag.current.py+e.clientY-drag.current.y))})}} onPointerUp={e=>{if(!pinching.current&&drag.current&&zoom===1){const delta=e.clientX-drag.current.x;if(Math.abs(delta)>60)step(delta<0?1:-1)}drag.current=null}} onPointerCancel={()=>{drag.current=null}}>
   {failed===src?<div className="gallery-unavailable"><ImageOff size={24}/><span>This view is unavailable.</span></div>:<img key={src} src={src.startsWith('/images/bags/')?(display||undefined):(zoom>1?hd:src)} alt={`${name}, ${view} view`} width="1024" height="1536" fetchPriority="high" draggable={false} onLoad={()=>setLoaded(src)} onError={e=>{if(e.currentTarget.src.endsWith('-hd.webp')){e.currentTarget.src=src;return}setFailed(src)}} className={(display&&loaded===src)?'angle-loaded':'angle-loading'} style={{transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom})`}}/>}
   {luxury&&detail&&<LuxuryZoomImage src={src} transform={`translate(${pan.x}px,${pan.y}px) scale(${zoom})`} />}
   {views.length>1&&<><button className="gallery-view-arrow view-previous" aria-label="Previous product view" onClick={()=>step(-1)}><ChevronLeft size={22}/></button><button className="gallery-view-arrow view-next" aria-label="Next product view" onClick={()=>step(1)}><ChevronRight size={22}/></button></>}
   <span className="gallery-gesture-hint"><span>Scroll to zoom</span><span>Pinch to zoom</span></span>
   <span className="gallery-caption">{view[0].toUpperCase()+view.slice(1)} view{zoom>1?' · Drag to explore':''}</span>
  </div>
  <div className="angle-gallery-footer"><div className="angle-thumbnails" role="group" aria-label="Choose a product view">{views.map(v=><button key={v} aria-label={`${v[0].toUpperCase()+v.slice(1)} view`} aria-pressed={view===v} onClick={()=>choose(v)}><ProductImage src={sources[v]} sizes="56px" alt="" width="56" height="84" loading="lazy"/><span>{garment&&v==='front'?'Model':v}</span></button>)}</div>{(previous||next)&&<div className="angle-product-navigation" aria-label="Browse other products"><button aria-label="Previous article" disabled={!previous} onClick={previous}><ChevronLeft size={16}/><span>Previous piece</span></button><button aria-label="Next article" disabled={!next} onClick={next}><span>Next piece</span><ChevronRight size={16}/></button></div>}</div>
 </div>;
}

function LuxuryZoomImage({src,transform}:{src:string;transform:string}){
 const canvas=useRef<HTMLCanvasElement>(null);
 const [ready,setReady]=useState('');
 useEffect(()=>{
   let cancelled=false;
   const images=Array.from({length:6},(_,i)=>{
     const image=new Image();
     image.decoding='async';image.fetchPriority='high';
     image.src=src.replace('/luxury/','/luxury/zoom/').replace('.webp','-'+i+'.webp');
     return image;
   });
   Promise.all(images.map(image=>image.decode())).then(()=>{
     if(cancelled||!canvas.current)return;
     // Draw offscreen first so a partially loaded shawl is never displayed.
     const full=document.createElement('canvas');full.width=1024;full.height=1536;
     const context=full.getContext('2d');if(!context)return;
     images.forEach((image,i)=>context.drawImage(image,(i%2)*512,Math.floor(i/2)*512,512,512));
     const target=canvas.current.getContext('2d');if(!target)return;
     target.drawImage(full,0,0);setReady(src);
   }).catch(()=>{/* Keep the complete preview visible if detail cannot load. */});
   return()=>{cancelled=true};
 },[src]);
 return <canvas ref={canvas} width={1024} height={1536} className="lx-zoom-image" aria-hidden="true"
   data-ready={ready===src} style={{transform,visibility:ready===src?'visible':'hidden'}}/>;
}
