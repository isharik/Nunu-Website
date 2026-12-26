import {test} from 'node:test';
import assert from 'node:assert/strict';
import {collectionGroups,bagCategories,matchesCategory,pieceSequence,products} from '../src/shop.ts';

for(const category of ['Shawls','Jackets','Suits','Bags',...bagCategories]){
 test('piece navigation stays within '+category,()=>{
  const items=products.filter(item=>matchesCategory(item,category));
  assert.ok(items.length);
  for(const item of items){
   const sequence=pieceSequence(item,items);
   assert.deepEqual(sequence,items);
   assert.equal(sequence[sequence.indexOf(items[0])-1],undefined);
   assert.equal(sequence[sequence.indexOf(items.at(-1)!)+1],undefined);
  }
 });
}

test('mixed results and direct links never cross product categories',()=>{
 for(const item of products){
  assert.deepEqual(pieceSequence(item),products.filter(p=>p.category===item.category));
 }
});

test('filtered results retain their displayed order and omit unrelated products',()=>{
 const results=products.filter(p=>p.category==='Shawls').reverse();
 const wraps=results.filter(p=>p.category==='Shawls');
 assert.equal(wraps.length,15);
 assert.deepEqual(pieceSequence(wraps[0],results),wraps);
 assert.deepEqual(pieceSequence(wraps[0],[]),[wraps[0]]);
});

test('All pieces follows the storefront order and lists every product once',()=>{
 const groups=collectionGroups(products);
 assert.deepEqual(groups.map(g=>g.category),['Suits','Shawls','Kurtis','Jackets','Pherans','Bags']);
 assert.deepEqual(groups.flatMap(g=>g.pieces.map(p=>p.id)).sort(),products.map(p=>p.id).sort());
});
test('filtered groups omit empty sections and preserve the displayed sort',()=>{
 const results=products.filter(p=>['Bags','Shawls'].includes(p.category)).reverse();
 const groups=collectionGroups(results);
 assert.deepEqual(groups.map(g=>g.title),['Shawls & wraps','The bag collection']);
 for(const group of groups)assert.deepEqual(group.pieces,pieceSequence(group.pieces[0],results));
});
