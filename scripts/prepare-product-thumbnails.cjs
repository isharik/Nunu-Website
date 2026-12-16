const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

async function prepareProductThumbnails(root = process.cwd()) {
 const {productThumbnail} = await import('../src/lib/image-variants.mjs');
 const images = path.join(root, 'public/images');
 const report = [];
 async function files(dir) {
  return (await Promise.all((await fs.readdir(dir, {withFileTypes:true})).map(entry => {
   if (entry.name === 'thumbs' && dir === images) return [];
   const file = path.join(dir, entry.name);
   return entry.isDirectory() ? files(file) : [file];
  }))).flat();
 }
 for (const file of (await files(images)).sort()) {
  const source = '/images/' + path.relative(images, file).split(path.sep).join('/');
  const thumbnail = productThumbnail(source);
  if (!thumbnail) continue;
  const target = path.join(root, 'public', thumbnail);
  await fs.mkdir(path.dirname(target), {recursive:true});
  let buffer;
  for (let quality = 84; quality >= 52; quality -= 4) {
   buffer = await sharp(file).rotate().resize({width:480, withoutEnlargement:true})
    .webp({quality, alphaQuality:95, effort:5}).toBuffer();
   if (buffer.length <= 99000) break;
  }
  for (let width = 448; buffer.length > 99000 && width >= 320; width -= 32) {
   buffer = await sharp(file).rotate().resize({width, withoutEnlargement:true})
    .webp({quality:64, alphaQuality:95, effort:5}).toBuffer();
  }
  if (buffer.length > 99000) throw new Error('Thumbnail exceeds 99 KB after optimization: ' + source);
  await fs.writeFile(target, buffer);
  report.push({file:'public' + thumbnail, bytes:buffer.length});
 }
 await fs.mkdir(path.join(root, 'docs'), {recursive:true});
 await fs.writeFile(path.join(root, 'docs/product-thumbnails.json'), JSON.stringify(report, null, 2));
 console.log(report.length + ' thumbnails; largest ' + Math.max(0, ...report.map(x => x.bytes)) + ' bytes');
 return report;
}

module.exports = {prepareProductThumbnails};
if (require.main === module) prepareProductThumbnails().catch(error => {console.error(error);process.exitCode=1;});
