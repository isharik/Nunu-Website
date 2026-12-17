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

// Separate the embroidered bodice from the skirt. The two layers overlap
// below the chest motif, above the hands in each front photograph.
const suitLayers:Record<string,{bodice:string;hem:string;offset:number}>={
 'CS-001':{bodice:'M111 74 Q106 99 136 98 Q161 98 161 74 L180 80 202 149 170 158 166 147 134 172 100 151 76 157 72 147 91 81Z',hem:'M104 145 L164 145 180 284 81 284Z',offset:55},
 'CS-002':{bodice:'M114 74 Q111 96 137 95 Q159 96 160 74 L181 80 203 149 171 158 165 149 134 172 100 152 75 157 72 147 93 80Z',hem:'M104 145 L165 145 180 286 81 286Z',offset:56},
 'CS-003':{bodice:'M111 74 Q108 101 133 101 Q156 101 156 74 L180 80 196 169 180 171 174 148 168 181 100 181 100 144 90 172 74 170 86 83Z',hem:'M101 141 L171 141 177 286 83 286Z',offset:43},
 'CS-004':{bodice:'M116 74 Q112 97 137 96 Q160 96 161 73 L181 80 206 149 170 157 165 148 134 171 101 151 74 158 71 147 90 81Z',hem:'M102 145 L165 145 179 283 83 283Z',offset:54},
 'CS-005':{bodice:'M110 76 Q108 100 133 100 Q157 100 158 76 L178 82 202 150 168 159 163 151 132 174 99 153 75 158 72 149 91 83Z',hem:'M103 147 L163 147 179 284 85 284Z',offset:55},
 'CS-006':{bodice:'M114 74 Q110 98 136 97 Q158 98 158 74 L181 80 204 150 168 158 162 147 131 171 98 150 75 157 72 146 91 82Z',hem:'M102 145 L163 145 181 282 84 282Z',offset:55},
 'CS-007':{bodice:'M111 75 Q108 98 135 98 Q159 98 160 75 L181 81 203 150 170 159 165 151 134 174 99 152 74 158 70 144 91 80Z',hem:'M103 147 L164 147 180 287 85 287Z',offset:54},
 'CS-008':{bodice:'M112 74 Q112 97 135 96 Q157 97 157 74 L177 80 202 149 168 158 163 150 132 173 97 150 74 157 70 146 90 80Z',hem:'M101 145 L163 145 179 278 82 278Z',offset:52},
};

export default function BagArrival({article, dismiss}: {article: Product; dismiss: () => void}) {
  const suit=suitLayers[article.id];
  const dialog = useRef<HTMLDialogElement>(null);
  const [x,y,scale,outline] = suit ? [135,74,.98,suit.bodice] : cuts[article.id] ??
    (article.id.startsWith('LX-') ? [140,16,.57,'M42 21 Q140 29 238 21 L238 390 Q140 384 42 390Z'] :
    [140,0,.59,'M0 0H280V420H0Z']);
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
        {suit && <clipPath id="kh-hem"><path d={suit.hem}/></clipPath>}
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
          {suit && <g clipPath="url(#kh-hem)">
            <image href={article.image} y={-suit.offset} width="280" height="420"/>
          </g>}
          <g clipPath="url(#kh-cut)">
            <image href={article.image} width="280" height="420"/>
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
