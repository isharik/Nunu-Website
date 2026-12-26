import {test} from 'node:test';
import assert from 'node:assert/strict';
import {statSync} from 'node:fs';
import sharp from 'sharp';
import {luxuryProducts} from '../src/luxury.ts';
import {productThumbnail} from '../src/lib/image-variants.mjs';

test('the 18 replacement shawls use blue assets while existing shawls and coats retain their images',()=>{
 const replacements=luxuryProducts.filter(p=>p.image.includes('/blue/'));
 assert.equal(replacements.length,18);
 assert.ok(replacements.every(p=>p.category==='Shawls'));
 for(const p of luxuryProducts){
  const n=Number(p.id.slice(3)),blue=(n>=7&&n<=17)||(n>=21&&n<=27);
  assert.equal(p.image,'/images/luxury/'+(blue?'blue/':'')+p.id.toLowerCase()+'.webp');
  assert.ok(statSync('public'+p.image).size>1000);
  assert.ok(statSync('public'+productThumbnail(p.image)).size<=100000);
 }
});

test('every replacement has six HD tiles that reconstruct the same image as its preview',async()=>{
 for(const p of luxuryProducts.filter(p=>p.image.includes('/blue/'))){
  const tiles=[];
  for(let i=0;i<6;i++){
   const input='public'+p.image.replace('/luxury/','/luxury/zoom/').replace('.webp','-'+i+'.webp');
   const meta=await sharp(input).metadata();
   assert.deepEqual([meta.width,meta.height],[512,512],p.id+' tile '+i);
   tiles.push({input,left:i%2*512,top:Math.floor(i/2)*512});
  }
  const composite=await sharp({create:{width:1024,height:1536,channels:3,background:'#19252e'}}).composite(tiles).png().toBuffer();
  const tilePixels=await sharp(composite).resize(120,180).removeAlpha().raw().toBuffer();
  const previewPixels=await sharp('public'+p.image).resize(120,180).removeAlpha().raw().toBuffer();
  const difference=tilePixels.reduce((sum,v,i)=>sum+Math.abs(v-previewPixels[i]),0)/tilePixels.length;
  assert.ok(difference<8,p.id+' preview and HD zoom differ by '+difference);
 }
});
