import {ArrowUpRight,Instagram,Play,Layers} from 'lucide-react';
import './instagram-journal.css';

const profile='https://www.instagram.com/kashmirhandicrafts_/';
// Keep the profile's public covers local. Instagram CDN URLs expire.
const posts=[
 {id:'DanIQlCpt7O',type:'reel',alt:'A patterned shawl worn outdoors in the valley'},
 {id:'C_k_FdRv_QZ',type:'reel',alt:'Colourful floral embroidery around a neckline'},
 {id:'C_Sl--dPWW7',type:'p',alt:'Blue and green floral embroidery on black'},
 {id:'C-et4_RRAwN',type:'p',alt:'Burgundy kurti with yellow and white flowers'},
 {id:'DIi3mGExVNm',type:'p',alt:'Embroidered pieces and the Kashmir Handicrafts shop bag'},
 {id:'DHqiPcApUqW',type:'p',alt:'A waistcoat covered in paisley motifs'},
];

function preview(link: HTMLAnchorElement) {
 const video = link.querySelector('video');
 if (!video || !window.matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
 if (video.paused) {
  video.currentTime = 0;
  void video.play().catch(() => video.classList.remove('is-playing'));
 }
}

function stopPreview(link: HTMLAnchorElement) {
 const video = link.querySelector('video');
 video?.pause();
 video?.classList.remove('is-playing');
}

export default function InstagramJournal(){
 return <section id="instagram" aria-labelledby="instagram-heading">
  <header>
   <div>
    <span><Instagram size={15} strokeWidth={1.6}/> On Instagram</span>
    <h2 id="instagram-heading">From our shop in Pahalgam</h2>
   </div>
   <a href={profile} target="_blank" rel="noopener noreferrer">@kashmirhandicrafts_ <ArrowUpRight size={16}/></a>
  </header>
  <div className="ig-frame">
   <div className="ig-collage">
   {posts.map(({id,type,alt})=>{
    const reel=type==='reel';
    return <a key={id} href={profile+type+'/'+id+'/'} target="_blank" rel="noopener noreferrer"
     onPointerEnter={event => { if (event.pointerType === 'mouse') preview(event.currentTarget) }}
     onPointerLeave={event => stopPreview(event.currentTarget)}
     onFocus={event => { if (event.currentTarget.matches(':focus-visible')) preview(event.currentTarget) }}
     onBlur={event => stopPreview(event.currentTarget)}
     className={reel?'ig-film':'ig-photo'} aria-label={(reel?'Watch reel':'View post')+' on Instagram — '+alt}>
     <img src={'/social/'+id+'.webp'} alt={alt} loading="lazy" decoding="async"/>
     {reel && <video src={'/social/'+id+'.mp4'} muted playsInline preload="none" aria-hidden="true"
      onPlaying={({currentTarget}) => { if (!currentTarget.paused) currentTarget.classList.add('is-playing') }}
      onEnded={({currentTarget}) => currentTarget.classList.remove('is-playing')}
      onError={({currentTarget}) => currentTarget.classList.remove('is-playing')}/>}
     {reel?<span><Play size={12} fill="currentColor"/>Watch reel</span>:<Layers size={17} aria-hidden="true"/>}
    </a>
   })}
   </div>
  </div>
 </section>
}
