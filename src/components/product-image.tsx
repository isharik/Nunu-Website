import {useEffect,useRef,useState,type ImgHTMLAttributes} from 'react';
import {useBagCutout} from './bag-cutout';
export default function ProductImage({src,loading,...props}:ImgHTMLAttributes<HTMLImageElement>){
 const ref=useRef<HTMLImageElement>(null);
 const bag=typeof src==='string'&&src.startsWith('/images/bags/');
 const [near,setNear]=useState(loading!=='lazy');
 useEffect(()=>{
  if(!bag||near||!ref.current)return;
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setNear(true);observer.disconnect()}},{rootMargin:'160px'});
  observer.observe(ref.current);return()=>observer.disconnect();
 },[bag,near,src]);
 const display=useBagCutout(bag&&!near?'':src||'');
 return <img {...props} data-product-src={src} ref={ref} loading={loading} src={display||undefined}/>;
}
