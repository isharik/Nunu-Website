import {useEffect,useRef,useState,type ImgHTMLAttributes} from 'react';
const empty='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/%3E';
export function productThumbnail(src:string){
 return /^\/images\/(?:bags\/|cotton-suits\/|model-5(?:-|\.)|shawl-(?:ivory|navy|red)(?:-|\.))/.test(src)?src.replace('/images/','/images/thumbs/'):null;
}
export default function ProductImage({src,loading='lazy',className='',onLoad,onError,sizes,...props}:ImgHTMLAttributes<HTMLImageElement>){
 const ref=useRef<HTMLImageElement>(null);
 const [ready,setReady]=useState<string|null>(null),[failed,setFailed]=useState(false),[thumbnailFailed,setThumbnailFailed]=useState(false);
 useEffect(()=>{setFailed(false);setThumbnailFailed(false);const img=ref.current;if(img?.complete&&img.naturalWidth)setReady(src||'')},[src]);
 const thumb=src?productThumbnail(src):null;
 return <img {...props} ref={ref} data-product-src={src}
  data-image-ready={ready===src?'true':'false'} data-image-failed={failed?'true':undefined}
  className={'progressive-product-image '+className} loading={loading} decoding="async"
  src={failed?empty:src||empty} srcSet={!failed&&!thumbnailFailed&&thumb?thumb+' 480w, '+src+' 900w':undefined}
  sizes={sizes||'(max-width:760px) 44vw, 340px'}
  onLoad={e=>{const img=e.currentTarget;img.decode().catch(()=>{}).then(()=>{if(img.isConnected)setReady(src||'')});onLoad?.(e)}}
  onError={e=>{if(thumb&&!thumbnailFailed&&e.currentTarget.currentSrc.includes('/thumbs/')){setThumbnailFailed(true);return}setFailed(true);onError?.(e)}}/>;
}
