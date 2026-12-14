const ElementBase=globalThis.HTMLElement??class {};
export const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const emit=(el,name,detail)=>el.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));
const materials={
 switch:`<span class="relay-track-grid"></span><span class="relay-window"><b></b><b></b><b></b></span><span class="relay-shutter relay-shutter-a"></span><span class="relay-shutter relay-shutter-b"></span><i></i>`,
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
if(globalThis.customElements&&!globalThis.customElements.get("orbit-switch"))globalThis.customElements.define("orbit-switch",OrbitSwitch);
