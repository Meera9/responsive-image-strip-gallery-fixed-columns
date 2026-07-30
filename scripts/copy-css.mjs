import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(root, 'src/style.css');
const dest = resolve(root, 'dist/style.css');

mkdirSync(resolve(root, 'dist'), { recursive: true });
copyFileSync(src, dest);
console.log('Copied style.css → dist/style.css');
