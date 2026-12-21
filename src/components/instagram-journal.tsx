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

function Flower({position}: {position: string}) {
 return <g transform={position} stroke="#a47c40">
  {Array.from({length:8},(_,i)=><path key={i} transform={`rotate(${45*i})`}
   d="M0 -4 C-5 -7 -8 -17 -3 -19 Q0 -22 3 -19 C8 -17 5 -7 0 -4 M0 -5 L0 -15" />)}
  <circle r="3" fill="#bb8a48"/>
 </g>
}

function MarginVine(){
 return <svg aria-hidden="true" className="ig-vine" viewBox="0 0 120 340" fill="none"
  stroke="#738462" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
  <path d="M32 330 C115 283 27 250 44 191 S124 123 59 41 M46 232 Q32 214 18 217 M68 151 Q47 137 43 111 M66 302 Q97 272 94 244"/>
  {['43 195 -30','55 259 54','74 144 40','82 93 -68','56 313 -70','43 112 -34','92 269 33'].map(pos=>{
   const [x,y,angle]=pos.split(' ');
   return <path key={pos} transform={`translate(${x} ${y}) rotate(${angle})`}
    d="M0 0 Q-17 -21 2 -42 Q16 -17 0 0 M0 0 Q-3 -19 2 -42 M-1 -13 L-6 -21 M0 -19 L5 -26"/>
  })}
  <Flower position="translate(59 31) scale(.78)"/>
  <Flower position="translate(44 103) scale(.5)"/>
  <Flower position="translate(45 215)"/>
  <Flower position="translate(94 240) scale(.56)"/>
  <path stroke="#b49356" strokeDasharray="1 5" d="M10 182 Q25 150 51 148 M85 185 Q117 191 111 226 M35 278 Q33 298 15 306"/>
 </svg>
}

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
  <MarginVine/>
  <MarginVine/>
  <header>
   <div>
    <span><Instagram size={15} strokeWidth={1.6}/> On Instagram</span>
    <h2 id="instagram-heading">From our shop in Pahalgam</h2>
   </div>
   <a href={profile} target="_blank" rel="noopener noreferrer">@kashmirhandicrafts_ <ArrowUpRight size={16}/></a>
  </header>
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
 </section>
}
