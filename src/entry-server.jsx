import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
export { ROUTES, ORG } from './routes';
export { SITE, PACKAGES, CITIES } from './data/site';
export const BASE = import.meta.env.BASE_URL;
export function render(url) {
  const b = BASE.replace(/\/$/, '');
  return renderToString(<StaticRouter location={b + url} basename={b || undefined}><App /></StaticRouter>);
}
