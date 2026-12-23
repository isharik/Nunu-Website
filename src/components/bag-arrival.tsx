import {useLayoutEffect, useRef} from 'react';
import BrandMark from './brand-mark';
import type {Product} from '../shop';
import './bag-arrival.css';

import {productThumbnail} from '../lib/image-variants.mjs';

// Inner fabric edges measured in the 80 × 120 contained studio view.
// [left shoulder, top centre, right shoulder, side inset, bottom inset, hem]
const shawlEdges:Record<string,number[]> = {
 'DF-001':[3,8,76,3,3,112], 'DF-002':[1,3,78,1,6,117],
 'DF-003':[4,4,75,4,4,114], 'DW-001':[2,4,77,2,2,114],
 'DW-002':[2,6,77,2,2,113], 'DW-003':[3,5,76,3,3,116],
 'DW-004':[1,5,77,2,1,114],
 'KS-001':[15,12,65,14,8,110], 'KS-002':[12,9,68,10,5,113],
 'KS-003':[10,8,70,10,7,113], 'KS-004':[14,15,66,13,7,107],
 'KS-005':[10,8,70,11,7,113], 'KS-006':[13,11,67,12,5,112],
 'KS-007':[11,9,69,12,6,113], 'KS-008':[11,7,69,12,9,114],
 'LX-001':[11,20,69,12,10,109], 'LX-002':[12,16,68,13,13,108],
 'LX-003':[12,8,68,13,11,111], 'LX-004':[13,8,66,14,14,111],
 'LX-005':[13,11,66,14,13,108], 'LX-006':[14,10,66,14,13,109],
 'LX-007':[17,15,63,17,8,107], 'LX-008':[15,13,65,16,11,107],
 'LX-009':[14,17,66,15,10,109], 'LX-010':[16,16,63,17,11,107],
 'LX-011':[12,10,68,13,8,111], 'LX-012':[12,9,68,12,6,111],
 'LX-013':[14,14,66,16,9,108], 'LX-014':[16,15,63,18,9,106],
 'LX-015':[14,14,66,16,8,105], 'LX-016':[16,16,65,16,9,108],
 'LX-017':[12,6,67,13,12,113],
};
function shawlOutline([left,top,right,side,bottom,hem]:number[]){
 return `M${left} ${top} Q40 ${top+3} ${right} ${top} L${80-side} 58 L${80-bottom} ${hem} Q40 ${hem-2} ${bottom} ${hem} L${side} 58Z`;
}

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
  const shawl=shawlEdges[article.id];
  const garment=article.garmentImage;
  const source=garment ? productThumbnail(garment) || garment : article.image;
  const [x,y,scale]=suit?[135,74,.98]:shawl?[140,shawl[1]*3.5,.62]:[140,garment?10:0,article.category==='Jackets' ? .53 : .59];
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
        {suit&&<clipPath id="kh-cut"><path d={suit.bodice}/></clipPath>}
        {shawl&&<clipPath id="kh-cloth"><path transform="scale(3.5)" d={shawlOutline(shawl)}/></clipPath>}
        {garment&&<filter id="kh-white-studio" colorInterpolationFilters="sRGB">
          {/* Fade just the near-white studio pixels, preserving the original colours. */}
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -4 -4 -4 11.45 0" result="studio"/>
          <feMorphology in="studio" operator="erode" radius="1" result="inset"/>
          <feComposite in="SourceGraphic" in2="inset" operator="in"/>
        </filter>}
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
          {(suit || shawl || garment || article.category==='Bags') &&
            <image href={source} width="280" height="420"
              clipPath={suit?'url(#kh-cut)':shawl?'url(#kh-cloth)':undefined}
              filter={garment?'url(#kh-white-studio)':undefined}/>}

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
