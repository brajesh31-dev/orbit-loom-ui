const registry = globalThis.customElements;
const ElementBase = globalThis.HTMLElement ?? class {};
let count=0;
export const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function nextTab(key,index,total) {
 if(total<1)return -1;
 switch(key){case 'ArrowLeft': return (index+total-1)%total;case 'ArrowRight': return (index+1)%total;case 'Home': return 0;case 'End': return total-1;default: return index;}
}
const emit=(el,name,detail)=>el.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));
const titleOf=el=>el.getAttribute('label')??'';
const label=(el,selector)=>{const n=el.querySelector(selector);if(n)n.textContent=titleOf(el)};
class LoomBase extends ElementBase {
 connectedCallback(){if(this.ready)return;this.ready=true;this.mount()}
}
export class OrbitSwitch extends LoomBase {
 mount(){
  this.innerHTML='<button class="orbit-switch-control" type="button" role="switch"><span class="orbit-track" aria-hidden="true"><i></i></span><span class="switch-caption"></span></button>';
  label(this,'.switch-caption'); this.control=this.querySelector('button');
  this.control.setAttribute('aria-checked',String(this.hasAttribute('checked')));
  this.control.addEventListener('click',()=>{const state=this.control.getAttribute('aria-checked')!=='true';this.control.setAttribute('aria-checked',String(state));this.toggleAttribute('checked',state);emit(this,'loom-toggle',{checked:state})});
 }
}
export class VectorSelector extends LoomBase {
 mount(){
  this.innerHTML='<fieldset><legend></legend><div class="vectors"></div></fieldset>';
  label(this,'legend');const group=this.querySelector('.vectors');
  const name='loom-vector-'+ ++count;
  const text=['Inward','Steady','Outward'];
  for(let i=0;i<3;i++){
   const item=document.createElement('label');const input=document.createElement('input');input.type='radio';input.name=name;input.value=text[i].toLowerCase();input.checked=i===1;
   const face=document.createElement('span');face.textContent=text[i];item.append(input,face);group.append(item);
   input.addEventListener('change',()=>{ if(input.checked)emit(this,'loom-vector',{value:input.value}); });
  }
 }
}
export class OrbitMeter extends LoomBase {
 mount(){
   this.innerHTML='<div class="meter-head"><label></label><output></output></div><div class="meter-ring" aria-hidden="true"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" pathLength="100"/><circle class="meter-fill" cx="40" cy="40" r="34" pathLength="100"/></svg><span>SYNC</span></div><input type="range" min="0" max="100">';
   const input=this.querySelector('input'), out=this.querySelector('output'), id='loom-meter-'+ ++count;
   input.id=id;this.querySelector('label').htmlFor=id;out.htmlFor=id;label(this,'label');
   const n=Number(this.getAttribute('value')??42);input.value=String(clamp(Number.isFinite(n)?n:42,0,100));
   const update=()=>{const value=input.valueAsNumber;out.value=value+'%';this.style.setProperty('--meter',String(value));return value;};
   update();input.addEventListener('input',()=>emit(this,'loom-meter',{value:update()}));
 }
}
export class BeaconDisclosure extends LoomBase {
 mount(){
   const body=document.createElement('div');body.className='beacon-body';while(this.firstChild)body.append(this.firstChild);
   this.innerHTML='<details><summary><span class="beacon-light" aria-hidden="true"></span><span class="beacon-label"></span><span class="beacon-mark" aria-hidden="true">+</span></summary></details>';
   label(this,'.beacon-label');const details=this.querySelector('details');details.append(body);details.open=this.hasAttribute('open');
   details.addEventListener('toggle',()=>emit(this,'loom-beacon',{open:details.open}));
 }
}
export class TetherTabs extends LoomBase {
 mount(){
   const panels=[...this.children].filter(el=>el.hasAttribute('data-tab'));if(!panels.length)return;
   const tablist=document.createElement('div');tablist.setAttribute('role','tablist');tablist.setAttribute('aria-label',titleOf(this)||'Tether tabs');this.prepend(tablist);
   const id='loom-tabs-'+ ++count;const buttons=panels.map((panel,i)=>{
    const t=document.createElement('button');t.type='button';t.textContent=panel.dataset.tab;t.id=id+'-tab-'+i;t.setAttribute('role','tab');t.setAttribute('aria-controls',id+'-panel-'+i);
    panel.id=id+'-panel-'+i;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',t.id);panel.tabIndex=0;tablist.append(t);return t;
   });
   const select=(i,focus,notify)=>{buttons.forEach((t,j)=>{t.setAttribute('aria-selected',String(j===i));t.tabIndex=j===i?0:-1;panels[j].hidden=j!==i});if(focus)buttons[i].focus();if(notify)emit(this,'loom-tab',{index:i,label:buttons[i].textContent});};
   buttons.forEach((t,i)=>{t.addEventListener('click',()=>select(i,false,true));t.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();select(nextTab(event.key,i,buttons.length),true,true)}});});
   select(0,false,false);
 }
}
export class ThreadNotice extends LoomBase {
 mount(){
   this.innerHTML='<div class="notice-actions"><button type="button" class="notice-trigger" aria-expanded="false"></button></div><div class="notice-stack" hidden><span aria-hidden="true">✷</span><p class="notice-message"></p><button class="notice-close" type="button" aria-label="Dismiss notice">×</button></div><span class="loom-sr" role="status"></span>';
   label(this,'.notice-trigger');const trigger=this.querySelector('.notice-trigger'), wrap=this.querySelector('.notice-stack'), msg=this.querySelector('.notice-message'), close=this.querySelector('.notice-close'),status=this.querySelector('[role=status]');
   wrap.id='loom-notice-'+ ++count;trigger.setAttribute('aria-controls',wrap.id);
   trigger.addEventListener('click',()=>{if(!wrap.hidden)return;wrap.hidden=false;trigger.setAttribute('aria-expanded','true');msg.textContent=this.getAttribute('message')||'Thread secured.';status.textContent=msg.textContent;emit(this,'loom-notice',{open:true})});
   close.addEventListener('click',()=>{wrap.hidden=true;trigger.setAttribute('aria-expanded','false');msg.textContent='';status.textContent='';trigger.focus();emit(this,'loom-notice',{open:false})});
 }
}
export const components=Object.freeze({'orbit-switch':OrbitSwitch,'vector-selector':VectorSelector,'orbit-meter':OrbitMeter,'beacon-disclosure':BeaconDisclosure,'tether-tabs':TetherTabs,'thread-notice':ThreadNotice});
export function registerOrbitLoom(target=registry){if(!target)return false;for(const [key,type] of Object.entries(components))if(!target.get(key))target.define(key,type);return true}
registerOrbitLoom();

