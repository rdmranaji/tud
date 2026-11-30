// Builds ONE self-contained HTML file (JS, CSS, images inlined) for the claude.ai preview link.
import fs from 'node:fs'; import path from 'node:path';
const d = 'dist-preview';
let html = fs.readFileSync(path.join(d, 'index.html'), 'utf8');
const js = fs.readdirSync(path.join(d, 'static')).find((f) => f.endsWith('.js'));
const css = fs.readdirSync(path.join(d, 'static')).find((f) => f.endsWith('.css'));
const assets = {};
// walks sub-folders too (media/projects/...), so every image the site uses is embedded
const add = (dir, url, mime) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
  if (e.isDirectory()) return add(path.join(dir, e.name), url + e.name + '/', mime);
  const m = mime(e.name); if (m) assets[url + e.name] = `data:${m};base64,` + fs.readFileSync(path.join(dir, e.name)).toString('base64');
});
const mime = (f) => f.endsWith('.webp') ? 'image/webp' : f.endsWith('.jpg') ? 'image/jpeg' : f.endsWith('.png') ? 'image/png' : null;
add('public/assets', '/assets/', mime);
add('public/media', '/media/', mime);
html = html.replace(/<script type="module"[^>]*src="[^"]+"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*href="\/static\/[^"]+"[^>]*>/, '')
  .replace('<!--app-head-->', '<title>TUD Spaces website preview</title>').replace('<!--app-tracking-->', '').replace('<!--app-html-->', '')
  .replace(/<link rel="(icon|apple-touch-icon)"[^>]*>\n?/g, '')
  .replace('</head>', () => `<style>${fs.readFileSync(path.join(d, 'static', css), 'utf8')}</style><script>window.__ASSETS=${JSON.stringify(assets)}</script></head>`)
  .replace('</body>', () => `<script type="module">${fs.readFileSync(path.join(d, 'static', js), 'utf8').replace(/<\/script/g, '<\\/script')}</script></body>`);
fs.writeFileSync('preview.html', html);
console.log('preview.html', (html.length / 1024 / 1024).toFixed(2), 'MB');
