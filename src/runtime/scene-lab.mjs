// Independent reference implementation. Original formulas and timeline semantics HOLD.
export function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
export function progress(elapsed,duration){if(!Number.isFinite(elapsed)||!Number.isFinite(duration)||duration<=0)throw new RangeError('Invalid time');return clamp(elapsed/duration,0,1)}
export function interpolate(a,b,t){return a+(b-a)*clamp(t,0,1)}
export function dragPosition(start,delta,container,element){return {x:clamp(start.x+delta.x,0,Math.max(0,container.width-element.width)),y:clamp(start.y+delta.y,0,Math.max(0,container.height-element.height))}}
export function createFrameController({request,cancel,now,onFrame,duration}){let id=null,start=0,active=false,generation=0;function stop(){active=false;generation++;if(id!==null)cancel(id);id=null}function begin(){stop();active=true;start=now();const current=generation;function tick(time){if(!active||current!==generation)return;id=null;const p=progress(time-start,duration);onFrame(p);if(!active||current!==generation)return;if(p===1){active=false;return}id=request(tick)}id=request(tick)}return {begin,stop,isActive:()=>active}}
