import {useLayoutEffect,useRef,useState} from 'react';
type Priority='high'|'low'|'auto';
type Watcher=(visible:boolean)=>void;
type Group={near:IntersectionObserver;visible:IntersectionObserver;watchers:Map<Element,Watcher>};
const groups=new Map<Element|null,Group>();

function observeImage(element:HTMLImageElement,callback:Watcher){
 const root=element.closest('dialog');
 let group=groups.get(root);
 if(!group){
  const watchers=new Map<Element,Watcher>();
  const near=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)watchers.get(entry.target)?.(false)},{root,rootMargin:'500px 0px',threshold:0});
  const visible=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)watchers.get(entry.target)?.(true)},{root,threshold:0});
  group={near,visible,watchers};groups.set(root,group);
 }
 const active=group;
 active.watchers.set(element,callback);
 active.near.observe(element);active.visible.observe(element);
 return()=>{active.near.unobserve(element);active.visible.unobserve(element);active.watchers.delete(element);if(!active.watchers.size){active.near.disconnect();active.visible.disconnect();groups.delete(root)}};
}

// One observer pair per scroll surface, shared by every product on that surface.
export function useImageLoading(eager=false){
 const ref=useRef<HTMLImageElement>(null);
 const [load,setLoad]=useState(eager),[priority,setPriority]=useState<Priority>(eager?'high':'low');
 useLayoutEffect(()=>{
  const element=ref.current;if(!element)return;
  if(eager||typeof IntersectionObserver==='undefined'){setLoad(true);setPriority(eager?'high':'auto');return}
  return observeImage(element,visible=>{setLoad(true);if(visible)setPriority('high')});
 },[eager]);
 return {ref,load,priority};
}
