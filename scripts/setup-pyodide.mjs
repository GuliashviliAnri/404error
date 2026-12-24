import { access, copyFile, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'node_modules', 'pyodide');
const destination = path.join(root, 'public', 'pyodide');
const files = [
  'pyodide.js',
  'pyodide.asm.js',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
];

try {
  for (const file of files) {
    const info = await stat(path.join(source, file));
    if (!info.isFile() || info.size === 0) throw new Error(file + ' is missing or empty');
  }
} catch (error) {
  console.error('404error: Pyodide-ის ფაილები ვერ მოიძებნა node_modules/pyodide-ში.');
  console.error('პროექტის მთავარ საქაღალდეში ჯერ გაუშვი npm install, შემდეგ npm run dev.');
  console.error(String(error));
  process.exit(1);
}

await mkdir(destination, { recursive: true });
let copied = 0;
for (const file of files) {
  const from = path.join(source, file);
  const to = path.join(destination, file);
  const sourceInfo = await stat(from);
  const destinationInfo = await stat(to).catch(() => null);
  if (!destinationInfo || destinationInfo.size !== sourceInfo.size) {
    await copyFile(from, to);
    copied++;
  }
  await access(to);
}
console.log('404error: Python Runtime მზადაა (/pyodide/pyodide.js). ' +
  (copied ? copied + ' ფაილი მომზადებულია.' : 'ფაილები უკვე ადგილზეა.'));
