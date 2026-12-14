const ElementBase=globalThis.HTMLElement??class {};
let count=0;
export const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const emit=(el,name,detail)=>el.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));
const materials={
 vector:`<svg class="vector-turret" viewBox="0 0 196 98" aria-hidden="true"><path class="turret-bed" d="M17 73Q98 88 179 73L174 86Q98 100 22 86Z"/><g class="turret-depth"><ellipse class="turret-plate plate-back" cx="98" cy="49" rx="70" ry="35"/><g class="etched-plate"><ellipse class="turret-plate" cx="98" cy="43" rx="68" ry="34"/><path d="M43 43h110M99 12v62M55 26Q98 46 141 26M55 60Q98 42 141 60M72 16Q87 42 71 69M123 16Q108 42 124 69"/><circle cx="70" cy="33" r="2"/><circle cx="105" cy="27" r="2"/><circle cx="131" cy="48" r="2"/></g><g class="turret-pointer"><path d="M98 16l10 35-10-7-10 7z"/><circle cx="98" cy="43" r="8"/><circle class="turret-lamp" cx="98" cy="43" r="3"/></g></g></svg>`,
};
const titleOf=el=>el.getAttribute('label')??'';
const label=(el,selector)=>{const n=el.querySelector(selector);if(n)n.textContent=titleOf(el)};
class LoomBase extends ElementBase {
 connectedCallback(){if(this.ready)return;this.ready=true;this.mount()}
}
export class VectorSelector extends LoomBase {
 mount(){
  this.innerHTML='<fieldset><legend></legend>'+materials.vector+'<div class="vectors"></div></fieldset>';
  label(this,'legend');const group=this.querySelector('.vectors');
  const name='loom-vector-'+ ++count;
  const text=['Inward','Steady','Outward'];
  const turret=this.querySelector('.vector-turret');
  const arrange=i=>{this.dataset.vector=text[i].toLowerCase();turret.style.setProperty('--bearing',(i-1)*34+'deg')};
  turret.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const b=turret.getBoundingClientRect();turret.style.setProperty('--parallax',clamp((e.clientX-b.left)/b.width-.5,-.5,.5)*10+'px')},{passive:true});
  turret.addEventListener('pointerleave',()=>turret.style.removeProperty('--parallax'));arrange(1);
  for(let i=0;i<3;i++){
   const item=document.createElement('label');const input=document.createElement('input');input.type='radio';input.name=name;input.value=text[i].toLowerCase();input.checked=i===1;
   const face=document.createElement('span');face.textContent=text[i];item.append(input,face);group.append(item);
   input.addEventListener('change',()=>{ if(input.checked){arrange(i);emit(this,'loom-vector',{value:input.value})} });
  }
 }
}
if(globalThis.customElements&&!globalThis.customElements.get("vector-selector"))globalThis.customElements.define("vector-selector",VectorSelector);
