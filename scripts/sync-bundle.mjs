/**
 * Authorized local/build-time CMS bundle sync helper.
 *
 * Usage (server/dev only — never expose NV_SYNC_KEY in browser bundles):
 *   NV_SYNC_KEY=<your-sync-key> node scripts/sync-bundle.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'public', 'cms-sync');

const TENANT_ID = Number(process.env.VITE_TENANT_ID || 27);
const API_BASE = (process.env.VITE_API_BASE_URL || 'https://api.nextvalley.in/api/frontend').replace(/\/+$/, '');
const SYNC_KEY = process.env.NV_SYNC_KEY || '';

if (!SYNC_KEY) {
  console.error('Error: NV_SYNC_KEY environment variable is required.');
  process.exit(1);
}

const url = `${API_BASE}/bundle?tenant_id=${encodeURIComponent(TENANT_ID)}`;
const res = await fetch(url, {
  headers: {
    Accept: 'application/json',
    'X-NV-Sync-Key': SYNC_KEY,
  },
});

if (!res.ok) {
  console.error(`Failed to pull bundle: HTTP ${res.status}`);
  process.exit(1);
}

const payload = await res.json();
const bundle = payload?.data || payload;

if (!bundle || !bundle.sections) {
  console.error('Invalid bundle payload received.');
  process.exit(1);
}

await fs.mkdir(outDir, { recursive: true });
await fs.writeFile(path.join(outDir, 'bundle.json'), JSON.stringify(bundle, null, 2), 'utf8');

for (const [section, data] of Object.entries(bundle.sections)) {
  if (!/^[a-z0-9_]+$/.test(section)) continue;
  const envelope = {
    success: true,
    status: 'success',
    message: 'Loaded from local synced CMS cache',
    data,
    synced_at: new Date().toISOString(),
  };
  await fs.writeFile(path.join(outDir, `${section}.json`), JSON.stringify(envelope, null, 2), 'utf8');
}

console.log(`Synced bundle for tenant ${TENANT_ID} into ${outDir}`);
