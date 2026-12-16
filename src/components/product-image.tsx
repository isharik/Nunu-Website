import {useImageLoading} from './use-image-loading';
import {useEffect,useState,type ImgHTMLAttributes} from 'react';
import {productThumbnail} from '../lib/image-variants.mjs';
const empty='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/%3E';
// Source assignment is deferred by the shared observer; native eager loading then starts it immediately.
export default function ProductImage({src,loading='lazy',className='',onLoad,onError,sizes,fetchPriority,...props}:ImgHTMLAttributes<HTMLImageElement>){
 const {ref,load,priority}=useImageLoading(loading==='eager');
 const [ready,setReady]=useState<string|null>(null),[failed,setFailed]=useState(false),[thumbnailFailed,setThumbnailFailed]=useState(false);
 useEffect(()=>{setFailed(false);setThumbnailFailed(false);const img=ref.current;if(load&&img?.complete&&img.naturalWidth&&img.currentSrc!==empty)setReady(src||'')},[src,load]);
 const thumb=src?productThumbnail(src):null;
 return <img {...props} ref={ref} data-product-src={src}
  data-image-ready={load&&ready===src?'true':'false'} data-image-failed={failed?'true':undefined}
  className={'progressive-product-image '+className} loading="eager" decoding="async" fetchPriority={fetchPriority==='high'?'high':priority}
  src={!load||failed?empty:src||empty} srcSet={load&&!failed&&!thumbnailFailed&&thumb?thumb+' 480w, '+src+' 900w':undefined}
  sizes={sizes||'(max-width:760px) 44vw, 340px'}
  onLoad={e=>{if(!load||failed)return;const img=e.currentTarget;img.decode().catch(()=>{}).then(()=>{if(img.isConnected)setReady(src||'')});onLoad?.(e)}}
  onError={e=>{if(!load)return;if(thumb&&!thumbnailFailed&&e.currentTarget.currentSrc.includes('/thumbs/')){setThumbnailFailed(true);return}setFailed(true);onError?.(e)}}/>;
}
