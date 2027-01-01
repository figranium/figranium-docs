/* Bubblgum Motion — vendored from figranium/bubblgum at bb07de7707f9466356578b7943f95fa71b17d0d8.
 * motion/src/core.js and motion tokens from tokens/dist/index.js.
 * Bundled without external dependencies. Source license:
MIT License

Copyright (c) 2026 Figranium

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 */
(function(){
'use strict';
const tokens={
  "motion.duration.fast": {
    "value": 120,
    "unit": "ms"
  },
  "motion.duration.standard": {
    "value": 240,
    "unit": "ms"
  },
  "motion.duration.expressive": {
    "value": 400,
    "unit": "ms"
  },
  "motion.duration.reduced": {
    "value": 0,
    "unit": "ms"
  },
  "motion.easing.standard": [
    0.2,
    0.7,
    0.3,
    1
  ],
  "motion.easing.enter": [
    0,
    0,
    0.2,
    1
  ],
  "motion.easing.exit": [
    0.4,
    0,
    1,
    1
  ],
  "motion.preset.restrained": 0.1,
  "motion.preset.elastic": 0.175,
  "motion.preset.expressive": 0.35,
  "motion.damping": 0.78,
  "motion.contentCoupling": 0.5,
  "motion.maxExpansion": 0.35,
  "motion.hoverWeightDelta": 20,
  "motion.hoverRoundnessDelta": 25,
  "motion.pressWeightDelta": 35,
  "motion.pressRoundnessDelta": 35,
  "motion.hover.magnetism": 0.15,
  "motion.hover.contourAttraction": 0.45,
  "motion.hover.recoverySpeed": 0.12,
  "motion.hover.elasticPersistence": 0.78,
  "motion.hover.reactionRadius": {
    "value": 108,
    "unit": "px"
  },
  "motion.hover.deformationSpread": {
    "value": 70,
    "unit": "px"
  },
  "motion.hover.maxDisplacement": {
    "value": 22,
    "unit": "px"
  },
  "motion.release.compression": 0.13,
  "motion.release.expansion": 0.35,
  "motion.release.recoverySpeed": 0.05,
  "motion.release.elasticPersistence": 0.73,
  "motion.release.contentCoupling": 0.5,
  "motion.release.rise": {
    "value": 65,
    "unit": "ms"
  },
  "motion.chain.transfer": 0.65,
  "motion.chain.compression": 0.45,
  "motion.chain.propagation": 0.65,
  "motion.chain.rebound": 0.2,
  "motion.chain.recoverySpeed": 0.09,
  "motion.chain.elasticPersistence": 0.78,
  "motion.chain.gap": {
    "value": 4,
    "unit": "px"
  },
  "motion.morph.duration": {
    "value": 900,
    "unit": "ms"
  },
  "motion.morph.hold": {
    "value": 200,
    "unit": "ms"
  },
  "motion.morph.rotation": 45,
  "motion.morph.overshoot": 0.12,
  "motion.morph.pulse": 0.07,
  "motion.morph.expressiveness": 0.65,
  "motion.morph.weights.circle": 1,
  "motion.morph.weights.softTriangle": 1,
  "motion.morph.weights.organic": 1.35,
  "motion.morph.weights.capsule": 0.9,
  "motion.morph.weights.cookie4": 1.25,
  "motion.morph.weights.flower": 1.3,
  "motion.context.dense": 0.4,
  "motion.context.standard": 1,
  "motion.context.navigation": 0.7,
  "motion.context.decorative": 1.25,
  "motion.context.organic": 1.5,
  "motion.organic.idleActivity": 0.25,
  "motion.organic.idleSpeed": 0.65,
  "motion.mobile.fingerFollow": 0.1,
  "motion.mobile.contourAttraction": 0.35,
  "motion.mobile.deformationSpread": {
    "value": 50,
    "unit": "px"
  },
  "motion.mobile.maxDisplacement": {
    "value": 16,
    "unit": "px"
  },
  "motion.mobile.dragLimit": {
    "value": 18,
    "unit": "px"
  },
  "motion.mobile.scrollYield": {
    "value": 14,
    "unit": "px"
  },
  "motion.mobile.compression": 0.1,
  "motion.mobile.expansion": 0.2,
  "motion.mobile.recoverySpeed": 0.07,
  "motion.mobile.elasticPersistence": 0.68,
  "motion.mobile.contentCoupling": 0.4
};
const v=k=>{const x=tokens['motion.'+k];return typeof x==='object'?x.value:x};
const presets=Object.freeze({
 hover:Object.freeze({magnetism:v('hover.magnetism'),radius:v('hover.reactionRadius'),spread:v('hover.deformationSpread'),attraction:v('hover.contourAttraction'),max:v('hover.maxDisplacement'),speed:v('hover.recoverySpeed'),persistence:v('hover.elasticPersistence'),coupling:v('contentCoupling'),weight:v('hoverWeightDelta'),roundness:v('hoverRoundnessDelta')}),
 release:Object.freeze({compression:v('release.compression'),expansion:v('release.expansion'),speed:v('release.recoverySpeed'),persistence:v('release.elasticPersistence'),rise:v('release.rise'),coupling:v('release.contentCoupling'),weight:v('pressWeightDelta'),roundness:v('pressRoundnessDelta')}),
 chain:Object.freeze({gap:v('chain.gap'),transfer:v('chain.transfer'),compression:v('chain.compression'),propagation:v('chain.propagation'),rebound:v('chain.rebound'),speed:v('chain.recoverySpeed'),persistence:v('chain.elasticPersistence')}),
 morph:Object.freeze({duration:v('morph.duration'),hold:v('morph.hold'),rotation:v('morph.rotation'),overshoot:v('morph.overshoot'),pulse:v('morph.pulse'),expressiveness:v('morph.expressiveness')}),
 context:Object.freeze(Object.fromEntries(['dense','standard','navigation','decorative','organic'].map(k=>[k,v('context.'+k)]))),
 mobile:Object.freeze(Object.fromEntries(["fingerFollow","contourAttraction","deformationSpread","maxDisplacement","dragLimit","scrollYield","compression","expansion","recoverySpeed","elasticPersistence","contentCoupling"].map(k=>[k,v('mobile.'+k)]))),
 organic:Object.freeze({activity:v('organic.idleActivity'),speed:v('organic.idleSpeed')})
});
const shapeWeights=Object.freeze(Object.fromEntries([['circle','circle'],['soft-triangle','softTriangle'],['organic','organic'],['capsule','capsule'],['cookie-4','cookie4'],['flower','flower']].map(([id,k])=>[id,v('morph.weights.'+k)])));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function spring(s,target,k,d){s.v=(s.v+(target-s.x)*k)*d;s.x+=s.v;return s.x}
function capsulePoints(w,h,N=120){const R=Math.min(w,h)/2,L=Math.max(0,w-2*R),P=2*L+2*Math.PI*R;return Array.from({length:N},(_,i)=>{let s=i*P/N;if(s<L/2)return[s,-R];if((s-=L/2)<Math.PI*R){let a=s/R-Math.PI/2;return[L/2+R*Math.cos(a),R*Math.sin(a)]}if((s-=Math.PI*R)<L)return[L/2-s,R];if((s-=L)<Math.PI*R){let a=s/R+Math.PI/2;return[-L/2+R*Math.cos(a),R*Math.sin(a)]}return[-L/2+s-Math.PI*R,-R]})}
function smoothPath(p){const f=x=>+x.toFixed(3);let d='M'+p[0].map(f).join(' ');for(let i=0;i<p.length;i++){const a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length],e=p[(i+2)%p.length];d+='C'+[...b.map((v,k)=>v+(c[k]-a[k])/6),...c.map((v,k)=>v-(e[k]-b[k])/6),...c].map(f).join(' ')}return d+'Z'}
const state=x=>({x,v:0});
class SoftBody {
 constructor({width=240,height=68,context='standard',reduced=false,input='mouse'}={}) {
 if(!Number.isFinite(width)||!Number.isFinite(height)||width<height||height<=0)throw Error('Expected width >= height > 0');
 this.width=width;this.height=height;this.input=input;this.touchOrigin=null;this.yielded=false;this.intensity=presets.context[context]??1;this.reduced=reduced;
 this.points=capsulePoints(width,height).map(([x,y])=>({x,y,dx:state(0),dy:state(0)}));this.x=state(0);this.y=state(0);this.scale=state(1);this.h=0;this.press=0;this.down=false;this.releaseAge=Infinity;this.acc=0;this.pointer=null;
 }
 setPointer(x,y){this.pointer=Number.isFinite(x)&&Number.isFinite(y)?{x,y}:null;if(this.input==='touch'&&this.down&&this.touchOrigin&&this.pointer){const dx=x-this.touchOrigin.x,dy=y-this.touchOrigin.y;if(Math.abs(dy)>presets.mobile.scrollYield&&Math.abs(dy)>Math.abs(dx)*1.2){this.cancel();this.yielded=true;}}}
 setInput(input){if(input!=='mouse'&&input!=='touch')throw Error('Unknown input');if(input!==this.input){this.cancel();this.leave();this.input=input;}}
 get profile(){const M=presets.mobile;return this.input==='touch'?{H:{...presets.hover,magnetism:M.fingerFollow,attraction:M.contourAttraction,spread:M.deformationSpread,max:M.maxDisplacement,coupling:M.contentCoupling},R:{...presets.release,compression:M.compression,expansion:M.expansion,speed:M.recoverySpeed,persistence:M.elasticPersistence,coupling:M.contentCoupling}}:{H:presets.hover,R:presets.release}}
 leave(){this.pointer=null}
 pressDown(){this.yielded=false;this.touchOrigin=this.pointer?{...this.pointer}:null;this.down=true;this.releaseAge=Infinity;this.scale.v=0}
 release(){if(this.down){this.down=false;this.releaseAge=0;this.scale.v=0;if(this.input==='touch')this.leave()}}
 cancel(){this.down=false;this.releaseAge=Infinity;this.touchOrigin=null;if(this.input==='touch')this.leave()}
 step(dt=1/60){this.acc+=clamp(Number.isFinite(dt)?dt:0,0,.1);while(this.acc>=1/60-1e-9){this.tick();this.acc=Math.max(0,this.acc-1/60)}return this.snapshot()}
 tick(){const {H,R}=this.profile,I=this.reduced?0:this.intensity,p=this.pointer;const px=p?.x??0,py=p?.y??0,r=this.height/2,L=(this.width-this.height)/2;
 const dist=Math.max(0,Math.hypot(Math.max(0,Math.abs(px)-L),py)-r),h=this.input==='touch'?(this.down&&p&&I?1:0):p&&I?clamp(1-dist/H.radius,0,1):0;
 this.h+=(h-this.h)*.15;this.press+=((this.down&&I?1:0)-this.press)*.22;
 const limitX=this.input==='touch'?presets.mobile.dragLimit:45,limitY=this.input==='touch'?presets.mobile.dragLimit:35;
 spring(this.x,clamp(px*H.magnetism*I,-limitX,limitX)*h,H.speed,H.persistence);spring(this.y,clamp(py*H.magnetism*I,-limitY,limitY)*h,H.speed,H.persistence);
 if(this.down){this.scale.x+=(1-R.compression*I-this.scale.x)*.25;this.scale.v=0}
 else if(this.releaseAge<R.rise/1000){this.scale.x+=(1+R.expansion*I-this.scale.x)*.48;this.releaseAge+=1/60}
 else{spring(this.scale,1,R.speed,R.persistence);this.releaseAge+=1/60}
 const cx=px-this.x.x,cy=py-this.y.x,N=this.points.length,perimeter=2*(this.width-this.height)+Math.PI*this.height;
 let best=0;for(let i=1;i<N;i++)if(Math.hypot(this.points[i].x-cx,this.points[i].y-cy)<Math.hypot(this.points[best].x-cx,this.points[best].y-cy))best=i;
 const q=this.points[best],fx=cx-q.x,fy=cy-q.y,len=Math.hypot(fx,fy)||1,force=Math.min(H.max*I,len*H.attraction*I)*h;
 this.points.forEach((o,i)=>{const arc=Math.min(Math.abs(i-best),N-Math.abs(i-best))*perimeter/N,fall=Math.exp(-.5*(arc/H.spread)**2);spring(o.dx,fx/len*force*fall,H.speed,H.persistence);spring(o.dy,fy/len*force*fall,H.speed,H.persistence)});
 }
 snapshot(){const {H,R}=this.profile,I=this.reduced?0:this.intensity;const z=this.reduced?1:this.scale.x;
 const points=this.points.map(p=>[p.x*z+(this.reduced?0:p.dx.x),p.y*z+(this.reduced?0:p.dy.x)]);
 const avg=k=>this.points.reduce((s,p)=>s+p[k].x,0)/this.points.length;
 return {path:smoothPath(points),x:this.reduced?0:this.x.x,y:this.reduced?0:this.y.x,scale:z,contentX:this.reduced?0:avg('dx')*H.coupling,contentY:this.reduced?0:avg('dy')*H.coupling,contentScale:1+(z-1)*R.coupling,weight:clamp(400+I*((this.input==='touch'?0:H.weight*this.h*(1-this.press))+R.weight*this.press),200,800),roundness:clamp(I*((this.input==='touch'?0:H.roundness*this.h*(1-this.press))+R.roundness*this.press),0,100),priority:this.down||this.releaseAge<.8?3:this.h>.01?2:Math.abs(z-1)>.001?1:0}}
}
function createShuffleBag(ids=Object.keys(shapeWeights),weights=shapeWeights,random=Math.random){let bag=[],last;const enabled=[...new Set(ids)];if(!enabled.length)throw Error('At least one shape required');return {next(){if(!bag.length)bag=[...enabled];let pool=bag.length>1?bag.filter(id=>id!==last):bag;let total=pool.reduce((s,id)=>s+(weights[id]>0?weights[id]:1),0),r=clamp(random(),0,.999999999)*total;let id=pool.at(-1);for(const x of pool){r-=weights[x]>0?weights[x]:1;if(r<0){id=x;break}}bag.splice(bag.indexOf(id),1);last=id;return id},remaining(){return [...bag]}}}
class ElasticChain {
 constructor(count,{reduced=false}={}){if(!Number.isInteger(count)||count<1)throw Error('count');this.reduced=reduced;this.items=Array.from({length:count},()=>({x:state(0),w:state(1),h:state(1)}));this.acc=0;}
 step(bodies,dt=1/60){if(bodies.length!==this.items.length)throw Error('Body count mismatch');const C=presets.chain;this.acc+=clamp(dt,0,.1);while(this.acc>=1/60-1e-9){this.acc=Math.max(0,this.acc-1/60);this.items.forEach((o,i)=>{let x=0,w=1,h=1;if(!this.reduced)bodies.forEach((b,j)=>{if(i===j)return;const dist=Math.abs(i-j),fall=C.propagation**(dist-1),energy=Math.max(0,(b.scale-1))*fall;const contact=Math.max(0,energy*(b.width??114)/2-C.gap*.25);x+=Math.sign(i-j)*contact*C.transfer;w-=contact/(b.width??114)*C.compression;h+=contact/(b.width??114)*C.compression*.55;const age=b.releaseAge??Infinity;if(age>=dist*.045&&age<.6){const t=age-dist*.045,wave=Math.sin(t/.6*Math.PI*2)*Math.exp(-t/.22)*C.rebound*fall;w+=wave;h+=wave*.7}});spring(o.x,x,C.speed,C.persistence);spring(o.w,clamp(w,.65,1.35),C.speed,C.persistence);spring(o.h,clamp(h,.65,1.35),C.speed,C.persistence)})}return this.items.map((o,i)=>({x:this.reduced?0:o.x.x,widthScale:this.reduced?1:o.w.x,heightScale:this.reduced?1:o.h.x,zIndex:bodies[i].priority??0}))}
}


// Mintlify adapter: decorate the existing controls; never replace their events or hit areas.
if (window.__figraniumDocsMotion) return;
const select = '#search-bar-entry,#assistant-entry,[data-component-part="products-selector-trigger"],#theme-preference-menu-trigger,.nav-tabs-item,[data-component-part="tab-button"]';
const tabSelector = '[data-component-part="tab-button"]';
const ns = 'http://www.w3.org/2000/svg';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const contrast = matchMedia('(forced-colors: active)');
const records = new Map(), groups = new Set(), pointers = new Map();
let raf = 0, last = 0;
function enabled() { return !reduced.matches && !contrast.matches && !document.hidden; }
function target(node) { return node instanceof Element ? node.closest(select) : null; }
function size(el) {
  if (!el || !el.isConnected || el.matches(':disabled,[aria-disabled="true"]')) return null;
  const r = el.getBoundingClientRect();
  return r.width >= r.height && r.height >= 18 && r.width <= 600 ? r : null;
}
function remove(g) {
  groups.delete(g);
  for (const item of g.items) {
    item.svg.remove();
    item.el.removeAttribute('data-bubblgum-motion');
    item.el.style.removeProperty('--bg-doc-motion-priority');
    records.delete(item.el);
  }
  for (const [id, item] of pointers) if (item.group === g) pointers.delete(id);
}
function clear() {
  for (const g of groups) remove(g);
  if (raf) cancelAnimationFrame(raf);
  raf = last = 0;
}
function make(el, input) {
  if (!enabled() || !size(el)) return null;
  if (records.has(el)) return records.get(el);
  let els = [el];
  const list = el.matches(tabSelector) && el.closest('[data-component-part="tabs-list"]');
  if (list) {
    const r = size(el);
    const row = [...list.querySelectorAll(tabSelector)].filter(e => {
      const s = size(e); return s && Math.abs(s.top - r.top) < 3;
    });
    if (row.length > 1 && row.length <= 8 && !row.some(e => records.has(e))) els = row;
  }
  const g = {items: [], chain: els.length > 1 ? new ElasticChain(els.length) : null, until: 0};
  for (const e of els) {
    const r = size(e);
    if (!r) continue;
    const svg = document.createElementNS(ns,'svg'), path = document.createElementNS(ns,'path');
    svg.setAttribute('class','bg-doc-motion-ink');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    svg.setAttribute('viewBox',[-r.width/2,-r.height/2,r.width,r.height].join(' '));
    svg.append(path);
    const body = new SoftBody({width:r.width,height:r.height,context:'dense',input});
    path.setAttribute('d',body.snapshot().path);
    const item = {el:e,svg,path,body,group:g,hover:false};
    g.items.push(item);
    records.set(e,item);
    e.append(svg);
    e.setAttribute('data-bubblgum-motion','');
  }
  if (!g.items.length) return null;
  if (g.items.length !== els.length) g.chain = null;
  groups.add(g);
  return records.get(el);
}
function wake(g) {
  g.until = performance.now() + 1500;
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
}
function tick(now) {
  raf = 0;
  if (!enabled()) { clear(); return; }
  const dt = Math.min(.05, Math.max(0,(now-last)/1000));
  last = now;
  let more = false;
  for (const g of groups) {
    if (g.items.some(i => !i.el.isConnected || !i.svg.isConnected)) { remove(g); continue; }
    if (now > g.until) {
      if (!g.items.some(i => i.hover || i.body.down)) remove(g);
      continue;
    }
    const frames = g.items.map(i => i.body.step(dt));
    const chain = g.chain?.step(frames.map((f,j)=>({scale:f.scale,width:g.items[j].body.width,releaseAge:g.items[j].body.releaseAge,priority:f.priority})),dt);
    g.items.forEach((i,j)=>{
      const f=frames[j], c=chain?.[j];
      const sx=clamp(c?.widthScale??1,.88,1.12), sy=clamp(c?.heightScale??1,.88,1.12);
      // On wider controls, constrain longitudinal release overshoot to the available gutter.
      const longitudinal=clamp(f.scale,1-18/i.body.width,1+18/i.body.width)/f.scale;
      i.path.setAttribute('d',f.path);
      i.path.setAttribute('transform','translate('+clamp(f.x+(c?.x??0),-8,8)+' '+clamp(f.y,-6,6)+') scale('+(sx*longitudinal)+' '+sy+')');
      if (g.chain) i.el.style.setProperty('--bg-doc-motion-priority',String(c.zIndex));
    });
    more = true;
  }
  if (more) raf = requestAnimationFrame(tick);
}
function point(i,e) {
  const r=i.el.getBoundingClientRect();
  i.body.setPointer(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);
}
function over(e) {
  if (e.pointerType==='touch') return;
  const el=target(e.target);
  if (!el || (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) return;
  const i=make(el,'mouse'); if (!i) return;
  i.body.setInput('mouse'); i.hover=true; point(i,e); wake(i.group);
}
function out(e) {
  const el=target(e.target), i=records.get(el);
  if (!i || (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) return;
  i.hover=false; i.body.leave(); wake(i.group);
}
function down(e) {
  if (e.button!==0 || !e.isPrimary) return;
  const i=make(target(e.target),e.pointerType==='touch'?'touch':'mouse'); if (!i) return;
  i.body.setInput(e.pointerType==='touch'?'touch':'mouse');
  i.hover=e.pointerType!=='touch'; point(i,e); i.body.pressDown(); pointers.set(e.pointerId,i); wake(i.group);
}
function move(e) {
  const i=pointers.get(e.pointerId)||records.get(target(e.target));
  if (!i || (!i.hover && !i.body.down)) return;
  point(i,e); wake(i.group);
}
function up(e) {
  const i=pointers.get(e.pointerId); if (!i) return;
  pointers.delete(e.pointerId);
  if (e.type==='pointercancel') { i.hover=false; i.body.cancel(); i.body.leave(); }
  else { i.body.release(); if (!i.hover || e.pointerType==='touch') i.body.leave(); }
  wake(i.group);
}
const passive={passive:true,capture:true};
document.addEventListener('pointerover',over,passive);
document.addEventListener('pointerout',out,passive);
document.addEventListener('pointerdown',down,passive);
document.addEventListener('pointermove',move,passive);
document.addEventListener('pointerup',up,passive);
document.addEventListener('pointercancel',up,passive);
document.addEventListener('scroll',clear,passive);
document.addEventListener('mintlify:navigate',clear);
document.addEventListener('visibilitychange',clear);
window.addEventListener('resize',clear,passive);
window.addEventListener('blur',clear);
window.addEventListener('pagehide',clear);
reduced.addEventListener('change',clear);
contrast.addEventListener('change',clear);
window.__figraniumDocsMotion = true;

})();
