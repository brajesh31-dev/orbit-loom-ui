const ElementBase=globalThis.HTMLElement??class {};
let count=0;
export const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const emit=(el,name,detail)=>el.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));
const materials={
 meter:`<svg viewBox="0 0 124 106"><circle class="meter-case" cx="62" cy="53" r="45"/><circle class="meter-ring-edge" cx="62" cy="53" r="42"/><circle class="meter-ticks" cx="62" cy="53" r="38" pathLength="100"/><circle class="meter-fill" cx="62" cy="53" r="42" pathLength="100"/><circle class="meter-sun" cx="62" cy="53" r="23"/><path class="meter-sunline" d="M41 49q21 10 42 0M42 60q20 9 40 0M47 42q15 5 30 0"/><g class="meter-moon"><circle cx="29" cy="53" r="16"/><circle class="meter-crater" cx="25" cy="48" r="4"/><circle class="meter-crater" cx="34" cy="56" r="3"/></g><circle class="meter-rim" cx="62" cy="53" r="34"/></svg>`,
};
const titleOf=el=>el.getAttribute('label')??'';
const label=(el,selector)=>{const n=el.querySelector(selector);if(n)n.textContent=titleOf(el)};
class LoomBase extends ElementBase {
 connectedCallback(){if(this.ready)return;this.ready=true;this.mount()}
}
export class OrbitMeter extends LoomBase {
 mount(){
   this.innerHTML='<div class="meter-head"><label></label><output></output></div><div class="meter-ring" aria-hidden="true">'+materials.meter+'</div><input type="range" min="0" max="100">';
   const input=this.querySelector('input'), out=this.querySelector('output'), id='loom-meter-'+ ++count;
   input.id=id;this.querySelector('label').htmlFor=id;out.htmlFor=id;label(this,'label');
   const n=Number(this.getAttribute('value')??42);input.value=String(clamp(Number.isFinite(n)?n:42,0,100));
   const update=()=>{const value=input.valueAsNumber;out.value=value+'%';this.style.setProperty('--meter',String(value));this.style.setProperty('--transit',(value*.66).toFixed(2)+'px');this.dataset.transit=value>=38&&value<=62?'eclipse':value<38?'approach':'exit';return value;};
   update();input.addEventListener('input',()=>emit(this,'loom-meter',{value:update()}));
 }
}
if(globalThis.customElements&&!globalThis.customElements.get("orbit-meter"))globalThis.customElements.define("orbit-meter",OrbitMeter);
