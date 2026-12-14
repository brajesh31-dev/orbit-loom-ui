
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import fs from "node:fs";
import path from "node:path";
const out="site", catalog=JSON.parse(fs.readFileSync("component-pack-map.json"));
const commit=process.env.GITHUB_SHA||null;
if(commit!==null)assert.match(commit,/^[a-f0-9]{40}$/);
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
for(const f of ["index.html","gallery.css","orbit-loom.js","styles.css","component-pack-map.json","llms.txt","llm.txt"])fs.copyFileSync(f,path.join(out,f));
for(const {directory} of catalog.components){
 assert.match(directory,/^[a-z][a-z-]+$/);
 fs.mkdirSync(path.join(out,directory));
 for(const f of ["index.html","styles.css","index.js","README.md","LICENSE"])fs.copyFileSync(path.join(directory,f),path.join(out,directory,f));
}
const legacy=path.join(out,"src");fs.mkdirSync(legacy);
fs.writeFileSync(path.join(legacy,"orbit-loom.js"),'export * from "../orbit-loom.js";\n');
fs.writeFileSync(path.join(legacy,"orbit-loom.css"),'@import url("../styles.css");\n');
fs.writeFileSync(path.join(legacy,"loom-tether.js"),'export * from "../loom-tether/index.js";\n');
fs.writeFileSync(path.join(out,".nojekyll"),"");
fs.writeFileSync(path.join(out,"version.json"),JSON.stringify({commit})+"\n");
if(fs.existsSync("component-dist/index.json")){
 const index=JSON.parse(fs.readFileSync("component-dist/index.json"));
 assert.equal(index.components.length,catalog.components.length);
 const downloads=path.join(out,"downloads","components");fs.mkdirSync(downloads,{recursive:true});
 for(const item of index.components){
  const pin=catalog.components.find(x=>x.slug===item.slug);assert.equal(item.packageName,pin?.packageName);
  const manifest=JSON.parse(fs.readFileSync(path.join(pin.directory,"package.json")));assert.equal(item.version,manifest.version);
  assert.match(item.filename,/^[\w.-]+\.tgz$/);
  const file=fs.readFileSync(path.join("component-dist",item.filename));
  assert.equal(createHash("sha256").update(file).digest("hex"),item.sha256);
  fs.writeFileSync(path.join(downloads,item.filename),file);
 }
 for(const f of ["index.json","SHA256SUMS"])fs.copyFileSync(path.join("component-dist",f),path.join(downloads,f));
}
console.log("Built Pages gallery, standalone component routes, and forwarders for legacy /src/ URLs.");
