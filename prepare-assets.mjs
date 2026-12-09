import sharp from 'sharp';
import {readdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const source=path.resolve('../generated-images');
const report=[];
for(const name of await readdir(source)){
 if(!name.endsWith('.png'))continue;
 const destination=path.join('public/images',name.replace('.png','.webp'));
 const result=await sharp(path.join(source,name)).resize({width:name==='valley.png'?1920:850,withoutEnlargement:true}).webp({quality:88,alphaQuality:100,effort:6}).toFile(destination);
 report.push({file:destination,bytes:result.size,width:result.width,height:result.height});
}
await writeFile('asset-report.json',JSON.stringify(report,null,2));
console.log(report);
