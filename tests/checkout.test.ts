import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildCheckoutMessage,checkoutErrors,type CheckoutCustomer} from '../src/checkout.ts';
import {whatsappOrderUrl} from '../src/shop.ts';
const customer:CheckoutCustomer={name:'Test Customer',phone:'9876543210',address:'Test house, sample street',city:'Srinagar',state:'Jammu & Kashmir',pincode:'190001',payment:'UPI',delivery:'Post'};
test('complete customer details can reach review',()=>assert.deepEqual(checkoutErrors(customer),{}));
test('incomplete details and a malformed PIN are rejected',()=>{const errors=checkoutErrors({...customer,name:'',address:'',pincode:'01234',payment:''});for(const field of ['name','address','pincode','payment'] as const)assert.ok(errors[field])});
test('an order carries customer, product, size, payment and image details',()=>{const message=buildCheckoutMessage([{productId:'KS-002',size:'One size',quantity:2}],customer,'Gift wrap please','https://shop.example');for(const part of ['Test Customer','190001','UPI','KS-002','One size','Quantity: 2','https://shop.example/images/regular-shawl-2.webp','Gift wrap please'])assert.ok(message.includes(part))});
test('local-only image URLs are not leaked into an order',()=>{const message=buildCheckoutMessage([{productId:'CS-001',size:'M',quantity:1}],customer,'',null);assert.ok(!message.includes('127.0.0.1'));assert.ok(!message.includes('Image:'))});
test('special characters survive WhatsApp message encoding',()=>{const message=buildCheckoutMessage([{productId:'CS-001',size:'M',quantity:1}],{...customer,name:'Test & Customer'},'',null);const url=whatsappOrderUrl('919999999999',message)!;assert.equal(new URL(url).searchParams.get('text'),message)});
import {deliveryPreferences} from '../src/checkout.ts';
test('all delivery options validate and appear in the WhatsApp order',()=>{
 for(const delivery of deliveryPreferences){
  const details={...customer,delivery};
  assert.deepEqual(checkoutErrors(details),{});
  assert.ok(buildCheckoutMessage([{productId:'KS-002',size:'One size',quantity:1}],details).includes('*DELIVERY PREFERENCE*\n'+delivery));
 }
 assert.ok(checkoutErrors({...customer,delivery:''}).delivery);
 assert.ok(checkoutErrors({...customer,delivery:'Unlisted service'}).delivery);
});
test('mixed main and Luxury orders identify sections and keep rates and variants accurate',()=>{
 const message=buildCheckoutMessage([{productId:'KS-008',size:'One size · Black',quantity:2},{productId:'LX-001',size:'One size',quantity:1}],customer);
 for(const text of ['Main collection / Shawls & wraps / Plain woolen reversible','The Luxury Edit','Colour: Black','Quantity: 2','Unit price: ₹2,362.50','Line total: ₹4,725','MRP per piece: ₹3,150','Total pieces: 3','Shipping: To be confirmed'])assert.ok(message.includes(text),text);
});

import {publicOrigin} from '../src/shop.ts';
test('backup hosting keeps order links on its public origin',()=>{
 assert.equal(publicOrigin('', 'https://kashmir-backup.pages.dev'),'https://kashmir-backup.pages.dev');
 assert.equal(publicOrigin('https://custom.example','https://kashmir-backup.pages.dev'),'https://custom.example');
 assert.equal(publicOrigin('', 'http://127.0.0.1:5175'),'https://kashmirhandicraft.vercel.app');
});
