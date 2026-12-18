import {test} from 'node:test';
import assert from 'node:assert/strict';
import {products,safeCart,productPrice} from '../src/shop.ts';
import {buildCheckoutMessage} from '../src/checkout.ts';
test('eight new cotton suits replace retired suit listings',()=>{
 const suits=products.filter(p=>p.category==='Suits');
 assert.equal(suits.length,8);
 for(const p of suits){assert(p.id.startsWith('CS-'));assert.equal(p.price,1200);assert.equal(p.mrp,1500);assert(p.sideImage&&p.backImage);assert.equal(productPrice(p),'₹1,200')}
 assert.equal(products.filter(p=>p.category==='Bags').length,32);
 assert(!products.some(p=>p.id==='KK-006'));
 assert.equal(safeCart([{productId:'KK-001',size:'M',quantity:1}]).length,0);
});
test('cotton suit enquiry includes the correct price, image and selected size',()=>{
 const c={name:'Test User',phone:'9876543210',address:'Test street address',city:'Srinagar',state:'Jammu and Kashmir',pincode:'190001',payment:'UPI'};
 const message=buildCheckoutMessage([{productId:'CS-002',size:'L',quantity:2}],c);
 for(const value of ['Crimson cotton Aari suit','₹1,200','₹2,400','Size: L','cs-002-front.webp'])assert(message.includes(value),value);
});
