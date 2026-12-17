import {useState,useRef,useLayoutEffect} from 'react';
import {ArrowUpRight,ArrowRight,Check} from 'lucide-react';
import ProductImage from './product-image';
import {products} from '../shop';

const pieces=[
 {image:'/images/shawl-ivory.webp',name:'Ivory botanical wrap',detail:'Winding stems and bright blooms on ivory cloth.',position:'ivory',path:'M 432 396 Q 508 370 612 400 Q 665 388 713 422 L 794 655 Q 854 749 938 850 Q 748 909 438 875 L 404 727 L 420 522 Q 366 484 390 430 Z'},
 {image:'/images/shawl-navy.webp',name:'Midnight floral wrap',detail:'Rust and gold flowers frame the deep navy cloth.',position:'navy',path:'M 820,61 L 735,65 L 721,69 L 717,73 L 710,77 L 713,81 L 718,85 L 721,89 L 769,93 L 772,97 L 776,101 L 780,105 L 661,109 L 696,113 L 620,117 L 613,121 L 609,125 L 606,129 L 602,133 L 595,137 L 594,141 L 596,145 L 605,149 L 632,153 L 663,157 L 731,161 L 731,165 L 734,169 L 736,173 L 736,177 L 736,181 L 737,185 L 737,189 L 818,193 L 819,197 L 775,201 L 738,205 L 739,209 L 739,213 L 739,217 L 739,221 L 739,225 L 740,229 L 740,233 L 740,237 L 829,241 L 742,245 L 742,249 L 829,253 L 830,257 L 832,261 L 832,265 L 744,269 L 745,273 L 745,277 L 746,281 L 746,285 L 746,289 L 747,293 L 747,297 L 769,301 L 841,305 L 822,309 L 750,313 L 751,317 L 751,321 L 845,325 L 752,329 L 753,333 L 753,337 L 754,341 L 754,345 L 755,349 L 757,353 L 757,357 L 759,361 L 759,365 L 760,369 L 783,373 L 859,377 L 859,381 L 786,385 L 863,389 L 863,393 L 864,397 L 867,401 L 867,405 L 869,409 L 870,413 L 872,417 L 873,421 L 874,425 L 853,429 L 877,433 L 857,437 L 853,441 L 782,445 L 783,449 L 784,453 L 785,457 L 885,461 L 790,465 L 790,469 L 792,473 L 793,477 L 795,481 L 897,485 L 897,489 L 898,493 L 899,497 L 900,501 L 879,505 L 901,509 L 908,513 L 908,517 L 908,521 L 908,525 L 909,529 L 911,533 L 910,537 L 912,541 L 916,545 L 916,549 L 916,553 L 918,557 L 920,561 L 920,565 L 919,569 L 886,573 L 874,577 L 926,581 L 859,585 L 842,589 L 842,593 L 842,597 L 842,601 L 843,605 L 928,609 L 848,613 L 931,617 L 933,621 L 849,625 L 935,629 L 853,633 L 853,637 L 854,641 L 856,645 L 857,649 L 860,653 L 861,657 L 864,661 L 865,665 L 866,669 L 869,673 L 869,677 L 873,681 L 873,685 L 874,689 L 875,693 L 876,697 L 876,701 L 879,705 L 879,709 L 881,713 L 882,717 L 882,721 L 884,725 L 884,729 L 842,733 L 844,737 L 888,741 L 889,745 L 890,749 L 891,753 L 892,757 L 894,761 L 893,765 L 899,769 L 899,773 L 868,777 L 864,781 L 839,785 L 810,793 L 783,797 L 831,797 L 835,793 L 863,785 L 916,781 L 965,777 L 990,773 L 1027,769 L 1095,765 L 1128,761 L 1155,757 L 1164,753 L 1179,749 L 1230,745 L 1254,741 L 1267,737 L 1286,733 L 1292,729 L 1302,725 L 1306,721 L 1311,717 L 1318,713 L 1332,709 L 1340,705 L 1348,701 L 1357,697 L 1370,693 L 1374,689 L 1385,685 L 1390,681 L 1407,677 L 1411,673 L 1422,669 L 1427,665 L 1428,661 L 1427,657 L 1411,653 L 1397,649 L 1387,645 L 1383,641 L 1374,637 L 1370,633 L 1216,629 L 1329,625 L 1224,621 L 1223,617 L 1267,613 L 1268,609 L 1270,605 L 1273,601 L 1274,597 L 1312,593 L 1307,589 L 1303,585 L 1296,581 L 1290,577 L 1287,573 L 1282,569 L 1277,565 L 1273,561 L 1268,557 L 1265,553 L 1260,549 L 1257,545 L 1252,541 L 1249,537 L 1246,533 L 1242,529 L 1238,525 L 1235,521 L 1231,517 L 1228,513 L 1225,509 L 1222,505 L 1218,501 L 1215,497 L 1212,493 L 1209,489 L 1206,485 L 1203,481 L 1200,477 L 1198,473 L 1194,469 L 1191,465 L 1188,461 L 1185,457 L 1182,453 L 1180,449 L 1177,445 L 1174,441 L 1171,437 L 1168,433 L 1166,429 L 1163,425 L 1160,421 L 1158,417 L 1154,413 L 1152,409 L 1149,405 L 1148,401 L 1147,397 L 1146,393 L 1145,389 L 1145,385 L 1144,381 L 1143,377 L 1143,373 L 1142,369 L 1141,365 L 1141,361 L 1140,357 L 1139,353 L 1139,349 L 1138,345 L 1137,341 L 1137,337 L 1137,333 L 1136,329 L 1135,325 L 1135,321 L 1135,317 L 1134,313 L 1133,309 L 1133,305 L 1132,301 L 1132,297 L 1131,293 L 1131,289 L 1130,285 L 1130,281 L 1129,277 L 1128,273 L 1128,269 L 1128,265 L 1127,261 L 1126,257 L 1126,253 L 1125,249 L 1125,245 L 1124,241 L 1124,237 L 1123,233 L 1122,229 L 1122,225 L 1121,221 L 1121,217 L 1121,213 L 1120,209 L 1119,205 L 1119,201 L 1118,197 L 1118,193 L 1117,189 L 1117,185 L 1116,181 L 1116,177 L 1115,173 L 1115,169 L 1114,165 L 1112,161 L 1108,157 L 1104,153 L 1098,149 L 1093,145 L 1086,141 L 1081,137 L 1070,133 L 1068,129 L 1066,125 L 1062,121 L 1058,117 L 1053,113 L 1047,109 L 1037,105 L 1005,101 L 983,97 L 1009,93 L 1001,89 L 993,85 L 982,81 L 968,77 L 944,73 L 905,69 L 870,65 L 869,61 Z'},
 {image:'/images/shawl-red.webp',name:'Crimson botanical wrap',detail:'Fine crimson flowers and flowing vines on ivory.',position:'crimson',path:'M 1164 237 Q 1254 184 1370 216 Q 1489 200 1585 263 L 1631 431 L 1660 592 Q 1556 639 1364 629 L 1323 567 L 1287 364 Q 1246 295 1161 299 Z'}
];
export default function ShawlDisplay({select,catalog}:{select:(index:number)=>void;catalog:()=>void}){
 const [selected,setSelected]=useState(1);
 const current=pieces[selected];
 const visual=useRef<HTMLDivElement>(null);
 const [marker,setMarker]=useState({left:0,top:0});
 useLayoutEffect(()=>{
  const element=visual.current;
  if(!element)return;
  const measure=()=>{
   const scale=Math.min(element.clientWidth/1664,element.clientHeight/936);
   const x=element.clientWidth-1664*scale;
   const y=(element.clientHeight-936*scale)/2;
   setMarker({left:Math.max(85,Math.min(element.clientWidth-85,x+[650,1100,1490][selected]*scale)),top:y+[889,826,659][selected]*scale});
  };
  measure();
  const observer=new ResizeObserver(measure);observer.observe(element);
  return()=>observer.disconnect();
 },[selected]);
 const open=(index:number)=>{
  setSelected(index);
  const item=products.findIndex(product=>product.image===pieces[index].image);
  if(item>=0)select(item);
 };
 return <><div className="shawl-transition" aria-hidden="true"><div className="shawl-ribbon"/></div><section id="shawls" className="shawl-display" aria-labelledby="shawl-display-title">
  <div className="shawl-stage">
   <div className="shawl-visual" ref={visual}>
   <ProductImage className="shawl-still-life" src="/images/shawl-plinths.avif" alt="Ivory botanical, midnight floral and crimson shawls draped across cream display plinths" sizes="100vw" width="1664" height="936"/>
   <svg className="shawl-products" viewBox="0 0 1664 936" preserveAspectRatio="xMaxYMid meet" role="group" aria-label="Shop the displayed shawls">
    {pieces.map((piece,index)=><g key={piece.image}>
     <path d={piece.path} role="button" tabIndex={0} aria-label={'View '+piece.name} aria-pressed={selected===index} className="shawl-hit" onPointerEnter={event=>{if(event.pointerType==='mouse')setSelected(index)}} onFocus={()=>setSelected(index)} onClick={()=>open(index)} onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open(index)}}}/>
    </g>)}

   </svg>

   </div>
   <div className="shawl-intro">
    <span className="eyebrow">Shawls &amp; wraps</span>
    <h2 id="shawl-display-title">The shawl<br/> collection.</h2>
    <p>Botanical embroidery. Framed borders.<br className="shawl-desktop-break"/> Colour, considered in every detail.</p>
   <button type="button" className="shawl-selected" onClick={()=>open(selected)} aria-live="polite">
    <span key={current.name}><span className="shawl-selection-label"><Check size={12}/> Selected shawl</span>{current.name}<small>{current.detail}</small></span><ArrowUpRight size={20}/>
   </button>
    <div className="shawl-choice-guide">Choose your shawl</div>
    <div className="shawl-swatches" role="group" aria-label="Choose a shawl">
     {pieces.map((piece,index)=><button type="button" key={piece.image} onClick={()=>setSelected(index)} aria-label={'Select '+piece.name} aria-pressed={index===selected}><span className="shawl-sample" style={{backgroundImage:`url("${piece.image}")`}}/>{index===selected&&<Check className="shawl-sample-check" size={12} aria-hidden="true"/>}<small>{["Ivory","Midnight","Crimson"][index]}</small></button>)}
    </div>
    <div className="shawl-actions"><button type="button" className="shawl-explore" onClick={()=>open(selected)}>View shawl <ArrowRight size={20}/></button>
    <button type="button" className="shawl-all" onClick={catalog}>All shawls <ArrowUpRight size={15}/></button></div>
   </div>

   <div className="shawl-selection-tray"><button type="button" className="shawl-near-selection" style={marker} onClick={()=>open(selected)}><span className="shawl-seal" aria-hidden="true"><Check size={12}/></span><span className="shawl-seal-copy"><strong>{["Ivory","Midnight","Crimson"][selected]}</strong><small>Selected shawl</small></span></button></div>
  </div>
 </section><div className="shawl-transition" aria-hidden="true"><div className="shawl-ribbon"/></div></>;
}
