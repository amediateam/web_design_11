import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import routes from '../config/routes.json';
const Home = lazy(()=>import('../pages/Home'));
const Placeholder = lazy(()=>import('../pages/RoutePlaceholder'));
// TODO: inferred from build — router choice is a scaffold decision, not verified.
export default function App(){return <><SiteHeader/><Suspense fallback={<p role="status">Loading…</p>}><Routes><Route path="/" element={<Home/>}/>{routes.filter(r=>r.path!=='/').map(r=><Route key={r.path} path={r.path} element={<Placeholder label={r.label} source={r.source}/>}/>)}<Route path="*" element={<main><h1>Page not available</h1><a href="/">Return home</a></main>}/></Routes></Suspense><footer>Independent recovery prototype · <a href="https://comma.surf/">Original website</a></footer></>}
