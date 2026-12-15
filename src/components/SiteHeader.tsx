import { Link } from 'react-router-dom';
import { useState } from 'react';
import routes from '../config/routes.json';
function BaselineHeader(){return <header><Link className="brand" to="/">comma<span>,</span></Link><nav aria-label="Main navigation">{['Product','Main','Resources'].map(g=><details key={g}><summary>{g==='Main'?'Company':g}</summary><div className="nav-menu">{routes.filter(r=>r.group===g).map(r=><Link key={r.path} to={r.path} onClick={e=>e.currentTarget.closest('details')?.removeAttribute('open')}>{r.label}</Link>)}</div></details>)}</nav><a className="button" href="https://app.comma.surf/">Get started</a></header>}
function CompactHeader(){
 const [open,setOpen]=useState(false);
 const groups=['Product','Main','Resources'];
 function close(){setOpen(false)}
 return <header className="recovery-header" onKeyDown={e=>{if(e.key==='Escape'){close();const el=e.currentTarget.querySelector<HTMLButtonElement>('.recovery-menu-toggle');if(el&&el.offsetWidth)el.focus()}}}>
 <Link className="brand" to="/?recovery=v3" onClick={close}>comma<span>,</span></Link>
 <nav id="recovery-navigation" aria-label="Main navigation" className={open?'is-open':''}>{groups.map(g=><details key={g}><summary>{g==='Main'?'Company':g}</summary><div className="nav-menu">{routes.filter(r=>r.group===g).map(r=><Link key={r.path} to={r.path+'?recovery=v3'} onClick={e=>{e.currentTarget.closest('details')?.removeAttribute('open');close()}}>{r.label}</Link>)}</div></details>)}</nav>
 <div className="recovery-header-actions"><a className="button" href="https://app.comma.surf/">Get started</a><button className="recovery-menu-toggle" type="button" aria-controls="recovery-navigation" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?'Close':'Menu'}</button></div>
 </header>
}
// Geometry and colors are sampled original tokens; menu interaction is independent.
export default function SiteHeader(){return document.documentElement.dataset.recovery==='v3'?<CompactHeader/>:<BaselineHeader/>}
