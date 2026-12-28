import {test,afterEach} from 'node:test';
import assert from 'node:assert/strict';
import {Window} from 'happy-dom';
import {createRequire} from 'node:module';
import {build} from 'esbuild';
const require=createRequire(import.meta.url),window=new Window({url:'http://localhost/'});
for(const name of ['window','document','navigator','HTMLElement','HTMLInputElement','HTMLDialogElement','Event','MouseEvent','File','Blob'])Object.defineProperty(globalThis,name,{value:name==='window'?window:window[name],configurable:true,writable:true});
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
globalThis.requestAnimationFrame=cb=>setTimeout(()=>cb(0),0);globalThis.cancelAnimationFrame=clearTimeout;
window.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};window.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open')};
globalThis.fetch=async()=>({ok:true,blob:async()=>new window.Blob(['image'],{type:'image/webp'})});
const React=require('react'),{createRoot}=require('react-dom/client'),{act}=React;
const compiled=await build({entryPoints:['src/components/checkout-panel.tsx'],bundle:true,platform:'node',format:'cjs',jsx:'automatic',external:['react','react/jsx-runtime'],define:{'import.meta.env':'{}'},write:false}),module={exports:{}};new Function('require','module','exports',compiled.outputFiles[0].text)(require,module,module.exports);
let root;
afterEach(async()=>{if(root)await act(async()=>root.unmount());document.body.innerHTML=''});
async function mount(){const host=document.createElement('div');document.body.appendChild(host);root=createRoot(host);await act(async()=>root.render(React.createElement(module.exports.default,{items:[{productId:'CS-002',size:'M',quantity:2}],notify:()=>{},back:()=>{}})));return host}
async function fill(host){const values={name:'Test Customer',phone:'9876543210',address:'Test house, sample street',city:'Srinagar',state:'Jammu & Kashmir',pincode:'190001'};for(const [name,value] of Object.entries(values)){const input=host.querySelector(`input[name="${name}"]`);await act(async()=>{Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(input,value);input.dispatchEvent(new window.Event('input',{bubbles:true}));input.dispatchEvent(new window.Event('change',{bubbles:true}))})}await act(async()=>host.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true})));await act(async()=>host.querySelector('input[value="UPI"]').click());await act(async()=>host.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true})));await act(async()=>host.querySelector('input[value="Post"]').click())}
test('incomplete details show clear errors instead of opening review',async()=>{const host=await mount();await act(async()=>{host.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await new Promise(resolve=>setTimeout(resolve,10))});assert.equal(host.querySelector('dialog').open,false);assert.match(host.querySelector('[role="alert"]').textContent,/highlighted details/);assert.equal(host.querySelector('input[name="name"]').getAttribute('aria-invalid'),'true')});
test('valid checkout opens a focused review containing the exact WhatsApp message and photos',async()=>{const host=await mount();await fill(host);await act(async()=>host.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true})));const dialog=host.querySelector('dialog');assert.equal(dialog.open,true);assert.equal(document.activeElement,dialog.querySelector('h2'));assert.equal(dialog.querySelector('.kh-display [role=status]').textContent,'Final bill');assert.equal(dialog.querySelector('.kh-printer button'),null);assert.doesNotMatch(dialog.textContent,/Ready for WhatsApp|Message preview/);const ticket=dialog.querySelector('.kh-ticket');const text=new URL(dialog.querySelector('a[href^="https://wa.me/"]').href).searchParams.get('text');for(const part of ['Test Customer','Crimson cotton Aari suit','Size: M','Quantity: 2','Subtotal: ₹2,400','190001','UPI','Post','Section: Main collection / Florals in motion','Product photo: https://kashmirhandicraft.vercel.app/images/cotton-suits/cs-002-front.webp'])assert.ok(text.includes(part),part);assert.ok(dialog.querySelector('img[src="/images/cotton-suits/cs-002-front.webp"]'));const link=dialog.querySelector('a[href^="https://wa.me/"]');assert.ok(link);assert.equal(new URL(link.href).pathname,'/917006641368');for(const part of ['Test Customer','Crimson cotton Aari suit','Size M','Qty 2','190001','UPI','₹2,400'])assert.ok(ticket.textContent.includes(part),part);assert.equal(ticket.querySelectorAll('a').length,2);for(const a of ticket.querySelectorAll('a'))assert.ok(text.includes(a.href));await act(async()=>dialog.querySelector('.order-edit-details').click());assert.equal(dialog.open,false);assert.equal(host.querySelector('input[name="name"]').value,'Test Customer')});

test('delivery and payment are separate steps and editing retains customer entries',async()=>{
 const host=await mount();
 assert.equal(host.querySelectorAll('input[name="payment-preference"]').length,0);
 await fill(host);
 assert.equal(host.querySelectorAll('input[name="payment-preference"]').length,0);
 assert.equal(host.querySelectorAll('input[name="delivery-preference"]').length,3);
 assert.equal(host.querySelector('input[name="address"]'),null);
 assert.equal(host.querySelector('input[value="Post"]').checked,true);
 await act(async()=>host.querySelector('.checkout-delivery-recap button').click());
 assert.equal(host.querySelector('input[name="name"]').value,'Test Customer');
 assert.equal(host.querySelector('input[name="pincode"]').value,'190001');
 await act(async()=>host.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true})));
 assert.equal(host.querySelector('input[value="UPI"]').checked,true);
});
test('delivery is required after payment and persists when editing payment',async()=>{
 const host=await mount();await fill(host);
 await act(async()=>host.querySelector('input[value="Delivery courier"]').click());
 await act(async()=>host.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true})));
 assert.equal(host.querySelector('dialog').open,true);
 assert.ok(host.querySelector('.kh-ticket').textContent.includes('Delivery courier'));
 assert.ok(host.querySelector('.order-review-summary').textContent.includes('Delivery courier'));
 await act(async()=>host.querySelector('[aria-label="Close order review"]').click());
 assert.equal(host.querySelector('input[value="Delivery courier"]').checked,true);
});

test('payment and delivery validate independently and preserve selections across back navigation',async()=>{
 const host=await mount();await fill(host);
 await act(async()=>host.querySelector('.checkout-back').click());
 assert.equal(host.querySelector('[data-step]').dataset.step,'payment');
 assert.equal(host.querySelector('input[value="UPI"]').checked,true);
 assert.equal(host.querySelector('[name="delivery-preference"]'),null);
 await act(async()=>host.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true})));
 assert.equal(host.querySelector('[data-step]').dataset.step,'delivery');
 assert.equal(host.querySelector('input[value="Post"]').checked,true);
 assert.equal(host.querySelector('[name="payment-preference"]'),null);
});
