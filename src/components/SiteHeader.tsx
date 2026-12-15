import { Link, useLocation } from 'react-router-dom';
import { useLayoutEffect, useState, useSyncExternalStore } from 'react';
import routes from '../config/routes.json';
import accepted from '../config/v3-accepted-viewports.json';
function BaselineHeader({suffix}:{suffix:string}){return <header><Link className="brand" to={'/'+suffix}>comma<span>,</span></Link><nav aria-label="Main navigation">{['Product','Main','Resources'].map(g=><details key={g}><summary>{g==='Main'?'Company':g}</summary><div className="nav-menu">{routes.filter(r=>r.group===g).map(r=><Link key={r.path} to={r.path+suffix} onClick={e=>e.currentTarget.closest('details')?.removeAttribute('open')}>{r.label}</Link>)}</div></details>)}</nav><a className="button" href="https://app.comma.surf/">Get started</a></header>}
function CompactHeader({suffix}:{suffix:string}){
 const [open,setOpen]=useState(false);
 const groups=['Product','Main','Resources'];
 function close(){setOpen(false)}
 return <header className="recovery-header" onKeyDown={e=>{if(e.key==='Escape'){close();const el=e.currentTarget.querySelector<HTMLButtonElement>('.recovery-menu-toggle');if(el&&el.offsetWidth)el.focus()}}}>
 <Link className="brand" to={'/'+suffix} onClick={close}>comma<span>,</span></Link>
 <nav id="recovery-navigation" aria-label="Main navigation" className={open?'is-open':''}>{groups.map(g=><details key={g}><summary>{g==='Main'?'Company':g}</summary><div className="nav-menu">{routes.filter(r=>r.group===g).map(r=><Link key={r.path} to={r.path+suffix} onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');close()}}>{r.label}</Link>)}</div></details>)}</nav>
 <div className="recovery-header-actions"><a className="button" href="https://app.comma.surf/">Get started</a><button className="recovery-menu-toggle" type="button" aria-controls="recovery-navigation" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?'Close':'Menu'}</button></div>
 </header>
}
// Geometry and colors are sampled original tokens; menu interaction is independent.
function subscribeViewport(cb:()=>void){window.addEventListener('resize',cb);return ()=>window.removeEventListener('resize',cb)}
function viewport(){return `${window.innerWidth}x${window.innerHeight}`}
export default function SiteHeader(){
 const location=useLocation();const size=useSyncExternalStore(subscribeViewport,viewport);
 const requested=new URLSearchParams(location.search).get('recovery');
 const suffix=requested==='v3'||requested==='v3-lab'?'?recovery='+requested:'';
 const enabled=requested==='v3-lab'||(requested==='v3'&&accepted.some(p=>p.path===location.pathname&&p.viewport===size));
 useLayoutEffect(()=>{if(enabled)document.documentElement.dataset.recovery='v3';else delete document.documentElement.dataset.recovery;return ()=>{delete document.documentElement.dataset.recovery}},[enabled]);
 return enabled?<CompactHeader suffix={suffix}/>:<BaselineHeader suffix={suffix}/>;
}
