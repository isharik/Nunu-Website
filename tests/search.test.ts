import {test} from 'node:test';
import assert from 'node:assert/strict';
import {products,matchesSearch} from '../src/shop.ts';
test('category plurals and combinations find matching products',()=>{
 assert.equal(products.filter(p=>matchesSearch(p,'suits')).length,8);
 assert.equal(products.filter(p=>matchesSearch(p,'bags')).length,32);
 assert.equal(products.filter(p=>matchesSearch(p,'aqua suits')).length,1);
 assert.equal(products.filter(p=>matchesSearch(p,'CS-003')).length,1);
 assert.equal(products.filter(p=>matchesSearch(p,'no such item')).length,0);
});
