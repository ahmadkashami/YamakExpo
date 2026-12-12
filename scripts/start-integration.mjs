#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function resolveLocalExpoBin() {
  const pkgPath = path.join(root, 'node_modules', 'expo', 'package.json');
  if (!existsSync(pkgPath)) {
    throw new Error('Local Expo package is missing (node_modules/expo). Refusing to auto-download. Install dependencies explicitly in an authorized task.');
  }
  let pkg;
  try {
    pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  } catch {
    throw new Error('Unable to read local Expo package metadata.');
  }
  const bin = pkg && pkg.bin;
  const rel = typeof bin === 'string' ? bin : (bin && typeof bin === 'object' ? bin.expo : null);
  if (typeof rel !== 'string' || !rel.trim()) {
    throw new Error('Local Expo CLI entrypoint is missing from package metadata.');
  }
  const abs = path.join(root, 'node_modules', 'expo', rel);
  if (!existsSync(abs)) {
    throw new Error('Local Expo CLI entrypoint file is missing. Refusing to auto-download.');
  }
  return abs;
}
const envFile = path.join(root, '.env.integration');
const approvedLocal = 'http://127.0.0.1:8000/api/mobile/v1/';

function parseDotenv(filePath) {
  const out = {};
  if (!existsSync(filePath)) throw new Error('.env.integration is missing. Copy .env.integration.example to .env.integration.');
  const text = readFileSync(filePath, 'utf8');
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || !line.includes('=')) continue;
    const idx = line.indexOf('=');
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    out[key] = value;
  }
  return out;
}

function normalizeBaseUrl(value) {
  const trimmed = (value || '').trim();
  if (!trimmed) throw new Error('EXPO_PUBLIC_API_URL is required in .env.integration.');
  const url = new URL(trimmed);
  if (url.username || url.password || url.search || url.hash) throw new Error('EXPO_PUBLIC_API_URL must not contain credentials/query/fragment.');
  const pathname = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
  return `${url.origin}${pathname}`;
}

const fileEnv = parseDotenv(envFile);
const appEnv = (fileEnv.EXPO_PUBLIC_APP_ENV || '').trim().toLowerCase();
const apiUrl = normalizeBaseUrl(fileEnv.EXPO_PUBLIC_API_URL || '');
if (appEnv !== 'integration') throw new Error('EXPO_PUBLIC_APP_ENV must be "integration" in .env.integration.');
if (apiUrl !== approvedLocal) throw new Error('EXPO_PUBLIC_API_URL must be the approved local integration API URL (http://127.0.0.1:8000/api/mobile/v1/).');

// Fail closed: do not allow inherited process env to silently override the approved integration destination.
for (const key of ['EXPO_PUBLIC_APP_ENV', 'EXPO_PUBLIC_API_URL']) {
  const inherited = (process.env[key] || '').trim();
  if (inherited) {
    const normalized = key === 'EXPO_PUBLIC_API_URL' ? normalizeBaseUrl(inherited) : inherited.toLowerCase();
    const expected = key === 'EXPO_PUBLIC_API_URL' ? approvedLocal : 'integration';
    if (normalized !== expected) {
      throw new Error(`Inherited ${key} conflicts with approved integration configuration. Unset it or set it to the approved integration value.`);
    }
  }
}

const childEnv = { ...process.env };
for (const [k, v] of Object.entries(fileEnv)) {
  if (k.startsWith('EXPO_PUBLIC_') || k === 'GOOGLE_MAPS_IOS_API_KEY' || k === 'GOOGLE_MAPS_ANDROID_API_KEY') {
    childEnv[k] = v;
  }
}
// Force approved values.
childEnv.EXPO_PUBLIC_APP_ENV = 'integration';
childEnv.EXPO_PUBLIC_API_URL = approvedLocal;
// Ensure Expo loads .env.integration (Expo env loader supports mode-specific files via NODE_ENV).
childEnv.NODE_ENV = 'development';

const expoBin = resolveLocalExpoBin();
const args = [expoBin, 'start', ...process.argv.slice(2)];
console.log(JSON.stringify({
  start: 'yamak-expo-integration',
  appEnv: 'integration',
  apiBaseUrl: approvedLocal,
  envFile: '.env.integration',
  expoCli: expoBin,
  note: 'Explicit integration start using local Expo CLI. No production fallback. No auto-download. No network request performed by launcher.'
}, null, 2));

const child = spawn(process.execPath, args, {
  cwd: root,
  stdio: 'inherit',
  env: childEnv,
});
child.on('exit', (code) => process.exit(code ?? 1));
