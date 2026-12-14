
import assert from "node:assert/strict";
import fs from "node:fs";
import {execFileSync} from "node:child_process";
const cfg=JSON.parse(fs.readFileSync("component-pack-map.json"));
assert.equal(cfg.components.length,7);
assert(!fs.existsSync("src"),"Root src is a Pages-generated compatibility route, not canonical source");
assert.equal(new Set(cfg.components.map(x=>x.tag)).size,7);
for(const {slug,directory,tag,packageName} of cfg.components){
 assert.equal(directory,slug);assert.equal(slug,tag);assert.match(slug,/^[a-z][a-z-]+$/);
 const base=directory+"/", p=JSON.parse(fs.readFileSync(base+"package.json"));
 assert.equal(p.name,packageName);assert.equal(packageName,"@brajesh31-dev/orbit-loom-ui-"+slug);
 assert.equal(p.license,"MIT");assert.equal(p.type,"module");assert.deepEqual(p.files,["index.js","styles.css","index.html","README.md","LICENSE"]);
 for(const f of p.files)assert(fs.statSync(base+f).isFile(),base+f);
 assert.equal(Object.keys(p.dependencies||{}).length,0);
 const js=fs.readFileSync(base+"index.js","utf8");
 assert(!/^\s*(import\b|export\s+\*\s+from)/m.test(js),"Standalone entry must not depend on another module");
 const css=fs.readFileSync(base+"styles.css","utf8");
 assert(!/@import/.test(css),"Standalone CSS cannot fetch other component styles");
 assert.match(fs.readFileSync(base+"index.html","utf8"),new RegExp("<"+tag+"(?:\\s|>)"));
 for(const src of [base+"index.js"])execFileSync(process.execPath,["--check",src],{stdio:"inherit"});
}
execFileSync(process.execPath,["--check","orbit-loom.js"],{stdio:"inherit"});
console.log("Seven independent component trees and the umbrella entry verified.");
