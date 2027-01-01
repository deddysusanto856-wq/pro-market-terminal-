import { readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';

const root = path.resolve('dist');
const required = ['index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'sw.js', 'icon.svg'];
for (const file of required) await stat(path.join(root, file));

const html = await readFile(path.join(root, 'index.html'), 'utf8');
const js = await readFile(path.join(root, 'app.js'), 'utf8');
const sw = await readFile(path.join(root, 'sw.js'), 'utf8');
const manifest = JSON.parse(await readFile(path.join(root, 'manifest.webmanifest'), 'utf8'));

for (const id of ['view-live', 'view-text', 'view-history', 'settingsModal', 'startBtn', 'translateBtn', 'transcriptFeed']) {
  assert.ok(html.includes(`id="${id}"`), `Missing UI element: ${id}`);
}
const ids = [...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML IDs detected');
assert.ok(html.includes('href="/styles.css"') && html.includes('src="/app.js"'), 'Core assets are not linked');
assert.ok(js.includes('function startListening()'), 'Live speech handler is missing');
assert.ok(js.includes('async function translate(text, source, target)'), 'Translation handler is missing');
assert.ok(js.includes("navigator.serviceWorker.register('/sw.js')"), 'Service worker registration is missing');
assert.ok(sw.includes('install') && sw.includes('fetch'), 'Service worker does not cache the app shell');
assert.equal(manifest.display, 'standalone');
assert.equal(manifest.orientation, 'any');
assert.ok(manifest.icons.some(icon => icon.src === '/icon.svg'), 'PWA icon is missing');
console.log(`LinguaLive validation passed: ${required.length} assets, ${ids.length} unique HTML IDs, live speech/translation handlers, service worker, and PWA manifest.`);
