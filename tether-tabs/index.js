const ElementBase=globalThis.HTMLElement??class {};
let count=0;
export function nextTab(key,index,total) {
 if(total<1)return -1;
 switch(key){case 'ArrowLeft': return (index+total-1)%total;case 'ArrowRight': return (index+1)%total;case 'Home': return 0;case 'End': return total-1;default: return index;}
}
const emit=(el,name,detail)=>el.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));
const materials={
 tabs:`<svg class="tab-gimbal" viewBox="0 0 212 88" aria-hidden="true"><ellipse class="gimbal-rail" cx="106" cy="45" rx="92" ry="30"/><path class="gimbal-cross" d="M22 46H190M106 13v64"/><path class="gimbal-wire" d="M106 19Q106 25 106 50T106 73"/><g class="gimbal-mount"><ellipse cx="106" cy="65" rx="24" ry="6"/><path d="M93 65h26l-7-25h-12z"/><g class="gimbal-lens"><ellipse cx="106" cy="41" rx="24" ry="16"/><circle cx="106" cy="41" r="8"/><circle cx="109" cy="37" r="3"/></g></g></svg>`,
};
const titleOf=el=>el.getAttribute('label')??'';
const label=(el,selector)=>{const n=el.querySelector(selector);if(n)n.textContent=titleOf(el)};
class LoomBase extends ElementBase {
 connectedCallback(){if(this.ready)return;this.ready=true;this.mount()}
}
export class TetherTabs extends LoomBase {
 mount(){
   const panels=[...this.children].filter(el=>el.hasAttribute('data-tab'));if(!panels.length)return;
   const tablist=document.createElement('div');tablist.setAttribute('role','tablist');tablist.setAttribute('aria-label',titleOf(this)||'Tether tabs');this.prepend(tablist);tablist.insertAdjacentHTML('beforebegin',materials.tabs);const lens=this.querySelector('.gimbal-lens'),wire=this.querySelector('.gimbal-wire');let previous=0;
   const id='loom-tabs-'+ ++count;const buttons=panels.map((panel,i)=>{
    const t=document.createElement('button');t.type='button';t.textContent=panel.dataset.tab;t.id=id+'-tab-'+i;t.setAttribute('role','tab');t.setAttribute('aria-controls',id+'-panel-'+i);
    panel.id=id+'-panel-'+i;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',t.id);panel.tabIndex=0;tablist.append(t);return t;
   });
   const select=(i,focus,notify)=>{
    const aim=panels.length===1?0:(i/(panels.length-1)-.5)*2;const shift=aim*51, flex=(i-previous)*9;previous=i;
    lens.style.setProperty('--gimbal-shift',shift+'px');lens.style.setProperty('--gimbal-angle',aim*26+'deg');
    wire.style.setProperty('--wire-shift',shift+'px');wire.style.setProperty('--wire-tension',Math.max(-22,Math.min(22,flex))+'deg');
    this.dataset.bearing=String(i);
    buttons.forEach((t,j)=>{t.setAttribute('aria-selected',String(j===i));t.tabIndex=j===i?0:-1;panels[j].hidden=j!==i});if(focus)buttons[i].focus();if(notify)emit(this,'loom-tab',{index:i,label:buttons[i].textContent});};
   buttons.forEach((t,i)=>{t.addEventListener('click',()=>select(i,false,true));t.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();select(nextTab(event.key,i,buttons.length),true,true)}});});
   select(0,false,false);
 }
}
if(globalThis.customElements&&!globalThis.customElements.get("tether-tabs"))globalThis.customElements.define("tether-tabs",TetherTabs);
