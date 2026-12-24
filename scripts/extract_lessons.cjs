const fs=require('fs');
const ts=require('typescript');
const file='src/lib/python-lessons.ts';
const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const moduleObj={exports:{}};
new Function('module','exports',js)(moduleObj,moduleObj.exports);
fs.writeFileSync('scripts/lesson-fixtures.json',JSON.stringify(moduleObj.exports.pythonLessons,null,2));
console.log('Extracted',moduleObj.exports.pythonLessons.length,'lessons');
