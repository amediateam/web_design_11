import {lazy,Suspense} from 'react';
import {Route,Routes,Link} from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import routes from '../config/routes.json';
const Home=lazy(()=>import('../pages/Home'));
const ObservedPage=lazy(()=>import('../pages/ObservedPage'));
// React Router is the independent prototype's choice, not confirmed original routing.
export default function App(){return <><SiteHeader/><Suspense fallback={<p role="status">Loading…</p>}><Routes><Route path="/" element={<Home/>}/>{routes.filter(r=>r.path!=='/').map(r=><Route key={r.path} path={r.path} element={<ObservedPage key={r.path} path={r.path}/>}/>)}<Route path="*" element={<main><h1>Page not available</h1><Link to="/">Return home</Link></main>}/></Routes></Suspense><footer>Independent recovery prototype · <a href="https://comma.surf/">Original website</a></footer></>}
