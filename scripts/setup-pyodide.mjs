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
  await Promise.all(files.map((file) => access(path.join(source, file))));
} catch {
  console.error('Pyodide 0.29.3 ვერ მოიძებნა. ჯერ გაუშვი npm install პროექტის მთავარ საქაღალდეში.');
  process.exitCode = 1;
  process.exit();
}

await mkdir(destination, { recursive: true });
for (const file of files) {
  await copyFile(path.join(source, file), path.join(destination, file));
  const bytes = (await stat(path.join(destination, file))).size;
  console.log(`✓ /pyodide/${file} (${(bytes / 1024 / 1024).toFixed(2)} MB)`);
}
console.log('მზადაა! Python-ის ფაილები ახლა პროექტის public/pyodide საქაღალდეშია.');
