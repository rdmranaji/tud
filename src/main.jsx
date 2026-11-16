import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import App from './App';

const el = document.getElementById('root');
const PREVIEW = import.meta.env.VITE_PREVIEW === '1';
const Router = PREVIEW ? MemoryRouter : BrowserRouter;
const app = <StrictMode><Router><App /></Router></StrictMode>;
!PREVIEW && el.hasChildNodes() ? hydrateRoot(el, app) : createRoot(el).render(app);
