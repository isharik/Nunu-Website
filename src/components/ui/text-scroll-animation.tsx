"use client";
import {motion,useScroll,useTransform,useReducedMotion,type MotionValue} from 'framer-motion';
import {useRef} from 'react';
import {QuickAdd} from '../storefront-extras';
import type {Product} from '../../shop';

type CharacterProps={char:string;index:number;centerIndex:number;scrollYProgress:MotionValue<number>;className?:string;};
// The three transformation curves are retained exactly from the supplied reference.
export function CharacterV1({char,index,centerIndex,scrollYProgress}:CharacterProps){
 const distanceFromCenter=index-centerIndex;
 const x=useTransform(scrollYProgress,[0,.5],[distanceFromCenter*50,0]);
 const rotateX=useTransform(scrollYProgress,[0,.5],[distanceFromCenter*50,0]);
 return <motion.span className={'scroll-character '+(char===' '?'scroll-space':'')} style={{x,rotateX}}>{char}</motion.span>;
}
export function CharacterV2({char,index,centerIndex,scrollYProgress,className=''}:CharacterProps){
 const distanceFromCenter=index-centerIndex;
 const x=useTransform(scrollYProgress,[0,.5],[distanceFromCenter*50,0]);
 const scale=useTransform(scrollYProgress,[0,.5],[.75,1]);
 const y=useTransform(scrollYProgress,[0,.5],[Math.abs(distanceFromCenter)*50,0]);
 return <motion.img src={char} alt="" className={'scroll-product-image '+className} width="425" height="638" loading="lazy" style={{x,scale,y,transformOrigin:'center'}}/>;
}
export function CharacterV3({char,index,centerIndex,scrollYProgress,className=''}:CharacterProps){
 const distanceFromCenter=index-centerIndex;
 const x=useTransform(scrollYProgress,[0,.5],[distanceFromCenter*90,0]);
 const rotate=useTransform(scrollYProgress,[0,.5],[distanceFromCenter*50,0]);
 const y=useTransform(scrollYProgress,[0,.5],[-Math.abs(distanceFromCenter)*20,0]);
 const scale=useTransform(scrollYProgress,[0,.5],[.75,1]);
 return <motion.img src={char} alt="" className={'scroll-product-image '+className} width="425" height="638" loading="lazy" style={{x,rotate,y,scale,transformOrigin:'center'}}/>;
}
export function ScrollTextSection({text}:{text:string}){
 const target=useRef<HTMLElement>(null),{scrollYProgress}=useScroll({target,offset:['start start','end end']}),reduced=useReducedMotion();
 const headlineProgress=useTransform(scrollYProgress,[0,.8],[.465,.5]);
 return <section id="kashmir-collection" ref={target} className="scroll-text-chapter" aria-label={text}><div className="collection-viewport"><div className="collection-atelier-background" aria-hidden="true"><img src="/images/collection-atelier.webp" alt="" width="1672" height="941" loading="lazy"/></div><div className="scroll-text-inner"><span className="panel-kicker">Suits & textiles · Pahalgam</span><h2 id="kashmir-collection-title" aria-label={text} style={{perspective:'500px'}}>{reduced?text:<span aria-hidden="true">{text.split('').map((char,index)=><CharacterV1 key={index} char={char} index={index} centerIndex={Math.floor(text.length/2)} scrollYProgress={headlineProgress}/>)}</span>}</h2><p className="collection-chapter-copy">Suits and wraps, seen in detail.</p><a className="collection-chapter-action" href="#runway">View the looks</a></div><div className="collection-chapter-foot"><span>Floral suits</span><span>Embroidered jackets</span><span>Botanical wraps</span></div></div></section>;
}
export function ScrollWrapSection({images,onOpen}:{images:string[];onOpen:()=>void}){
 const target=useRef<HTMLElement>(null),{scrollYProgress}=useScroll({target}),reduced=useReducedMotion();
 return <section ref={target} className="scroll-wrap-chapter"><div className="scroll-wrap-inner"><span className="panel-kicker">A study in texture</span><h2>The colours of Kashmir.</h2><div className="scroll-wrap-row" style={{perspective:'500px'}}>{images.map((src,index)=><button key={src} aria-label={`View the textile rail, wrap ${index+1}`} onClick={onOpen}>{reduced?<img className="scroll-product-image" src={src} alt="" width="425" height="638" loading="lazy"/>:<CharacterV3 char={src} index={index} centerIndex={Math.floor(images.length/2)} scrollYProgress={scrollYProgress}/>}</button>)}</div><button className="quiet-button" onClick={onOpen}>View the textile rail</button></div></section>;
}
export function ScrollCollection({items,onOpen,onQuickAdd}:{items:Product[];onOpen:(id:string)=>void;onQuickAdd?:(item:Product,size:string)=>void}){
 const target=useRef<HTMLElement>(null),{scrollYProgress}=useScroll({target}),reduced=useReducedMotion();
 return <section id="collection" ref={target} className="scroll-collection-chapter"><div className="scroll-collection-inner"><div className="section-top"><div><span className="eyebrow">A closer look</span><h2>From the collection.</h2></div></div><div className="scroll-look-row">{items.map((item,index)=><article key={item.id} className="has-quick-add"><button className="scroll-look-image" aria-label={`View ${item.name}`} onClick={()=>onOpen(item.id)}>{reduced?<img className="scroll-product-image" src={item.image} alt="" width="425" height="638" loading="lazy"/>:<CharacterV2 char={item.image} index={index} centerIndex={Math.floor(items.length/2)} scrollYProgress={scrollYProgress}/>}</button>{onQuickAdd&&<QuickAdd article={item} add={size=>onQuickAdd(item,size)}/>}<button className="scroll-look-info" onClick={()=>onOpen(item.id)}><span>{item.name}</span><small>{item.color} · Price on request</small></button></article>)}</div></div></section>;
}
