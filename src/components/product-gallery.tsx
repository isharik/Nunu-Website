import {useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Maximize2,Minus,ImageOff} from 'lucide-react';
type View='front'|'side'|'back';
type Props={name:string;front:string;side?:string;back?:string;previous?:()=>void;next?:()=>void;};
export default function ProductGallery({name,front,side,back,previous,next}:Props){
 const [view,setView]=useState<View>('front'),[zoom,setZoom]=useState(false),[loaded,setLoaded]=useState(''),[failed,setFailed]=useState('');
 const start=useRef<number|null>(null);
 const views:View[]=['front',...(side?['side' as const]:[]),...(back?['back' as const]:[])];const sources={front,side,back},src=sources[view]||front;
 const choose=(v:View)=>{setView(v);setZoom(false)};
 return <div className={'refined-gallery product-angle-gallery '+(zoom?'zoomed':'')} role="group" aria-label={`${name} gallery`} tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();const index=views.indexOf(view);choose(views[Math.max(0,Math.min(views.length-1,index+(e.key==='ArrowRight'?1:-1)))]!)}}}>
  <div className="gallery-main" onPointerDown={e=>{start.current=e.clientX}} onPointerUp={e=>{if(start.current!==null&&!zoom){const delta=e.clientX-start.current;const index=views.indexOf(view);if(Math.abs(delta)>60)choose(views[Math.max(0,Math.min(views.length-1,index+(delta<0?1:-1)))]!)}start.current=null}} onPointerCancel={()=>{start.current=null}}>
   {failed===src?<div className="gallery-unavailable"><ImageOff size={24}/><span>This view is unavailable.</span></div>:<img key={src} src={src} alt={`${name}, ${view} view`} width="850" height="1275" onLoad={()=>setLoaded(src)} onError={()=>setFailed(src)} className={loaded===src?'angle-loaded':'angle-loading'}/>}
   <button className="control-button gallery-zoom" aria-label={zoom?'Reduce image':'Enlarge image'} aria-pressed={zoom} disabled={failed===src} onClick={()=>setZoom(!zoom)}>{zoom?<Minus size={18}/>:<Maximize2 size={18}/>}</button>
   <span className="gallery-caption">{view[0].toUpperCase()+view.slice(1)} view</span>
  </div>
  <div className="angle-gallery-footer"><div className="angle-thumbnails" role="group" aria-label="Choose a product view">{views.map(v=><button key={v} aria-label={`${v[0].toUpperCase()+v.slice(1)} view`} aria-pressed={view===v} onClick={()=>choose(v)}><img src={sources[v]} alt="" width="56" height="84" loading="lazy"/><span>{v}</span></button>)}</div>{(previous||next)&&<div className="angle-product-navigation"><button className="control-button" aria-label="Previous article" disabled={!previous} onClick={previous}><ChevronLeft size={18}/></button><button className="control-button" aria-label="Next article" disabled={!next} onClick={next}><ChevronRight size={18}/></button></div>}</div>
 </div>
}
