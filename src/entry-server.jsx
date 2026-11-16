import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
export { ROUTES, ORG } from './routes';
export { SITE, PACKAGES, CITIES } from './data/site';
export function render(url) {
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>);
}
