import {test} from 'node:test';
import assert from 'node:assert/strict';
import {products,safeCart,buildOrderMessage,matchesCategory} from '../src/shop.ts';
test('bag inventory retains category prices and a single image per product',()=>{
 const bags=products.filter(p=>p.category==='Bags');
 assert.equal(bags.length,32);
 assert.equal(bags.filter(p=>matchesCategory(p,'Leather sling bags')).length,23);
 for(const p of bags){
   assert(!p.sideImage&&!p.backImage);
   assert.equal(p.price,p.subcategory==='Crewel hand bags'?250:p.subcategory==='Leather pouches'?300:450);
   assert(!p.mrp||p.mrp>p.price!);
 }
});
test('bags accept one size and include price and quantity totals in the enquiry',()=>{
 const cart=[{productId:'BG-002',size:'One size',quantity:2}];
 assert.deepEqual(safeCart(cart),cart);
 assert.equal(safeCart([{...cart[0],size:'M'}]).length,0);
 const message=buildOrderMessage(cart);
 assert.match(message,/Unit price: ₹450/);
 assert.match(message,/Line total: ₹900/);
});
