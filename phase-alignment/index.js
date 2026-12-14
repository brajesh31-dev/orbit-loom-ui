
const ElementBase=globalThis.HTMLElement??class {};
const normalize=x=>((x%360)+360)%360;
export function signedPhaseDifference(reference, observed) {
 if(!Number.isFinite(reference)||!Number.isFinite(observed))throw new TypeError("Bearings must be finite");
 return normalize(observed-reference+180)-180;
}
function initial(element,name,min,max,fallback){
 const raw=element.getAttribute(name);
 if(raw===null||raw.trim()===""||!Number.isFinite(Number(raw)))return fallback;
 return Math.min(max,Math.max(min,Math.round(Number(raw))));
}
const localStyle=new URL("./styles.css",import.meta.url).href;
const marks=Array.from({length:36},(_,i)=>`<path d="M120 ${i%3===0?23:26}v${i%3===0?8:4}" transform="rotate(${i*10} 120 120)"/>`).join("");
const scene=`<svg viewBox="0 0 240 240" class="phase-dial" aria-hidden="true"><circle class="phase-case" cx="120" cy="120" r="106"/><circle class="phase-glass" cx="120" cy="120" r="89"/><g class="phase-marks">${marks}</g><path class="phase-cross" d="M120 43v154M43 120h154"/><circle class="phase-track" cx="120" cy="120" r="69"/><path class="phase-error"></path><g class="phase-arm phase-target"><path d="M120 54l-7 16h4v36h6V70h4Z"/><circle cx="120" cy="67" r="2"/></g><g class="phase-arm phase-probe"><path d="M120 46l-4 17-5 5 6-1v43h6V67l6 1-5-5Z"/><path class="phase-probe-mark" d="M120 76v22"/></g><circle class="phase-bearing" cx="120" cy="120" r="13"/><circle class="phase-lamp" cx="120" cy="120" r="6"/></svg>`;
export class PhaseAlignment extends ElementBase {
 connectedCallback(){
  if(this.shadowRoot)return;
  const root=this.attachShadow({mode:"open"});
  this.reference=initial(this,"reference",0,359,45);this.observed=initial(this,"observed",0,359,80);
  this.tolerance=initial(this,"tolerance",1,30,6);this.locked=false;
  this.refVisual=this.reference;this.obsVisual=this.observed;
  root.innerHTML='<link rel="stylesheet" href="'+localStyle+'"><div class="phase" data-state="seeking"><div class="phase-window">'+scene+'</div><p class="phase-readout"><strong>Relative phase</strong><output aria-hidden="true"></output></p><small class="phase-values" aria-hidden="true"></small><div class="phase-controls"><label for="target">Reference bearing</label><input id="target" aria-describedby="phase-help" type="range" min="0" max="359"><label for="probe">Observed bearing</label><input id="probe" aria-describedby="phase-help" type="range" min="0" max="359"><button type="button">Lock phase</button><p class="phase-help" id="phase-help"></p><span class="phase-sr" role="status"></span></div></div>';
  this.face=root.querySelector(".phase");this.errorArc=root.querySelector(".phase-error");this.readout=root.querySelector("output");
  this.target=root.querySelector("#target");this.probe=root.querySelector("#probe");this.action=root.querySelector("button");
  this.help=root.querySelector(".phase-help");this.live=root.querySelector("[role=status]");this.values=root.querySelector(".phase-values");
  this.target.addEventListener("input",()=>this.update(this.target.valueAsNumber,this.observed));
  this.probe.addEventListener("input",()=>this.update(this.reference,this.probe.valueAsNumber));
  this.action.addEventListener("click",()=>{
   if(this.locked){this.locked=false;this.live.textContent="Phase unlocked.";}
   else if(this.aligned){this.locked=true;this.live.textContent="Phase locked with "+Math.abs(this.deviation)+" degree deviation.";}
   else return;
   this.render();this.post("loom-phase-lock");
  });
  this.render();
 }
 get deviation(){return signedPhaseDifference(this.reference,this.observed)}
 get aligned(){return Math.abs(this.deviation)<=this.tolerance}
 update(ref,obs){
  this.refVisual+=signedPhaseDifference(this.reference,ref);this.obsVisual+=signedPhaseDifference(this.observed,obs);
  const old=this.aligned;this.reference=ref;this.observed=obs;
  if(old!==this.aligned)this.live.textContent=this.aligned?"Bearings are within lock tolerance.":"Bearings are outside lock tolerance.";
  this.render();this.post("loom-phase");
 }
 post(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{reference:this.reference,observed:this.observed,deviation:this.deviation,aligned:this.aligned,locked:this.locked}}))}
 render(){
  const d=this.deviation,sign=d>0?"+":d<0?"−":"",delta=sign+Math.abs(d)+"°";
  this.face.dataset.state=this.locked?"locked":this.aligned?"aligned":"seeking";
  this.face.style.setProperty("--reference",this.refVisual+"deg");
  this.face.style.setProperty("--observed",this.obsVisual+"deg");
  this.readout.value=delta;this.values.textContent="Reference "+this.reference+"° · Observed "+this.observed+"°";
  const pos=a=>[(120+69*Math.sin(a*Math.PI/180)).toFixed(3),(120-69*Math.cos(a*Math.PI/180)).toFixed(3)];
  this.errorArc.setAttribute("d",d?"M"+pos(this.reference).join(" ")+" A69 69 0 0 "+(d>0?1:0)+" "+pos(this.observed).join(" "):"");
  this.target.value=String(this.reference);this.probe.value=String(this.observed);
  this.target.setAttribute("aria-valuetext",this.reference+" degrees");
  this.probe.setAttribute("aria-valuetext",this.observed+" degrees, "+Math.abs(d)+" degree deviation");
  this.target.disabled=this.probe.disabled=this.locked;
  this.action.disabled=!this.locked&&!this.aligned;
  this.action.textContent=this.locked?"Unlock phase":"Lock phase";
  this.help.textContent=this.locked?"Phase is held. Unlock to edit either bearing.":this.aligned?"Within "+this.tolerance+"° tolerance. Ready to lock.":d>0?"Reduce the observed bearing by "+Math.abs(d)+"° to match.":"Increase the observed bearing by "+Math.abs(d)+"° to match.";
 }
}
if(globalThis.customElements&&!globalThis.customElements.get("phase-alignment"))globalThis.customElements.define("phase-alignment",PhaseAlignment);
