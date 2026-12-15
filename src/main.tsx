import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './app/App';
import './styles/global.css';
import './styles/recovery-v3.css';
if(new URLSearchParams(window.location.search).get('recovery')==='v3') document.documentElement.dataset.recovery='v3';
createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><App/></BrowserRouter></StrictMode>);
