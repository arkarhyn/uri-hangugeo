// Cache-busters: node tools/stamp.mjs
// Gives every local script and stylesheet in index.html a ?v=<hash of the file>, so a browser
// fetches a file again as soon as it changes, with no hard refresh. Unchanged files keep their
// tag, so browsers keep their cached copy. Run it after changing any .js or .css file, then
// commit index.html with the change. tools/check.mjs fails while a tag is out of date.
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
// Matches src="x.js" / href="x.css", with or without ?v=..., skipping http(s) URLs.
const TAG = /(<(?:script src|link rel="stylesheet" href)=")(?!https?:)([^"?]+\.(?:js|css))(?:\?v=([0-9a-f]*))?(")/g;

// Line endings are normalized first, so the hash is the same on a CRLF or LF checkout.
const hashOf = f => crypto.createHash('sha256')
  .update(fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);

// Lists the tags whose ?v= doesn't match the file's content.
export function staleTags(html) {
  const out = [];
  for (const m of html.matchAll(TAG)) {
    if (!fs.existsSync(path.join(root, m[2]))) continue; // check.mjs reports missing lesson files
    if (m[3] !== hashOf(m[2])) out.push(m[2]);
  }
  return out;
}

export function stamp(html) {
  return html.replace(TAG, (all, pre, f, v, post) =>
    fs.existsSync(path.join(root, f)) ? `${pre}${f}?v=${hashOf(f)}${post}` : all);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const file = path.join(root, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const stale = staleTags(html);
  if (!stale.length) { console.log('All cache-busters are current.'); process.exit(0); }
  fs.writeFileSync(file, stamp(html));
  console.log(`Stamped ${stale.length} file(s): ${stale.join(', ')}`);
}
