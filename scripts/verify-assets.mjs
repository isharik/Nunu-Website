import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd();
async function files(dir){return (await Promise.all((await fs.readdir(dir,{withFileTypes:true})).map(entry=>entry.isDirectory()?files(path.join(dir,entry.name)):[path.join(dir,entry.name)]))).flat()}
const sources=(await files(path.join(root,'src'))).filter(file=>/\.(tsx?|css)$/.test(file));sources.push(path.join(root,'index.html'));
const references=new Set();for(const file of sources){const text=await fs.readFile(file,'utf8');for(const match of text.matchAll(/\/(?:images|films)\/[\w./-]+\.(?:webp|png|jpe?g|svg|mp4)/g))references.add(match[0])}
for(const reference of references)await fs.access(path.join(root,'public',reference));
const media=[...await files(path.join(root,'public/images')), ...await files(path.join(root,'public/films'))];
if(process.argv.includes('--dist'))for(const asset of media){
  const relative=path.relative(path.join(root,'public'),asset),built=path.join(root,'dist',relative);
  assert.deepEqual(await fs.readFile(built),await fs.readFile(asset),'Built media differs or is missing: '+relative);
}
console.log(`${references.size} media references resolve; ${media.length} media files ${process.argv.includes('--dist')?'are present in the production build':'are available locally'}.`);

const bags=media.filter(file=>file.includes(path.sep+'bags'+path.sep));
for(const file of bags)assert((await fs.stat(file)).size<=200000,'Bag image exceeds 200 KB: '+file);
console.log(bags.length+' bag images checked against the 200 KB limit.');

const cotton=media.filter(file=>file.includes(path.sep+'cotton-suits'+path.sep)&&!file.includes(path.sep+'thumbs'+path.sep));
for(const file of cotton)assert((await fs.stat(file)).size<=200000,'Cotton image exceeds 200 KB: '+file);
assert.equal(cotton.length,24,'Cotton collection needs eight complete front / side / back sets');
console.log(cotton.length+' cotton suit images verified.');

const thumbnails=media.filter(file=>file.includes(path.sep+'thumbs'+path.sep));
for(const file of thumbnails)assert((await fs.stat(file)).size<=100000,'Thumbnail exceeds 100 KB: '+file);
for(const reference of references){if(/^\/images\/(?:bags\/|cotton-suits\/|model-5(?:-|\.)|shawl-(?:ivory|navy|red)(?:-|\.))/.test(reference))await fs.access(path.join(root,'public',reference.replace('/images/','/images/thumbs/')))}
console.log(thumbnails.length+' responsive thumbnails verified.');
