const fs=require('fs'),path=require('path'),sharp=require('sharp');
(async()=>{
 const report=[];
 const files=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);
 const sources=files('public/images').filter(f=>!f.includes(path.sep+'thumbs'+path.sep)&&/\.webp$/.test(f)&&(/[/\\](bags|cotton-suits)[/\\]/.test(f)||/[/\\](model-5(?:-|\.)|shawl-(ivory|navy|red)(?:-|\.))/.test(f)));
 for(const file of sources){
  const target=path.join('public/images/thumbs',path.relative('public/images',file));fs.mkdirSync(path.dirname(target),{recursive:true});
  let quality=84,buffer;do{buffer=await sharp(file).resize({width:480,withoutEnlargement:true}).webp({quality,alphaQuality:95,effort:5}).toBuffer();quality-=4}while(buffer.length>99000&&quality>=52);
  fs.writeFileSync(target,buffer);report.push({file:target.replaceAll('\\','/'),bytes:buffer.length});
 }
 fs.writeFileSync('docs/product-thumbnails.json',JSON.stringify(report,null,2));console.log(report.length+' thumbnails; largest '+Math.max(...report.map(x=>x.bytes))+' bytes');
})().catch(e=>{console.error(e);process.exitCode=1});
