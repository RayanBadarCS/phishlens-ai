import { readFileSync, existsSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const localAssets = [...html.matchAll(/(?:src|href)="(?!https?:|#|mailto:)([^\"]+)"/g)]
  .map((match) => match[1].split(/[?#]/, 1)[0])
  .filter((asset) => !asset.startsWith('data:'));
const missing = localAssets.filter((asset) => !existsSync(asset));
const required = ['id="messageInput"', 'id="senderInput"', 'id="urlInput"', 'id="analyzeBtn"', 'aria-live="polite"'];
const missingMarkup = required.filter((fragment) => !html.includes(fragment));

if (missing.length || missingMarkup.length) {
  console.error('Static site validation failed.');
  if (missing.length) console.error(`Missing local assets: ${missing.join(', ')}`);
  if (missingMarkup.length) console.error(`Missing required interface elements: ${missingMarkup.join(', ')}`);
  process.exit(1);
}

console.log(`Static site validation passed (${localAssets.length} local assets, ${required.length} interface checks).`);

