import {test,afterEach} from 'node:test';
import assert from 'node:assert/strict';
import {Window} from 'happy-dom';
import {createRequire} from 'node:module';
import {build} from 'esbuild';

const require=createRequire(import.meta.url),window=new Window({url:'http://localhost/'});
for(const name of ['window','document','navigator','Element','HTMLElement','HTMLInputElement','HTMLDialogElement','Event','MouseEvent'])
 Object.defineProperty(globalThis,name,{value:name==='window'?window:window[name],configurable:true,writable:true});
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
globalThis.requestAnimationFrame=cb=>setTimeout(()=>cb(0),0);
globalThis.cancelAnimationFrame=clearTimeout;
globalThis.IntersectionObserver=class {observe(){} unobserve(){} disconnect(){}};
let phone=true;
window.matchMedia=query=>({matches:query.includes('760px')&&phone,addEventListener(){},removeEventListener(){}});
window.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
window.HTMLDialogElement.prototype.close=function(){if(this.open){this.removeAttribute('open');this.dispatchEvent(new window.Event('close'))}};
const React=require('react'),{act}=React,{createRoot}=require('react-dom/client');
const compiled=await build({entryPoints:['src/components/site-navigation.tsx'],bundle:true,platform:'node',format:'cjs',jsx:'automatic',external:['react','react/jsx-runtime'],define:{'import.meta.env':'{}'},write:false});
const module={exports:{}};
new Function('require','module','exports',compiled.outputFiles[0].text)(require,module,module.exports);
let root;
afterEach(async()=>{if(root)await act(async()=>root.unmount());document.body.innerHTML='';phone=true});
async function mount(){
 const host=document.createElement('div');document.body.appendChild(host);
 const calls=[];
 root=createRoot(host);
 function NavigationHost(){
  const [mobile,setMobile]=React.useState(false);
  return React.createElement(module.exports.default,{
  luxury:false,bagCount:0,savedCount:0,mobile,onMobileChange:setMobile,
  catalog:value=>calls.push(['catalog',value]),go:value=>calls.push(['go',value]),
  select:value=>calls.push(['select',value]),search:value=>calls.push(['search',value]),open:value=>calls.push(['open',value])
  });
 }
 await act(async()=>root.render(React.createElement(NavigationHost)));
 await act(async()=>host.querySelector('[aria-label="Open navigation"]').click());
 return {host,calls,menu:host.querySelector('.heritage-mobile-dialog')};
}
function category(menu,name){return [...menu.querySelectorAll('.menu-shop>button')].find(button=>button.textContent===name)}

test('phone Bags opens its catalog and preserves the navigation beneath it',async()=>{
 const {menu,calls}=await mount();menu.scrollTop=120;
 await act(async()=>category(menu,'Bags').click());
 assert.deepEqual(calls,[['catalog','Bags']]);
 assert.equal(menu.open,true);assert.equal(menu.scrollTop,120);
});

test('phone category catalogs retain the sidebar until the user closes it',async()=>{
 const {menu,calls}=await mount();
 await act(async()=>category(menu,'Shawls').click());
 assert.deepEqual(calls,[['catalog','Shawls']]);assert.equal(menu.open,true);
 await act(async()=>menu.querySelector('[aria-label="Close navigation"]').click());
 assert.equal(menu.open,false);
});

test('selecting a phone search suggestion retains the sidebar and search',async()=>{
 const {menu,calls}=await mount();const input=menu.querySelector('input');
 await act(async()=>{
  Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(input,'ivory');
  input.dispatchEvent(new window.Event('input',{bubbles:true}));
 });
 const suggestion=menu.querySelector('.mobile-search-suggestions button');assert.ok(suggestion);
 await act(async()=>suggestion.click());
 assert.equal(calls[0][0],'select');assert.equal(menu.open,true);assert.equal(input.value,'ivory');
});

test('tablet Bags retains section navigation and dismisses the menu',async()=>{
 phone=false;const {menu,calls}=await mount();
 await act(async()=>category(menu,'Bags').click());
 assert.deepEqual(calls,[['go','bags']]);assert.equal(menu.open,false);
});

test('tablet category selection still dismisses navigation',async()=>{
 phone=false;const {menu,calls}=await mount();
 await act(async()=>category(menu,'Shawls').click());
 assert.deepEqual(calls,[['catalog','Shawls']]);assert.equal(menu.open,false);
});

for(const name of ['Suits','Jackets']){
 test('phone '+name+' retains the sidebar',async()=>{
  const {menu,calls}=await mount();
  await act(async()=>category(menu,name).click());
  assert.deepEqual(calls,[['catalog',name]]);
  assert.equal(menu.open,true);
 });
}

test('every phone bag subcategory preserves the menu and its scroll position',async()=>{
 const {menu,calls}=await mount();
 const buttons=menu.querySelectorAll('.mobile-bag-subcategories button');
 assert.ok(buttons.length>0);
 menu.scrollTop=100;
 for(const button of buttons){
  await act(async()=>button.click());
  assert.deepEqual(calls.pop(),['catalog',button.textContent]);
  assert.equal(menu.open,true);
  assert.equal(menu.scrollTop,100);
 }
});

test('tablet bag subcategory selection still dismisses navigation',async()=>{
 phone=false;
 const {menu,calls}=await mount();
 const button=menu.querySelector('.mobile-bag-subcategories button');
 await act(async()=>button.click());
 assert.deepEqual(calls,[['catalog',button.textContent]]);
 assert.equal(menu.open,false);
});

test('phone search opens the search panel without a desktop dropdown',async()=>{
 const {host,calls}=await mount();
 await act(async()=>host.querySelector('[aria-label="Close navigation"]').click());
 await act(async()=>host.querySelector('.heritage-nav-utilities [aria-label="Search products"]').click());
 assert.deepEqual(calls,[['search','']]);
 assert.equal(host.querySelector('.heritage-nav-panel'),null);
});

test('phone contact and help keeps the sidebar available underneath',async()=>{
 const {menu,calls}=await mount();
 await act(async()=>menu.querySelector('.menu-links button:last-child').click());
 assert.deepEqual(calls,[['open','contact']]);
 assert.equal(menu.open,true);
});
