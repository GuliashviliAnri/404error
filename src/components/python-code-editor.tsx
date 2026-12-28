'use client';

// Lightweight tokenizer for lesson visuals only; not a Python parser or validator.
const tokenPattern=/(#[^\n]*|(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(?:False|True|None|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b(?:print|input|range|len|int|float|str|bool|list|type)\b|\b\d+(?:\.\d+)?\b)/g;
const sqlPattern=/(--[^\n]*|'(?:''|[^'])*'|\b(?:SELECT|FROM|WHERE|AND|OR|NOT|NULL|AS|ORDER|BY|ASC|DESC|LIMIT|OFFSET|DISTINCT|JOIN|LEFT|INNER|ON|GROUP|HAVING|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|CHECK|BEGIN|COMMIT|ROLLBACK|WITH|OVER|PARTITION|EXISTS|CASE|WHEN|THEN|END|INDEX|EXPLAIN|VIEW|RETURNING|IS|COUNT|SUM|AVG|MIN|MAX|COALESCE)\b|\b\d+(?:\.\d+)?\b)/gi;
function tokens(line:string,label:string){
 const result:{text:string;kind:string}[]=[];let offset=0;
 for(const match of line.matchAll(label==="SQL"?sqlPattern:label==="Python 3"?tokenPattern:/(#[^\n]*|--[^\n]*|"(?:[^"])*"|'(?:[^'])*')/g)){
  const at=match.index??0;
  if(at>offset)result.push({text:line.slice(offset,at),kind:''});
  const value=match[0];
  const kind=(value.startsWith('#')||value.startsWith('--'))?'comment':/^["']/.test(value)?'string':/^\d/.test(value)?'number':/^(print|input|range|len|int|float|str|bool|list|type)$/.test(value)?'builtin':'keyword';
  result.push({text:value,kind});offset=at+value.length;
 }
 if(offset<line.length)result.push({text:line.slice(offset),kind:''});
 return result;
}
export function PythonCode({code,label='Python 3',lineNumbers=true}:{code:string;label?:string;lineNumbers?:boolean}){
 return <div className="py-code-card"><div className="py-code-toolbar"><span className="py-language"><span className="py-language-dot"/>{label}</span><button type="button" className="py-copy-button" onClick={()=>{void navigator.clipboard?.writeText(code)}} aria-label="კოდის კოპირება">კოპირება</button></div><div className="py-code-rows">{code.split('\n').map((line,i)=><div className="py-code-line" key={i}>{lineNumbers&&<span className="py-line-number" aria-hidden="true">{i+1}</span>}<code>{tokens(line,label).map((tok,j)=><span key={j} className={tok.kind?'py-token-'+tok.kind:undefined}>{tok.text}</span>)}{!line&&'\u00a0'}</code></div>)}</div></div>
}
