import {useEffect,useState} from 'react';
const cache=new Map<string,Promise<string>>();
/** Build a display mask from the connected studio backdrop, preserving the product pixels. */
// Seed locations identify enclosed strap openings in the supplied studio photos.
// Coordinates are measured on a 440 x 550 preview, before display cropping.
const openings:Record<string,[number,number][]>={
 '002':[[200,100],[210,165]],'003':[[350,150]],
 '004':[[57,211],[54,280],[390,320]],'005':[[370,140]],
 '006':[[88,150]],'007':[[345,145]],'008':[[104,151]],
 '014':[[80,140]],'015':[[384,178]],'016':[[295,175]],
 '017':[[345,165]],'019':[[245,164]]
};
export function cutout(src:string){
 if(!cache.has(src))cache.set(src,new Promise((resolve)=>{
  const image=new Image();
  image.onload=()=>{
   const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
   const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return resolve(src);
   ctx.drawImage(image,0,0);
   try{
    const frame=ctx.getImageData(0,0,canvas.width,canvas.height),d=frame.data,w=canvas.width,h=canvas.height;
    const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let tail=0;
    const light=(i:number)=>d[i*4]>200&&d[i*4+1]>188&&d[i*4+2]>168&&d[i*4]-d[i*4+2]<65;
    const add=(i:number)=>{if(!seen[i]&&light(i)){seen[i]=1;queue[tail++]=i}};
    for(let x=0;x<w;x++){add(x);add((h-1)*w+x)}
    for(let y=0;y<h;y++){add(y*w);add(y*w+w-1)}
    const id=src.match(/bag-(\d+)\.webp/)?.[1]||'';
    for(const [x,y] of openings[id]||[]){
     // Find the nearest backdrop pixel inside the measured opening.
     const px=Math.round(x*w/440),py=Math.round(y*h/550);
     let found=false;
     for(let radius=0;radius<12&&!found;radius++)for(let dy=-radius;dy<=radius&&!found;dy++)for(let dx=-radius;dx<=radius;dx++){
      const xx=px+dx,yy=py+dy;
      if(xx>=0&&yy>=0&&xx<w&&yy<h&&light(yy*w+xx)&&!seen[yy*w+xx]){add(yy*w+xx);found=true;break}
     }
    }
    for(let head=0;head<tail;head++){
     const i=queue[head],x=i%w;d[i*4+3]=0;
     if(x)add(i-1);if(x<w-1)add(i+1);if(i>=w)add(i-w);if(i<w*(h-1))add(i+w);
    }
    // Smooth the one-pixel transition at the silhouette.
    for(let i=0;i<w*h;i++)if(!seen[i]&&light(i)){
     const x=i%w;
     if((x&&seen[i-1])||(x<w-1&&seen[i+1])||(i>=w&&seen[i-w])||(i<w*(h-1)&&seen[i+w]))d[i*4+3]=100;
    }
    ctx.putImageData(frame,0,0);
    let left=w,top=h,right=0,bottom=0;
    for(let i=0;i<w*h;i++)if(d[i*4+3]>100){const x=i%w,y=Math.floor(i/w);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)}
    const pad=Math.ceil(Math.max(right-left,bottom-top)*.07);
    const output=document.createElement('canvas');
    output.width=right-left+1+pad*2;output.height=bottom-top+1+pad*2;
    output.getContext('2d')!.drawImage(canvas,pad-left,pad-top);
    resolve(output.toDataURL('image/png'));
   }catch{resolve(src)}
  };
  image.onerror=()=>resolve(src);image.src=src;
 }));
 return cache.get(src)!;
}
export function useBagCutout(src:string){
 const bag=src.startsWith('/images/bags/');
 const [ready,setReady]=useState<{src:string;url:string}|null>(null);
 useEffect(()=>{let active=true;if(bag)cutout(src).then(url=>{if(active)setReady({src,url})});return()=>{active=false}},[src,bag]);
 return bag?(ready?.src===src?ready.url:null):src;
}
