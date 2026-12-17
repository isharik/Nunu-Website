import ProductImage from '../product-image';
import {useImageLoading} from '../use-image-loading';
"use client";
import {motion,useScroll,useTransform,useReducedMotion,type MotionValue} from 'framer-motion';
import {useRef} from 'react';
import {QuickAdd} from '../storefront-extras';
import type {Product} from '../../shop';
export {default as ScrollTextSection} from './collection-weave';

type CharacterProps={char:string;index:number;centerIndex:number;scrollYProgress:MotionValue<number>;className?:string;};
export function CharacterV2({char,index,centerIndex,scrollYProgress,className=''}:CharacterProps){
 const {ref,load,priority}=useImageLoading();
 const distanceFromCenter=index-centerIndex;
 const x=useTransform(scrollYProgress,[0,.5],[distanceFromCenter*50,0]);
 const scale=useTransform(scrollYProgress,[0,.5],[.75,1]);
 const y=useTransform(scrollYProgress,[0,.5],[Math.abs(distanceFromCenter)*50,0]);
 return <motion.img ref={ref} src={load?char:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"/%3E'} fetchPriority={priority} alt="" className={'scroll-product-image '+className} width="425" height="638" loading="eager" style={{x,scale,y,transformOrigin:'center'}}/>;
}
export function CharacterV3({char,index,centerIndex,scrollYProgress,className=''}:CharacterProps){
 const {ref,load,priority}=useImageLoading();
 const distanceFromCenter=index-centerIndex;
 const x=useTransform(scrollYProgress,[0,.5],[distanceFromCenter*90,0]);
 const rotate=useTransform(scrollYProgress,[0,.5],[distanceFromCenter*50,0]);
 const y=useTransform(scrollYProgress,[0,.5],[-Math.abs(distanceFromCenter)*20,0]);
 const scale=useTransform(scrollYProgress,[0,.5],[.75,1]);
 return <motion.img ref={ref} src={load?char:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"/%3E'} fetchPriority={priority} alt="" className={'scroll-product-image '+className} width="425" height="638" loading="eager" style={{x,rotate,y,scale,transformOrigin:'center'}}/>;
}
export function ScrollWrapSection({images,onOpen}:{images:string[];onOpen:()=>void}){
 const target=useRef<HTMLElement>(null),{scrollYProgress}=useScroll({target}),reduced=useReducedMotion();
 return <section ref={target} className="scroll-wrap-chapter"><div className="scroll-wrap-inner"><span className="panel-kicker">A study in texture</span><h2>The colours of Kashmir.</h2><p className="textile-intro">Florals, woven borders and a softer way to wear colour.</p><div className="scroll-wrap-row" style={{perspective:'500px'}}>{images.map((src,index)=><button key={src} aria-label={`View the textile rail, wrap ${index+1}`} onClick={onOpen}>{reduced?<ProductImage sizes="(max-width:760px) 45vw, 425px" className="scroll-product-image" src={src} alt="" width="425" height="638" loading="lazy"/>:<CharacterV3 char={src} index={index} centerIndex={Math.floor(images.length/2)} scrollYProgress={scrollYProgress}/>}<span className="textile-name">{["Botanical ivory","Midnight borders","Crimson florals"][index]}</span></button>)}</div><button className="quiet-button" onClick={onOpen}>Explore the textile rail <span aria-hidden="true">→</span></button></div></section>;
}
export function ScrollCollection({items,onOpen,onQuickAdd}:{items:Product[];onOpen:(id:string)=>void;onQuickAdd?:(item:Product,size:string)=>void}){
 const target=useRef<HTMLElement>(null),{scrollYProgress}=useScroll({target}),reduced=useReducedMotion();
 return <section id="collection" ref={target} className="scroll-collection-chapter"><div className="scroll-collection-inner"><div className="section-top"><div><span className="eyebrow">A closer look</span><h2>From the collection.</h2></div></div><div className="scroll-look-row">{items.map((item,index)=><article key={item.id} className="has-quick-add"><button className="scroll-look-image" aria-label={`View ${item.name}`} onClick={()=>onOpen(item.id)}>{reduced?<ProductImage sizes="(max-width:760px) 45vw, 425px" className="scroll-product-image" src={item.image} alt="" width="425" height="638" loading="lazy"/>:<CharacterV2 char={item.image} index={index} centerIndex={Math.floor(items.length/2)} scrollYProgress={scrollYProgress}/>}</button>{onQuickAdd&&<QuickAdd article={item} add={size=>onQuickAdd(item,size)}/>}<button className="scroll-look-info" onClick={()=>onOpen(item.id)}><span>{item.name}</span><small>{item.color} · Price on request</small></button></article>)}</div></div></section>;
}
