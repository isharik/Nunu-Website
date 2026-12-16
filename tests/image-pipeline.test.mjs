import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {createRequire} from 'node:module';
import {productThumbnail} from '../src/lib/image-variants.mjs';
const require=createRequire(import.meta.url);
const sharp=require('sharp');
sharp.cache(false);
const {prepareProductThumbnails}=require('../scripts/prepare-product-thumbnails.cjs');

test('a new category gets size-bounded responsive images without modifying originals',async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'kh-image-pipeline-'));
 try{
  const category=path.join(root,'public/images/future-category');
  await fs.mkdir(category,{recursive:true});
  const photo=await sharp({create:{width:1800,height:2400,channels:3,background:'#c6b8a1'}}).jpeg({quality:96}).toBuffer();
  const transparent=await sharp({create:{width:100,height:140,channels:4,background:{r:180,g:110,b:60,alpha:0.4}}}).png().toBuffer();
  await fs.writeFile(path.join(category,'new-piece.jpg'),photo);
  await fs.writeFile(path.join(category,'cutout.png'),transparent);
  await fs.writeFile(path.join(category,'logo.svg'),'<svg xmlns="http://www.w3.org/2000/svg"/>');
  await fs.mkdir(path.join(root,'public/images/thumbs/ignored'),{recursive:true});
  await fs.writeFile(path.join(root,'public/images/thumbs/ignored/existing.webp'),transparent);
  const report=await prepareProductThumbnails(root);
  assert.equal(report.length,2);
  for(const source of ['/images/future-category/new-piece.jpg','/images/future-category/cutout.png']){
   const file=path.join(root,'public',productThumbnail(source));
   const result=await sharp(await fs.readFile(file)).metadata();
   assert.equal(result.format,'webp');
   assert.ok((await fs.stat(file)).size<=99000);
   assert.ok(result.width<=480);
  }
  assert.equal((await sharp(await fs.readFile(path.join(root,'public',productThumbnail('/images/future-category/cutout.png')))).metadata()).hasAlpha,true);
  assert.equal((await sharp(await fs.readFile(path.join(root,'public',productThumbnail('/images/future-category/cutout.png')))).metadata()).width,100);
  assert.deepEqual(await fs.readFile(path.join(category,'new-piece.jpg')),photo);
  assert.deepEqual(await fs.readFile(path.join(category,'cutout.png')),transparent);
 }finally{await fs.rm(root,{recursive:true,force:true,maxRetries:5,retryDelay:200})}
});
test('variant URLs support future folders and avoid remote images and generated files',()=>{
 assert.equal(productThumbnail('/images/new collection/photo.JPG'),'/images/thumbs/new collection/photo.JPG.webp');
 assert.equal(productThumbnail('/images/future/piece.webp'),'/images/thumbs/future/piece.webp');
 assert.equal(productThumbnail('/images/thumbs/future/piece.webp'),null);
 assert.equal(productThumbnail('https://example.com/photo.jpg'),null);
 assert.equal(productThumbnail('/images/logo.svg'),null);
});
