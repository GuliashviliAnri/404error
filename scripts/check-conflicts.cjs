const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const skip = new Set(['node_modules','.next','.git']);
const exts = new Set(['.tsx','.ts','.js','.cjs','.mjs','.css','.json','.sql','.md']);
const markers = /^(<<<<<<< |=======\s*$|>>>>>>> )/m;
let checked=0; const broken=[];
function visit(folder) { for (const entry of fs.readdirSync(folder,{withFileTypes:true})) {
 if(skip.has(entry.name)) continue; const pathname=path.join(folder,entry.name);
 if(entry.isDirectory()) visit(pathname); else if(exts.has(path.extname(entry.name))){ checked++; if(markers.test(fs.readFileSync(pathname,'utf8'))) broken.push(path.relative(root,pathname)); }
}}
visit(root);
if(broken.length){console.error('Unresolved Git conflict markers:',broken.join(', '));process.exitCode=1;}
else console.log('OK: no Git conflict markers in',checked,'source files');
