'use client';
import {useRef,useState} from 'react';
import type {KeyboardEvent,UIEvent} from 'react';

// Lightweight tokenizer for lesson visuals only; not a Python parser or validator.
const tokenPattern=/(#[^\n]*|(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(?:False|True|None|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b(?:print|input|range|len|int|float|str|bool|list|type)\b|\b\d+(?:\.\d+)?\b)/g;
function tokens(line:string){
 const result:{text:string;kind:string}[]=[];let offset=0;
 for(const match of line.matchAll(tokenPattern)){
  const at=match.index??0;
  if(at>offset)result.push({text:line.slice(offset,at),kind:''});
  const value=match[0];
  const kind=value.startsWith('#')?'comment':/^["']/.test(value)?'string':/^\d/.test(value)?'number':/^(print|input|range|len|int|float|str|bool|list|type)$/.test(value)?'builtin':'keyword';
  result.push({text:value,kind});offset=at+value.length;
 }
 if(offset<line.length)result.push({text:line.slice(offset),kind:''});
 return result;
}
export function PythonCode({code,label='Python 3',lineNumbers=true}:{code:string;label?:string;lineNumbers?:boolean}){
 return <div className="py-code-card"><div className="py-code-toolbar"><span className="py-language"><span className="py-language-dot"/>{label}</span><button type="button" className="py-copy-button" onClick={()=>{void navigator.clipboard?.writeText(code)}} aria-label="კოდის კოპირება">კოპირება</button></div><div className="py-code-rows">{code.split('\n').map((line,i)=><div className="py-code-line" key={i}>{lineNumbers&&<span className="py-line-number" aria-hidden="true">{i+1}</span>}<code>{tokens(line).map((tok,j)=><span key={j} className={tok.kind?'py-token-'+tok.kind:undefined}>{tok.text}</span>)}{!line&&'\u00a0'}</code></div>)}</div></div>
}
export default function PythonCodeEditor({value,onChange}:{value:string;onChange:(value:string)=>void}){
 const backdrop=useRef<HTMLDivElement>(null);
 const input=useRef<HTMLTextAreaElement>(null);
 const [hint,setHint]=useState(false);
 const lines=value.split('\n');
 const syncScroll=(event:UIEvent<HTMLTextAreaElement>)=>{if(backdrop.current){backdrop.current.scrollTop=event.currentTarget.scrollTop;backdrop.current.scrollLeft=event.currentTarget.scrollLeft}};
 const updateSelection=(replacement:string,start:number,end:number,cursor:number)=>{
  onChange(value.slice(0,start)+replacement+value.slice(end));
  requestAnimationFrame(()=>{input.current?.focus();input.current?.setSelectionRange(cursor,cursor)});
 };
 const onKeyDown=(event:KeyboardEvent<HTMLTextAreaElement>)=>{
  const el=event.currentTarget;
  if(event.key==='Tab'){
   event.preventDefault();const start=el.selectionStart,end=el.selectionEnd;
   updateSelection('    ',start,end,start+4);
  } else if(event.key==='Enter'){
   event.preventDefault();const start=el.selectionStart,end=el.selectionEnd;
   const before=value.slice(0,start).split('\n').at(-1)??'';
   const indent=(before.match(/^\s*/)?.[0]??'')+(before.trimEnd().endsWith(':')?'    ':'');
   updateSelection('\n'+indent,start,end,start+indent.length+1);
  }
 };
 return <div className="learning-editor"><div className="learning-editor-top"><span><span className="py-language-dot"/> main.py <span className="learning-editor-mode">Python 3 · Editor</span></span><button type="button" className="learning-editor-help" aria-expanded={hint} onClick={()=>setHint(x=>!x)}>მინიშნება {hint?'−':'+'}</button></div><div className="learning-editor-workspace"><div className="learning-editor-gutter" aria-hidden="true">{lines.map((_,i)=><div key={i}>{i+1}</div>)}</div><div className="learning-editor-input"><div ref={backdrop} className="learning-editor-highlight" aria-hidden="true"><pre>{lines.map((line,i)=><span className="editor-line" key={i}>{tokens(line).map((part,j)=><span key={j} className={part.kind?'py-token-'+part.kind:undefined}>{part.text}</span>)}{'\n'}</span>)}</pre></div><textarea ref={input} value={value} onChange={e=>onChange(e.target.value)} onScroll={syncScroll} onKeyDown={onKeyDown} spellCheck={false} autoCapitalize="off" autoCorrect="off" aria-label="Python კოდის რედაქტორი" rows={Math.max(7,lines.length+2)}/></div></div><div className="learning-editor-status"><span>● რედაქტირება</span><span>Tab: 4 სივრცე · Enter: ინდენტაცია</span></div>{hint&&<div className="learning-editor-hint">რჩევა: ტექსტი მოათავსე ბრჭყალებში, მნიშვნელობა ცვლადს მიანიჭე <code>=</code> ნიშნით და შედეგი გამოიტანე უკვე ნასწავლი <code>print()</code>-ით. ფერადი ტექსტი მხოლოდ წაკითხვაში გეხმარება — პასუხს ავტომატურად არ ამოწმებს.</div>}</div>
}
