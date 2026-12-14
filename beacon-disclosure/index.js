const ElementBase=globalThis.HTMLElement??class {};
const emit=(el,name,detail)=>el.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));
const materials={
 beacon:`<svg class="beacon-lens" viewBox="0 0 70 70"><circle class="beacon-housing" cx="35" cy="35" r="32"/><circle class="beacon-glass" cx="35" cy="35" r="23"/><g class="beacon-ring">${[0,60,120,180,240,300].map(angle=>`<g transform="rotate(${angle} 35 35)"><path class="beacon-blade" d="M35 11a24 24 0 0 1 20 12L40 44 34 37 45 19Z"/></g>`).join("")}</g><circle class="beacon-halo" cx="35" cy="35" r="24"/><circle class="beacon-light" cx="35" cy="35" r="8"/></svg>`,
};
const titleOf=el=>el.getAttribute('label')??'';
const label=(el,selector)=>{const n=el.querySelector(selector);if(n)n.textContent=titleOf(el)};
class LoomBase extends ElementBase {
 connectedCallback(){if(this.ready)return;this.ready=true;this.mount()}
}
export class BeaconDisclosure extends LoomBase {
 mount(){
   const body=document.createElement('div');body.className='beacon-body';while(this.firstChild)body.append(this.firstChild);
   this.innerHTML='<details><summary><span class="beacon-optics" aria-hidden="true">'+materials.beacon+'</span><span class="beacon-label"></span><span class="beacon-mark" aria-hidden="true">+</span></summary></details>';
   label(this,'.beacon-label');const details=this.querySelector('details');details.append(body);details.open=this.hasAttribute('open');
   details.addEventListener('toggle',()=>emit(this,'loom-beacon',{open:details.open}));
 }
}
if(globalThis.customElements&&!globalThis.customElements.get("beacon-disclosure"))globalThis.customElements.define("beacon-disclosure",BeaconDisclosure);
