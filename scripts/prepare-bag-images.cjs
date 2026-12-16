const fs=require('fs'),sharp=require('sharp');
(async()=>{
 const sources=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 fs.mkdirSync('public/images/bags',{recursive:true});
 const report=[];
 for(const {index,path} of sources){
  let image,quality=92;
  for(;quality>=64;quality-=4){
   image=await sharp(path).resize({width:1100,height:1375,fit:'contain',background:'#f6f1e8'}).webp({quality,effort:6}).toBuffer();
   if(image.length<195000)break;
  }
  if(image.length>200000)throw Error('Cannot meet image budget for '+index);
  const output='public/images/bags/bag-'+String(index).padStart(3,'0')+'.webp';
  fs.writeFileSync(output,image);
  report.push({file:output,bytes:image.length,quality,width:1100,height:1375});
 }
 fs.writeFileSync('docs/bag-image-sizes.json',JSON.stringify(report,null,2));
 console.log('Exported '+report.length+' images. Largest '+Math.max(...report.map(x=>x.bytes))+' bytes.');
})().catch(e=>{console.error(e);process.exitCode=1});
