import { readFile, mkdir, rm, writeFile, stat } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import path from 'node:path';

const partPaths = Array.from({ length: 8 }, (_, i) =>
  path.join('.source', `lingualive-source.tar.gz.part-${String(i).padStart(2, '0')}.b64`)
);
const encoded = (await Promise.all(partPaths.map(p => readFile(p, 'utf8')))).join('').trim();
if (!encoded || encoded.length % 4 !== 0) throw new Error('Source archive base64 is incomplete');
const tar = gunzipSync(Buffer.from(encoded, 'base64'));
const outDir = path.resolve('dist');
await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

let offset = 0;
let extracted = 0;
while (offset + 512 <= tar.length) {
  const header = tar.subarray(offset, offset + 512);
  if (header.every(byte => byte === 0)) break;
  const field = (start, end) =>
    header.subarray(start, end).toString('utf8').split(String.fromCharCode(0), 1)[0].trim();
  const name = field(0, 100);
  const prefix = field(345, 500);
  const sizeText = field(124, 136);
  const size = sizeText ? Number.parseInt(sizeText, 8) : 0;
  if (!name || !Number.isFinite(size) || size < 0) throw new Error('Invalid tar entry header');
  const relative = path.posix.normalize(prefix ? `${prefix}/${name}` : name);
  if (relative === '..' || relative.startsWith('../') || path.posix.isAbsolute(relative)) {
    throw new Error('Unsafe path in source bundle');
  }
  const dataStart = offset + 512;
  const type = header[156];
  if (type === 0 || type === 48) {
    const target = path.join(outDir, relative);
    if (!target.startsWith(outDir + path.sep)) throw new Error('Unsafe output path');
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, tar.subarray(dataStart, dataStart + size));
    extracted++;
  }
  offset = dataStart + Math.ceil(size / 512) * 512;
}
for (const required of ['index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'sw.js', 'icon.svg']) {
  await stat(path.join(outDir, required));
}
console.log(`LinguaLive build complete: ${extracted} static assets generated in dist/.`);
