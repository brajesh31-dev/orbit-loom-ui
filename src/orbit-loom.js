const registry = globalThis.customElements;
const ElementBase = globalThis.HTMLElement ?? class {};
let count=0;
export const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function nextTab(key,index,total) {
 if(total<1)return -1;
 switch(key){case 'ArrowLeft': return (index+total-1)%total;case 'ArrowRight': return (index+1)%total;case 'Home': return 0;case 'End': return total-1;default: return index;}
}
const emit=(el,name,detail)=>el.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));
const materials={
 switch:`<span class="relay-track-grid"></span><span class="relay-window"><b></b><b></b><b></b></span><span class="relay-shutter relay-shutter-a"></span><span class="relay-shutter relay-shutter-b"></span><i></i>`,
 vector:`<svg class="vector-turret" viewBox="0 0 196 98" aria-hidden="true"><path class="turret-bed" d="M17 73Q98 88 179 73L174 86Q98 100 22 86Z"/><g class="turret-depth"><ellipse class="turret-plate plate-back" cx="98" cy="49" rx="70" ry="35"/><g class="etched-plate"><ellipse class="turret-plate" cx="98" cy="43" rx="68" ry="34"/><path d="M43 43h110M99 12v62M55 26Q98 46 141 26M55 60Q98 42 141 60M72 16Q87 42 71 69M123 16Q108 42 124 69"/><circle cx="70" cy="33" r="2"/><circle cx="105" cy="27" r="2"/><circle cx="131" cy="48" r="2"/></g><g class="turret-pointer"><path d="M98 16l10 35-10-7-10 7z"/><circle cx="98" cy="43" r="8"/><circle class="turret-lamp" cx="98" cy="43" r="3"/></g></g></svg>`,
 meter:`<svg viewBox="0 0 124 106"><circle class="meter-case" cx="62" cy="53" r="45"/><circle class="meter-ring-edge" cx="62" cy="53" r="42"/><circle class="meter-ticks" cx="62" cy="53" r="38" pathLength="100"/><circle class="meter-fill" cx="62" cy="53" r="42" pathLength="100"/><circle class="meter-sun" cx="62" cy="53" r="23"/><path class="meter-sunline" d="M41 49q21 10 42 0M42 60q20 9 40 0M47 42q15 5 30 0"/><g class="meter-moon"><circle cx="29" cy="53" r="16"/><circle class="meter-crater" cx="25" cy="48" r="4"/><circle class="meter-crater" cx="34" cy="56" r="3"/></g><circle class="meter-rim" cx="62" cy="53" r="34"/></svg>`,
 beacon:`<svg class="beacon-lens" viewBox="0 0 70 70"><circle class="beacon-housing" cx="35" cy="35" r="32"/><circle class="beacon-glass" cx="35" cy="35" r="23"/><g class="beacon-ring">${[0,60,120,180,240,300].map(angle=>`<g transform="rotate(${angle} 35 35)"><path class="beacon-blade" d="M35 11a24 24 0 0 1 20 12L40 44 34 37 45 19Z"/></g>`).join("")}</g><circle class="beacon-halo" cx="35" cy="35" r="24"/><circle class="beacon-light" cx="35" cy="35" r="8"/></svg>`,
 tabs:`<svg class="tab-gimbal" viewBox="0 0 212 88" aria-hidden="true"><ellipse class="gimbal-rail" cx="106" cy="45" rx="92" ry="30"/><path class="gimbal-cross" d="M22 46H190M106 13v64"/><path class="gimbal-wire" d="M106 19Q106 25 106 50T106 73"/><g class="gimbal-mount"><ellipse cx="106" cy="65" rx="24" ry="6"/><path d="M93 65h26l-7-25h-12z"/><g class="gimbal-lens"><ellipse cx="106" cy="41" rx="24" ry="16"/><circle cx="106" cy="41" r="8"/><circle cx="109" cy="37" r="3"/></g></g></svg>`,
 notice:`<svg class="dispatch-machine" viewBox="0 0 204 80" aria-hidden="true"><path class="dispatch-bed" d="M15 56h173l-12 18H24z"/><path class="dispatch-rail" d="M28 52h144"/><path class="dispatch-line" d="M37 52h128"/><g class="dispatch-cradle"><path d="M159 33v19q14 18 27 0V33l-6-4v23q-9 8-15 0V29Z"/><path d="M169 62h8v8h-8z"/></g><g class="dispatch-carriage"><path d="M22 22h28q9 0 9 13v5q0 12-9 12H22q-9 0-9-12v-5q0-13 9-13Z"/><path class="dispatch-shell" d="M20 22h33q6 0 6 13H13q0-13 7-13Z"/><path class="dispatch-seam" d="M19 36h35m-25-9h14"/><path class="dispatch-payload" d="M31 42h10v6H31Z"/></g></svg>`
};
const titleOf=el=>el.getAttribute('label')??'';
const label=(el,selector)=>{const n=el.querySelector(selector);if(n)n.textContent=titleOf(el)};
class LoomBase extends ElementBase {
 connectedCallback(){if(this.ready)return;this.ready=true;this.mount()}
}
export class OrbitSwitch extends LoomBase {
 mount(){
  this.innerHTML='<button class="orbit-switch-control" type="button" role="switch"><span class="orbit-track" aria-hidden="true">'+materials.switch+'</span><span class="switch-caption"></span></button>';
  label(this,'.switch-caption'); this.control=this.querySelector('button');
  const control=this.control, track=this.querySelector('.orbit-track');
  const sync=(state,notify)=>{const previous=control.getAttribute('aria-checked')==='true';control.setAttribute('aria-checked',String(state));this.toggleAttribute('checked',state);track.style.setProperty('--lever',state?1:0);if(notify&&previous!==state)emit(this,'loom-toggle',{checked:state})};
  sync(this.hasAttribute('checked'),false);
  let hand, suppressClick=false;
  const done=(e,cancel)=>{if(hand?.id!==e.pointerId)return;const moved=hand.moved, value=hand.value;hand=null;delete track.dataset.held;
    if(control.hasPointerCapture(e.pointerId))control.releasePointerCapture(e.pointerId);
    if(cancel){suppressClick=true;sync(control.getAttribute('aria-checked')==='true',false)}
    else if(moved){suppressClick=true;sync(value>=.5,true)}};
  control.addEventListener('pointerdown',e=>{if(hand||!e.isPrimary||e.button!==0)return;suppressClick=false;const start=Number(control.getAttribute('aria-checked')==='true');hand={id:e.pointerId,x:e.clientX,start,value:start,moved:false};track.dataset.held='true';control.setPointerCapture(e.pointerId)});
  control.addEventListener('pointermove',e=>{if(hand?.id!==e.pointerId)return;const dx=e.clientX-hand.x;hand.moved ||= Math.abs(dx)>=5;if(!hand.moved)return;hand.value=clamp(hand.start+dx/44,0,1);track.style.setProperty('--lever',hand.value)});
  control.addEventListener('pointerup',e=>done(e,false));control.addEventListener('pointercancel',e=>done(e,true));control.addEventListener('lostpointercapture',e=>done(e,true));
  control.addEventListener('click',e=>{if(e.detail&&suppressClick){suppressClick=false;return}sync(control.getAttribute('aria-checked')!=='true',true)});
 }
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
export class BeaconDisclosure extends LoomBase {
 mount(){
   const body=document.createElement('div');body.className='beacon-body';while(this.firstChild)body.append(this.firstChild);
   this.innerHTML='<details><summary><span class="beacon-optics" aria-hidden="true">'+materials.beacon+'</span><span class="beacon-label"></span><span class="beacon-mark" aria-hidden="true">+</span></summary></details>';
   label(this,'.beacon-label');const details=this.querySelector('details');details.append(body);details.open=this.hasAttribute('open');
   details.addEventListener('toggle',()=>emit(this,'loom-beacon',{open:details.open}));
 }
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
export class ThreadNotice extends LoomBase {
 mount(){
   this.innerHTML=''+materials.notice+'<div class="notice-actions"><button type="button" class="notice-trigger" aria-expanded="false"></button></div><div class="notice-stack" hidden><span aria-hidden="true">✷</span><p class="notice-message"></p><button class="notice-close" type="button" aria-label="Dismiss notice">×</button></div><span class="loom-sr" role="status"></span>';
   label(this,'.notice-trigger');const trigger=this.querySelector('.notice-trigger'), wrap=this.querySelector('.notice-stack'), msg=this.querySelector('.notice-message'), close=this.querySelector('.notice-close'),status=this.querySelector('[role=status]');
   this.dataset.dock='ready';wrap.id='loom-notice-'+ ++count;trigger.setAttribute('aria-controls',wrap.id);
   trigger.addEventListener('click',()=>{if(!wrap.hidden)return;this.dataset.dock='docked';wrap.hidden=false;trigger.setAttribute('aria-expanded','true');msg.textContent=this.getAttribute('message')||'Thread secured.';status.textContent=msg.textContent;emit(this,'loom-notice',{open:true})});
   close.addEventListener('click',()=>{this.dataset.dock='retrieve';wrap.hidden=true;trigger.setAttribute('aria-expanded','false');msg.textContent='';status.textContent='';trigger.focus();emit(this,'loom-notice',{open:false})});
 }
}
export const components=Object.freeze({'orbit-switch':OrbitSwitch,'vector-selector':VectorSelector,'orbit-meter':OrbitMeter,'beacon-disclosure':BeaconDisclosure,'tether-tabs':TetherTabs,'thread-notice':ThreadNotice});
export function registerOrbitLoom(target=registry){if(!target)return false;for(const [key,type] of Object.entries(components))if(!target.get(key))target.define(key,type);return true}
registerOrbitLoom();

