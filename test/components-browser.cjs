
const {chromium}=require(process.env.ORBIT_PLAYWRIGHT_PATH||"playwright-core");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const {pathToFileURL}=require("node:url");
const path=require("node:path");
const root=process.cwd();
const {components}=JSON.parse(fs.readFileSync("component-pack-map.json","utf8"));
const tags=components.map(x=>x.tag);
const url=p=>pathToFileURL(path.join(root,p)).href;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_BIN,headless:true,args:["--no-sandbox","--disable-dev-shm-usage","--allow-file-access-from-files"]});
 const errors=[];
 try{
  for(const mode of ["normal","reduced"]){
   const page=await browser.newPage({reducedMotion:mode==="reduced"?"reduce":"no-preference",viewport:{width:1024,height:850}});
   page.on("pageerror",error=>errors.push(error.message));
   await page.goto(url("test/browser.html")+"?motion="+mode);
   await page.waitForFunction(()=>document.body.dataset.result!=="pending",null,{timeout:9000});
   assert.equal(await page.locator("body").getAttribute("data-result"),"pass",await page.locator("#result").textContent());
   await page.close();
  }
  for(const {slug,tag} of components){
   const page=await browser.newPage({viewport:{width:375,height:760},hasTouch:true,reducedMotion:"reduce"});
   page.setDefaultTimeout(6500);page.on("pageerror",error=>errors.push(error.message));
   await page.goto(url("site/"+slug+"/index.html"));
   await page.waitForFunction(tag=>!!customElements.get(tag),tag);
   assert.deepEqual(await page.evaluate(tags=>tags.filter(t=>customElements.get(t)),tags),[tag]);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,slug+" mobile width");
   switch(tag){
    case "orbit-switch": {const input=page.getByRole("switch",{name:"Tracking enabled"});await input.press("Space");assert.equal(await input.getAttribute("aria-checked"),"true");break}
    case "vector-selector": {const input=page.getByRole("radio",{name:"Steady"});await input.focus();await page.keyboard.press("ArrowRight");assert.equal(await page.locator(tag).getAttribute("data-vector"),"outward");break}
    case "orbit-meter": {const input=page.getByRole("slider",{name:"Sync level"});await input.press("End");assert.equal(await page.locator("output").textContent(),"100%");break}
    case "beacon-disclosure": await page.locator("summary").press("Space");assert(await page.locator("details").getAttribute("open")!==null);break;
    case "tether-tabs": await page.getByRole("tab",{name:"Map"}).press("End");assert.equal(await page.getByRole("tab",{name:"Log"}).getAttribute("aria-selected"),"true");break;
    case "thread-notice": await page.getByRole("button",{name:"Secure thread"}).click();assert.match(await page.getByRole("status").textContent(),/Thread secured/);await page.getByRole("button",{name:"Dismiss notice"}).click();assert.equal(await page.locator(".notice-close").isVisible(),false);break;
    case "phase-alignment": {
     const root=page.locator(tag), ref=root.getByRole("slider",{name:"Reference bearing"}), obs=root.getByRole("slider",{name:"Observed bearing"});
     const lock=root.getByRole("button",{name:"Lock phase"});assert.equal(await lock.isEnabled(),false);
     await ref.press("Home");await obs.press("End");
     assert.equal(await root.locator("output").textContent(),"−1°");
     assert.equal(await lock.isEnabled(),true);
     await lock.press("Space");assert.equal(await ref.isEnabled(),false);assert.match(await root.getByRole("status").textContent(),/Phase locked/);
     assert.equal(await root.locator(".phase-lamp").evaluate(e=>getComputedStyle(e).animationName),"none");
     await root.getByRole("button",{name:"Unlock phase"}).press("Space");assert.equal(await ref.isEnabled(),true);assert.equal(await obs.inputValue(),"359");await root.getByRole("button",{name:"Lock phase"}).tap();assert.equal(await obs.isEnabled(),false);break;
    }
    case "loom-tether": await page.getByRole("button",{name:"Link to Echo"}).click();assert.equal(await page.locator(".loom-tether-console").getAttribute("data-beat"),"confirmed");break;
   }
   await page.close();
  }
  const page=await browser.newPage();await page.goto(url("site/index.html"));
  await page.waitForFunction(()=>!!customElements.get("loom-tether"));
  const aliases=await page.evaluate(async paths=>{
   const umbrella=await import(paths[0]), tether=await import(paths[1]);
   const css=await fetch(paths[2]).then(r=>r.text()).catch(()=>null);
   return [Object.keys(umbrella.components).length,typeof tether.LoomTether,typeof umbrella.clamp,typeof umbrella.nextTab,css];
  },[url("site/src/orbit-loom.js"),url("site/src/loom-tether.js"),url("site/src/orbit-loom.css")]);
  assert.deepEqual(aliases.slice(0,4),[6,"function","function","function"]);
  assert.match(aliases[4]??fs.readFileSync("site/src/orbit-loom.css","utf8"),/\.\.\/styles\.css/);
  assert.deepEqual(errors,[]);
  console.log("Gallery fixture in normal and reduced motion; "+components.length+" isolated registries at 375px; keyboard, touch, and live-build legacy URLs verified.");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
