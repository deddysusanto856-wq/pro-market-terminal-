import { readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
const root = path.resolve('dist');
const required = ['index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'sw.js', 'icon.svg'];
for (const file of required) await stat(path.join(root, file));
const html = await readFile(path.join(root, 'index.html'), 'utf8');
const js = await readFile(path.join(root, 'app.js'), 'utf8');
const manifest = JSON.parse(await readFile(path.join(root, 'manifest.webmanifest'), 'utf8'));
for (const id of ['view-live', 'view-text', 'view-history', 'settingsModal', 'startBtn']) {
  assert.ok(html.includes(`id="${id}"`), `Missing UI element: ${id}`);
}
assert.match(js, /function startListening\\(/);
assert.match(js, /async function translate\\(/);
assert.match(js, /navigator\\.serviceWorker\\.register/);
assert.equal(manifest.display, 'standalone');
assert.equal(manifest.orientation, 'any');
console.log(`LinguaLive validation passed: ${required.length} assets, 3 views, speech/translation handlers, PWA manifest.`);
