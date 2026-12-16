import {test,afterEach} from 'node:test';
import assert from 'node:assert/strict';
import {Window} from 'happy-dom';
import {createRequire} from 'node:module';
import {build} from 'esbuild';
const require=createRequire(import.meta.url),window=new Window({url:'http://localhost/'});
for(const name of ['window','document','navigator','HTMLElement','HTMLImageElement','Event'])Object.defineProperty(globalThis,name,{value:name==='window'?window:window[name],configurable:true,writable:true});
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
const observers=[];
class Observer{
 constructor(callback,options){this.callback=callback;this.options=options;this.targets=new Set();observers.push(this)}
 observe(target){this.targets.add(target)}
 unobserve(target){this.targets.delete(target)}
 disconnect(){this.targets.clear()}
 enter(target){this.callback([{target,isIntersecting:true}])}
}
globalThis.IntersectionObserver=Observer;
const React=require('react'),{createRoot}=require('react-dom/client'),{act}=React;
const compiled=await build({entryPoints:['src/components/product-image.tsx'],bundle:true,platform:'node',format:'cjs',jsx:'automatic',external:['react','react/jsx-runtime'],write:false}),module={exports:{}};
new Function('require','module','exports',compiled.outputFiles[0].text)(require,module,module.exports);
const ProductImage=module.exports.default;
let root;
afterEach(async()=>{if(root)await act(async()=>root.unmount());root=null;document.body.innerHTML='';observers.length=0});
async function mount(count=2,extra={}){
 const host=document.createElement('div');document.body.appendChild(host);root=createRoot(host);
 await act(async()=>root.render(React.createElement('div',{},Array.from({length:count},(_,i)=>React.createElement(ProductImage,{key:i,src:'/images/future/product-'+i+'.webp',alt:'Product '+i,...extra})))));
 return host;
}
test('far images have no network source and share observers; nearby images load before becoming visible',async()=>{
 const host=await mount(),[first,second]=host.querySelectorAll('img');
 assert.ok(first.src.startsWith('data:image/svg+xml'));
 assert.equal(first.getAttribute('srcset'),null);
 assert.equal(observers.length,2);
 const near=observers.find(o=>o.options.rootMargin==='500px 0px');
 const visible=observers.find(o=>!o.options.rootMargin);
 await act(async()=>near.enter(first));
 assert.equal(first.getAttribute('src'),'/images/future/product-0.webp');
 assert.match(first.getAttribute('srcset'),/\/images\/thumbs\/future\/product-0.webp/);
 assert.equal(first.getAttribute('fetchpriority'),'low');
 assert.ok(second.src.startsWith('data:image/svg+xml'));
 await act(async()=>visible.enter(first));
 assert.equal(first.getAttribute('fetchpriority'),'high');
 await act(async()=>root.unmount());root=null;
 assert.equal(near.targets.size,0);assert.equal(visible.targets.size,0);
});
test('explicitly eager images bypass observers and retain high priority',async()=>{
 const host=await mount(1,{loading:'eager'});
 assert.equal(host.querySelector('img').getAttribute('src'),'/images/future/product-0.webp');
 assert.equal(host.querySelector('img').getAttribute('fetchpriority'),'high');
 assert.equal(observers.length,0);
});
test('images still load when IntersectionObserver is unavailable',async()=>{
 delete globalThis.IntersectionObserver;
 try{
  const host=await mount(1);
  assert.equal(host.querySelector('img').getAttribute('src'),'/images/future/product-0.webp');
 }finally{globalThis.IntersectionObserver=Observer}
});
