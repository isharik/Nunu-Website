import {test} from 'node:test';
import assert from 'node:assert/strict';
import {statSync} from 'node:fs';
import {resolve} from 'node:path';
import {decemberProducts} from '../src/december-products.ts';
import {products, pieceSequence, matchesCategory} from '../src/shop.ts';
test('December products keep the supplied group prices and distinct article IDs',()=>{
 assert.equal(decemberProducts.length,26);
 assert.equal(new Set(products.map(p=>p.id)).size,products.length);
 for(const p of decemberProducts){
  const expected=p.category==='Pherans'?[1200,900]:p.subcategory==='Duhardar fine wool'?[2500,2000]:[2000,1500];
  assert.deepEqual([p.mrp,p.price],expected);
  assert.ok(products.includes(p));
 }
 assert.equal(decemberProducts.filter(p=>p.category==='Pherans').length,19);
 assert.equal(decemberProducts.filter(p=>p.subcategory==='Duhardar fine wool').length,3);
 assert.equal(decemberProducts.filter(p=>p.subcategory==='Duhardar woolen').length,4);
});
test('each new product has the required studio views within the 200 KB budget',()=>{
 for(const p of decemberProducts){
  assert.equal(Boolean(p.garmentImage),p.category==='Pherans');
  assert.equal(p.sideImage,undefined);assert.equal(p.backImage,undefined);
  for(const image of [p.image,p.garmentImage].filter(Boolean)){
   const size=statSync(resolve('public',image!.slice(1))).size;
   assert.ok(size>1000&&size<=200000,p.id+' '+image);
  }
 }
});
test('new ranges remain scoped in filtered catalogs and piece navigation',()=>{
 for(const category of ['Pherans','Duhardar fine wool','Duhardar woolen']){
  const range=products.filter(p=>matchesCategory(p,category));
  assert.ok(range.length);
  for(const p of range)assert.deepEqual(pieceSequence(p,range),range);
 }
});
