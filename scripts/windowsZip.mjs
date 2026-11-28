// Package the x64 release executable so Windows users can extract it and run it directly.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { zip } from '../src/io/zip.ts';

const root = new URL('../', import.meta.url);
const { version } = JSON.parse(await readFile(new URL('src-tauri/tauri.conf.json', root), 'utf8'));
const exe = await readFile(new URL('src-tauri/target/x86_64-pc-windows-msvc/release/kozue.exe', root));
const out = new URL('standalone/', root);
const archive = new URL(`Kozue_${version}_windows_x64.zip`, out);
await mkdir(out, { recursive: true });
await writeFile(archive, await zip([{ name: 'Kozue.exe', data: exe }]));
console.log(fileURLToPath(archive));
