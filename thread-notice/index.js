const ElementBase=globalThis.HTMLElement??class {};
let count=0;
const emit=(el,name,detail)=>el.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));
const materials={
 notice:`<svg class="dispatch-machine" viewBox="0 0 204 80" aria-hidden="true"><path class="dispatch-bed" d="M15 56h173l-12 18H24z"/><path class="dispatch-rail" d="M28 52h144"/><path class="dispatch-line" d="M37 52h128"/><g class="dispatch-cradle"><path d="M159 33v19q14 18 27 0V33l-6-4v23q-9 8-15 0V29Z"/><path d="M169 62h8v8h-8z"/></g><g class="dispatch-carriage"><path d="M22 22h28q9 0 9 13v5q0 12-9 12H22q-9 0-9-12v-5q0-13 9-13Z"/><path class="dispatch-shell" d="M20 22h33q6 0 6 13H13q0-13 7-13Z"/><path class="dispatch-seam" d="M19 36h35m-25-9h14"/><path class="dispatch-payload" d="M31 42h10v6H31Z"/></g></svg>`
};
const titleOf=el=>el.getAttribute('label')??'';
const label=(el,selector)=>{const n=el.querySelector(selector);if(n)n.textContent=titleOf(el)};
class LoomBase extends ElementBase {
 connectedCallback(){if(this.ready)return;this.ready=true;this.mount()}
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
if(globalThis.customElements&&!globalThis.customElements.get("thread-notice"))globalThis.customElements.define("thread-notice",ThreadNotice);
