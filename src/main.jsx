import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import App from './App';

const el = document.getElementById('root');
const PREVIEW = import.meta.env.VITE_PREVIEW === '1';
const Router = PREVIEW ? MemoryRouter : BrowserRouter;
const basename = PREVIEW ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;
const app = <StrictMode><Router basename={basename}><App /></Router></StrictMode>;
!PREVIEW && el.hasChildNodes() ? hydrateRoot(el, app) : createRoot(el).render(app);
