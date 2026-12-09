import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd();
async function files(dir){return (await Promise.all((await fs.readdir(dir,{withFileTypes:true})).map(entry=>entry.isDirectory()?files(path.join(dir,entry.name)):[path.join(dir,entry.name)]))).flat()}
const sources=(await files(path.join(root,'src'))).filter(file=>/\.(tsx?|css)$/.test(file));sources.push(path.join(root,'index.html'));
const references=new Set();for(const file of sources){const text=await fs.readFile(file,'utf8');for(const match of text.matchAll(/\/images\/[\w.-]+\.(?:webp|png|jpe?g|svg)/g))references.add(match[0])}
for(const reference of references)await fs.access(path.join(root,'public',reference));
const images=await files(path.join(root,'public/images'));
if(process.argv.includes('--dist'))for(const image of images){const relative=path.relative(path.join(root,'public'),image),built=path.join(root,'dist',relative);assert.deepEqual(await fs.readFile(built),await fs.readFile(image),'Built image differs or is missing: '+relative)}
console.log(`${references.size} image references resolve; ${images.length} image files ${process.argv.includes('--dist')?'are present in the production build':'are available locally'}.`);
