import {useLayoutEffect, useRef} from 'react';
import BrandMark from './brand-mark';
import type {Product} from '../shop';
import './bag-arrival.css';

// Outline the garment in each original 2:3 studio photo, excluding the model.
// The origin is the centre of the neckline, so all pieces release from the same hook.
const cuts: Record<string, [number, number, number, string]> = {
  'KK-001': [135,71,.82,'M111 74 Q130 113 156 73 L203 81 207 363 172 355 158 346 84 349 86 190 92 173 87 178 69 155 81 81Z'],
  'KK-002': [140,72,.89,'M116 74 Q140 103 160 73 L190 73 217 190 193 194 192 234 198 331 173 314 87 313 98 188 72 182 92 75Z'],
  'KK-003': [136,69,.84,'M116 70 Q137 92 156 69 L185 77 201 190 178 190 171 245 189 355 173 354 169 329 79 329 92 208 70 207 88 76Z'],
  'KK-004': [138,72,.97,'M121 74 Q138 93 155 73 L184 75 207 183 183 189 172 148 191 285 Q132 292 86 284 L102 148 92 188 69 185 90 75Z'],
  'KK-005': [140,71,.82,'M121 83 Q140 91 158 72 L193 77 212 199 197 190 194 235 207 358 145 335 145 307 85 307 96 178 73 173 94 80 120 78 120 105Z'],
  'KK-006': [136,61,1.09,'M121 63 L137 72 151 62 155 72 188 79 201 215 183 215 170 145 181 224 92 224 101 145 90 216 71 215 85 79 118 72Z'],
  'KK-007': [140,50,.66,'M90 64 L130 46 120 93 154 95 151 46 192 63 241 420 37 420Z'],
  'KK-008': [140,50,.66,'M80 76 L130 47 121 103 153 103 151 46 201 76 258 420 14 420Z'],
  'KK-009': [140,44,.66,'M74 78 L123 43 137 96 153 96 158 43 206 78 257 420 21 420Z'],
};

export default function BagArrival({article, dismiss}: {article: Product; dismiss: () => void}) {
  const display=article.image;
  const dialog = useRef<HTMLDialogElement>(null);
  const [x,y,scale,outline] = cuts[article.id] ?? (article.id.startsWith('LX-')?[140,16,.57,'M42 21 Q140 29 238 21 L238 390 Q140 384 42 390Z'] as [number,number,number,string]:undefined) ?? (article.id.startsWith('CS-')?[140,72,.82,'M107 77 Q140 106 170 77 L190 83 211 182 185 192 184 220 197 340 82 340 96 192 70 179 91 83Z'] as [number,number,number,string]:undefined) ?? [140,0,.59,'M0 0H280V420H0Z'];
  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    const timeout = window.setTimeout(dismiss, 2140);
    return () => {clearTimeout(timeout); node.close()};
  }, [dismiss]);

  return <dialog ref={dialog} aria-label={article.name + ' added to bag'} className="bag-arrival"
    data-lenis-prevent="" onClick={dismiss} onCancel={dismiss}>
    <svg viewBox="0 0 360 480" aria-hidden="true">
      <defs>
        <linearGradient id="kh-paper" x2="1" y2="0">
          <stop stopColor="#fffefa"/><stop offset=".04" stopColor="#f4f0e8"/>
          <stop offset=".42" stopColor="#fffdf8"/><stop offset=".94" stopColor="#f4f0e9"/><stop offset="1" stopColor="#e9e5dc"/>
        </linearGradient>
        <linearGradient id="kh-fold"><stop stopColor="#eee9df"/><stop offset=".46" stopColor="#c3bcae"/><stop offset="1" stopColor="#fffdf9"/></linearGradient>
        <linearGradient id="kh-wood" x2="0" y2="1"><stop stopColor="#ab7651"/><stop offset="1" stopColor="#63412a"/></linearGradient>
        <radialGradient id="kh-shadow"><stop stopColor="#312312" stopOpacity=".36"/><stop offset="1" stopColor="#312312" stopOpacity="0"/></radialGradient>
        <clipPath id="kh-cut"><path d={outline}/></clipPath>
      </defs>
      <ellipse className="bag-ground" cx="184" cy="424" rx="124" ry="19" fill="url(#kh-shadow)"/>
      <g className="bag-rise">
        <path fill="#efeae0" d="M85 266L246 248 272 263 109 288Z"/>
        <path fill="#a9a093" d="M90 269L245 252 269 269 108 290Z"/>
        <path fill="#746a5d" d="M94 278L249 260 265 270 110 299Z"/>
        <path className="bag-cord bag-back" d="M130 266 Q136 159 197 259"/>
      </g>
      {article.category!=='Bags'&&<g className="bag-hanger">
        <path d="M0 0V-7C0-13 10-12 10-21C10-35-10-35-10-22" stroke="#716859" strokeWidth="1.8" fill="none"/>
        <path d="M-70 25Q-70 21-63 18L-16 0Q0-12 16 0L63 18Q70 21 70 25Q32 16 0 8Q-33 16-70 25" fill="url(#kh-wood)"/>
      </g>}
      <g className="bag-piece">
        <g transform={`scale(${scale}) translate(${-x} ${-y})`}>
          <g clipPath="url(#kh-cut)">
            <image href={display||undefined} width="280" height="420"/>
            {article.id==='KK-001' && <image href={article.image} width="280" height="420" y="-61" clipPath="inset(213px 0 157px 0)"/>}
          </g>
        </g>
      </g>
      <g className="bag-rise">
        <path fill="url(#kh-fold)" d="M85 266L111 281 112 437 85 418Z"/>
        <path fill="#afa797" opacity=".5" d="M86 417L98 401 98 273 101 401 111 436 98 404Z"/>
        <path fill="url(#kh-paper)" stroke="#e2ded4" strokeWidth=".8" d="M110 281L272 263 272 418 110 437Z"/>
        <path d="M112 283L271 265" stroke="white"/>
        <g transform="translate(191 350) skewY(-6.5)" textAnchor="middle" fill="#35322e">
          <svg x="-26" y="-27" width="52" height="34" viewBox="0 0 59 45"><BrandMark/></svg>
          <text y="18" fontFamily="Cormorant Garamond,serif" fontSize="10">Kashmir Handicrafts</text>
          <text y="28" fontSize="4.7" letterSpacing="1.65">PAHALGAM</text>
        </g>
        <circle cx="155" cy="286" r="3.6" fill="#847764"/><circle cx="222" cy="279" r="3.6" fill="#847764"/>
        <path className="bag-cord bag-front" d="M155 286 Q187 165 222 279"/>
      </g>
    </svg>
  </dialog>
}
