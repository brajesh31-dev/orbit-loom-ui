const Base=globalThis.HTMLElement??class {};
export const stations=Object.freeze([
 Object.freeze({id:"vesper",name:"Vesper",x:127,y:95,note:"Long-range signal acquired."}),
 Object.freeze({id:"lumen",name:"Lumen",x:326,y:81,note:"The Lumen relay is illuminated."}),
 Object.freeze({id:"echo",name:"Echo",x:316,y:206,note:"Echo returned a stable signal."})
]);
export const home=Object.freeze({x:129,y:214});
export function nearestStation(x,y,radius=43) {
 let best=null,limit=radius*radius;
 for(const station of stations){const d=(station.x-x)**2+(station.y-y)**2;if(d<=limit){best=station;limit=d}}
 return best;
}
export function springStep(x,velocity,target,dt,stiffness=245,damping=23){
 const time=Math.min(Math.max(dt,0),1/60);
 velocity+=(stiffness*(target-x)-damping*velocity)*time;
 return [x+velocity*time,velocity];
}
const svgNS="http://www.w3.org/2000/svg";
const graphic=`<svg class="loom-tether-map" viewBox="0 0 440 280" aria-hidden="true"><g class="loom-tether-guides" fill="none"><ellipse cx="220" cy="140" rx="163" ry="91" transform="rotate(-10 220 140)"/><ellipse cx="220" cy="140" rx="129" ry="43" transform="rotate(24 220 140)"/><path d="M127 95L326 81 316 206 129 214Z M127 95L316 206M326 81L129 214"/></g><g class="loom-tether-stars"><path d="M57 123h10m-5-5v10M385 117h12m-6-6v12M195 53h10m-5-5v10M236 233h8m-4-4v8M76 189h7m-3-4v8M369 232h9m-4-4v8"/></g><path class="loom-tether-trail"/><path class="loom-tether-sheath"/><path class="loom-tether-line"/> <path class="loom-tether-packet" pathLength="100"/><g class="loom-tether-base"><circle cx="129" cy="214" r="15"/><path d="M117 214h24m-12-12v24"/><circle class="loom-tether-home" cx="129" cy="214" r="8"/></g><g class="loom-tether-stations"></g><g class="loom-tether-pulse" aria-hidden="true"><circle r="13"/><circle r="20"/><circle r="26"/></g></svg>`;
export class LoomTether extends Base {
 connectedCallback(){
  if(this.mounted)return;this.mounted=true;
  this.innerHTML='<div class="loom-tether-console" data-mode="idle"><div class="loom-tether-heading"><span>✶ RELAY FIELD</span><span class="loom-tether-instrument" aria-hidden="true">DRAG TO LINK</span></div><div class="loom-tether-field">'+graphic+'<button type="button" class="loom-tether-handle" aria-label="Relay handle: use arrow keys to choose a station, then Enter to link"><span aria-hidden="true"><i></i></span></button></div><div class="loom-tether-footer"><p class="loom-tether-status" role="status">No station linked.</p><div class="loom-tether-choices" role="group" aria-label="Link directly to a station"></div></div></div>';
  this.console=this.querySelector(".loom-tether-console");
  this.field=this.querySelector(".loom-tether-field");
  this.handle=this.querySelector(".loom-tether-handle");
  this.line=this.querySelector(".loom-tether-line");
  this.trail=this.querySelector(".loom-tether-trail");this.sheath=this.querySelector(".loom-tether-sheath");this.packet=this.querySelector(".loom-tether-packet");this.instrument=this.querySelector(".loom-tether-instrument");
  this.pulse=this.querySelector(".loom-tether-pulse");
  this.message=this.querySelector(".loom-tether-status");
  this.choices=this.querySelector(".loom-tether-choices");
  this.plate=this.querySelector(".loom-tether-stations");
  this.pos={...home};this.target={...home};this.velocity={x:0,y:0};
  this.samples=[];this.links=new Map();this.choiceButtons=new Map();this.focused=-1;
  this.motion=matchMedia("(prefers-reduced-motion: reduce)");
  for(const s of stations){
   const g=document.createElementNS(svgNS,"g");g.dataset.station=s.id;g.setAttribute("transform",`translate(${s.x} ${s.y})`);
   g.innerHTML='<circle class="station-area" r="29"/><circle class="station-ring" r="17"/><path class="station-jaw station-jaw-left" d="M-20-11h9v5h-4v12h4v5h-9Z"/><path class="station-jaw station-jaw-right" d="M20-11h-9v5h4v12h-4v5h9Z"/><path class="station-star" d="M0-12 3-3 12 0 3 3 0 12-3 3-12 0-3-3Z"/><text y="-30" text-anchor="middle"></text>';
   g.querySelector("text").textContent=s.name;
   this.plate.append(g);this.links.set(s.id,g);
   const b=document.createElement("button");b.type="button";b.textContent=s.name;b.setAttribute("aria-label","Link to "+s.name);b.setAttribute("aria-pressed","false");
   b.addEventListener("click",()=>this.link(s,"keyboard-or-button"));this.choices.append(b);this.choiceButtons.set(s.id,b);
  }
  this.handle.addEventListener("pointerdown",e=>this.pickup(e));
  this.handle.addEventListener("pointermove",e=>this.drag(e));
  this.handle.addEventListener("pointerup",e=>this.drop(e));
  this.handle.addEventListener("pointercancel",e=>{if(e.pointerId===this.pointer)this.cancel()});
  this.handle.addEventListener("lostpointercapture",e=>{if(e.pointerId===this.pointer)this.cancel()});
  this.handle.addEventListener("keydown",e=>this.key(e));
  this.handle.addEventListener("click",e=>{
   if(e.detail!==0)return;
   this.link(stations[this.focused<0?0:this.focused],"keyboard-or-button");
  });
  this.render();
 }
 disconnectedCallback(){
  this.cancel();
  cancelAnimationFrame(this.frame);
  this.frame=0;this.previous=0;
  this.pos={...this.target};this.samples=[];this.velocity={x:0,y:0};this.render();
 }
 emit(detail){this.dispatchEvent(new CustomEvent("loom-tether",{detail,bubbles:true,composed:true}))}
 coords(e){
  const b=this.field.getBoundingClientRect();
  return {x:Math.max(0,Math.min(440,(e.clientX-b.left)*440/(b.width||1))),y:Math.max(0,Math.min(280,(e.clientY-b.top)*280/(b.height||1)))};
 }
 pickup(e){
  if(!e.isPrimary||e.button!==0||this.pointer!==undefined)return;
  this.pointer=e.pointerId;this.start=this.coords(e);this.focused=-1;
  this.handle.setPointerCapture(e.pointerId);this.handle.focus({preventScroll:true});
  this.console.dataset.mode="drag";this.console.dataset.beat="hold";this.instrument.textContent="CARRIER HELD";this.arrival=null;this.samples=[];this.target={...this.pos};this.grip={x:this.pos.x-this.start.x,y:this.pos.y-this.start.y};this.drawSoon();
 }
 drag(e){
  if(e.pointerId!==this.pointer)return;
  const p=this.coords(e);this.target={x:Math.max(0,Math.min(440,p.x+this.grip.x)),y:Math.max(0,Math.min(280,p.y+this.grip.y))};
  const station=nearestStation(p.x,p.y);this.preview(station);this.console.dataset.beat=station?"armed":"hold";this.instrument.textContent=station?station.name.toUpperCase()+" ARMED":"CARRIER UNDER TENSION";
  this.drawSoon();
 }
 releaseCapture(){
  const pointer=this.pointer;this.pointer=undefined;
  if(pointer!==undefined&&this.handle.hasPointerCapture(pointer))this.handle.releasePointerCapture(pointer);
 }
 drop(e){
  if(e.pointerId!==this.pointer)return;
  const point=this.coords(e),travel=Math.hypot(point.x-this.start.x,point.y-this.start.y);
  const station=nearestStation(point.x,point.y);
  this.releaseCapture();
  if(travel<6){this.retreat();return}
  if(station){this.link(station,"pointer");return}
  this.retreat("No relay in range. Returned to "+(this.committed?.name??"base")+".","miss");
  this.emit({outcome:"miss",station:this.committed?.id??null,source:"pointer"});
 }
 cancel(){
  if(!this.target)return;
  const active=this.pointer!==undefined||this.focused>=0;
  this.releaseCapture();this.focused=-1;
  if(active)this.retreat("Selection cancelled. The previous link is unchanged.");
 }
 retreat(text,mode="idle"){
  this.target={...(this.committed??home)};this.preview(null);this.console.dataset.mode=mode;this.console.dataset.beat=mode==="miss"?"return":"idle";this.instrument.textContent=mode==="miss"?"SIGNAL RETURNING":"DRAG TO LINK";this.arrival=null;
  if(text)this.message.textContent=text;
  this.drawSoon();
 }
 preview(station){
  for(const [id,group] of this.links)group.classList.toggle("ready",station?.id===id);
 }
 key(e){
  if(e.key==="Escape"){e.preventDefault();this.cancel();return}
  const direction=({ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1})[e.key];
  if(typeof direction!=="number")return;
  if(this.pointer!==undefined)return;
  e.preventDefault();
  const current=this.focused>=0?this.focused:stations.indexOf(this.committed);
  this.focused=current<0?(direction>0?0:stations.length-1):(current+direction+stations.length)%stations.length;
  const s=stations[this.focused];this.preview(s);this.message.textContent=s.name+" selected. Press Enter to link.";
 }
 link(station,source){
  if(this.pointer!==undefined)this.releaseCapture();
  this.focused=-1;this.committed=station;this.preview(null);this.target={...station};
  this.console.dataset.mode="locked";this.console.dataset.link=station.id;this.console.dataset.beat="flight";
  this.instrument.textContent="CARRIER IN TRANSIT";
  this.pulse.classList.remove("firing");this.arrival=station;
  for(const group of this.links.values())group.classList.remove("receiving");
  for(const [id,button] of this.choiceButtons)button.setAttribute("aria-pressed",String(station.id===id));
  this.pulse.setAttribute("transform",`translate(${station.x} ${station.y})`);
  this.message.textContent=station.name+" linked. "+station.note;
  this.emit({outcome:"linked",station:station.id,source});this.drawSoon();
 }
 confirmArrival(){
  if(!this.arrival)return;const station=this.arrival;this.arrival=null;
  this.console.dataset.beat="confirmed";this.instrument.textContent=station.name.toUpperCase()+" CONFIRMED";
  this.links.get(station.id)?.classList.add("receiving");
  this.pulse.classList.add("firing");
 }
 drawSoon(){
  if(this.motion.matches){cancelAnimationFrame(this.frame);this.frame=0;this.previous=0;this.pos={...this.target};this.velocity={x:0,y:0};this.samples=[];this.confirmArrival();this.render();return}
  if(!this.frame)this.frame=requestAnimationFrame(t=>this.tick(t));
 }
 tick(time){
  this.frame=0;
  const dt=this.previous?Math.max(1/240,Math.min((time-this.previous)/1000,1/20)):1/60;
  this.previous=time;
  const capture=this.pointer!==undefined;
  const strength=capture?850:235,friction=capture?40:18;
  const slices=Math.ceil(dt*60),step=dt/slices;
  for(let i=0;i<slices;i++){
   [this.pos.x,this.velocity.x]=springStep(this.pos.x,this.velocity.x,this.target.x,step,strength,friction);
   [this.pos.y,this.velocity.y]=springStep(this.pos.y,this.velocity.y,this.target.y,step,strength,friction);
  }
  if(this.arrival&&Math.hypot(this.pos.x-this.target.x,this.pos.y-this.target.y)<6)this.confirmArrival();
  this.samples.push({...this.pos});if(this.samples.length>13)this.samples.shift();
  const moving=Math.hypot(this.pos.x-this.target.x,this.pos.y-this.target.y)>.4||Math.hypot(this.velocity.x,this.velocity.y)>4;
  if(!moving&&this.samples.every(p=>Math.hypot(p.x-this.target.x,p.y-this.target.y)<1.8)){
   this.pos={...this.target};this.samples=[];this.previous=0;
  }else this.drawSoon();
  this.render();
 }
 render(){
  const {x,y}=this.pos;
  this.handle.style.left=(x/440*100)+"%";this.handle.style.top=(y/280*100)+"%";
  const tension=Math.min(1,Math.hypot(x-home.x,y-home.y)/200);
  const held=this.pointer!==undefined;
  this.field.style.setProperty("--tension",tension.toFixed(3));
  const bow=this.motion.matches?0:held?27*(1-tension):Math.min(54,Math.hypot(x-home.x,y-home.y)*.26);
  const drag=this.motion.matches?0:Math.max(-26,Math.min(26,-this.velocity.x*.045));
  const c1=home.x+(x-home.x)*.44+drag,c2=home.y+(y-home.y)*.44+bow;
  const path=`M${home.x} ${home.y}Q${c1.toFixed(2)} ${c2.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`;
  for(const layer of [this.line,this.sheath,this.packet])layer.setAttribute("d",path);
  this.trail.setAttribute("d",this.samples.map((s,i)=>(i?"L":"M")+s.x.toFixed(2)+" "+s.y.toFixed(2)).join(""));
 }
}
if(globalThis.customElements&&!customElements.get("loom-tether"))customElements.define("loom-tether",LoomTether);
