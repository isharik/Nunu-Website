const fs=require('fs'),sharp=require('sharp');
(async()=>{
 const rows=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 fs.mkdirSync('public/images/cotton-suits',{recursive:true});
 const report=[];
 for(const {i,view,path} of rows){
  let data,quality=92;
  for(;quality>=60;quality-=4){
   data=await sharp(path).resize({width:900,height:1350,fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).webp({quality,alphaQuality:95,effort:6}).toBuffer();
   if(data.length<195000)break;
  }
  if(data.length>200000)throw Error('Oversize '+i+' '+view);
  const file='public/images/cotton-suits/cs-'+String(i+1).padStart(3,'0')+'-'+view+'.webp';
  fs.writeFileSync(file,data);report.push({file,bytes:data.length,quality,width:900,height:1350});
 }
 fs.writeFileSync('docs/cotton-image-sizes.json',JSON.stringify(report,null,2));
 console.log(report.length+' images, largest '+Math.max(...report.map(p=>p.bytes))+' bytes.');
})().catch(e=>{console.error(e);process.exitCode=1});
