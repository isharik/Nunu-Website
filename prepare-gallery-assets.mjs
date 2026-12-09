import sharp from 'sharp';
import {copyFile,mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const source='C:/Users/shari/.codex/generated_images/01a259cb-7ce7-7800-a005-71032bc18ceb';
const sheets={
 'model-0':'exec-1fcd615f-c8e4-47d6-8c42-7cbb7ac3dfe9.png',
 'model-1':'exec-a6a5a0b5-897a-4c5e-8c4c-7794ea14718a.png',
 'model-2':'exec-e24a7538-c326-4d65-b81a-a458eaa4d046.png',
 'model-3':'exec-d0e5aebf-566a-4aa0-a627-37a445b751d7.png',
 'model-4':'exec-cad9264d-ffed-4a31-89f8-a3a9903e4f79.png',
 'model-5':'exec-73a5070c-409d-4fa9-a265-3e26fc75a2ab.png',
 'shawl-ivory':'exec-40384804-d108-479a-bc34-f2237d0b4582.png',
 'shawl-navy':'exec-dd9ff731-43fa-4542-9010-1e4527a10523.png',
 'shawl-red':'exec-6edda8b8-2560-4d9e-b5bc-3bb587abc1d6.png',
};
await mkdir('../generated-images/gallery-sheets',{recursive:true});
const report=[];
for(const [name,file] of Object.entries(sheets)){
 const input=path.join(source,file);
 await copyFile(input,`../generated-images/gallery-sheets/${name}-views.png`);
 const {width,height}=await sharp(input).metadata();
 const half=Math.floor(width/2);
 for(const [view,left,w] of [['side',0,half],['back',half,width-half]]){
  const result=await sharp(input).extract({left,top:0,width:w,height}).resize({width:850,height:1275,fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).webp({quality:91,alphaQuality:100,effort:5}).toFile(`public/images/${name}-${view}.webp`);
  report.push({name,view,bytes:result.size});
 }
}
await writeFile('gallery-asset-report.json',JSON.stringify(report,null,2));
console.log(report);
