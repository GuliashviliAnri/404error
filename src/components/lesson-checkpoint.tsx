'use client';
import {useEffect,useRef,useState} from 'react';
import type {PythonLesson} from '@/lib/python-lessons';
import PythonCodeEditor,{PythonCode} from '@/components/python-code-editor';

type Execution={output:string;error:string;correct:boolean;reason:string};
function describePythonError(error:string){
 if(/SyntaxError/.test(error))return 'სინტაქსური შეცდომაა — გადაამოწმე ბრჭყალები, ფრჩხილები და ბრძანების ჩაწერა.';
 if(/NameError/.test(error))return 'გამოყენებულია სახელი, რომელიც ჯერ არ არის განსაზღვრული. შეამოწმე ცვლადის სახელის მართლწერა.';
 if(/IndentationError/.test(error))return 'შეწევის შეცდომაა — გადაამოწმე ხაზის დასაწყისში სივრცეები.';
 if(/TypeError/.test(error))return 'ტიპების შეუთავსებლობაა — გადაამოწმე რა მნიშვნელობებზე ასრულებ მოქმედებას.';
 return 'შეამოწმე Python-ის შეცდომის ტექსტი და შესაბამისი კოდის ხაზი.';
}
export default function LessonCheckpoint({lesson}:{lesson:PythonLesson}){
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const [graded,setGraded]=useState(false);
 const [draft,setDraft]=useState('');
 const [showSolution,setShowSolution]=useState(false);
 const [result,setResult]=useState<Execution|null>(null);
 const [running,setRunning]=useState(false);
 const [stage,setStage]=useState('');
 const workerRef=useRef<Worker|null>(null);
 const timeoutRef=useRef<ReturnType<typeof setTimeout>|null>(null);
 const questions=lesson.questions;
 const score=questions.reduce((sum,q,i)=>sum+(answers[i]===q.answer?1:0),0);
 const pct=Math.round(score/questions.length*100);
 const cleanup=()=>{if(timeoutRef.current)clearTimeout(timeoutRef.current);timeoutRef.current=null;workerRef.current?.terminate();workerRef.current=null;};
 useEffect(()=>()=>{if(timeoutRef.current)clearTimeout(timeoutRef.current);workerRef.current?.terminate();},[]);
 const runCode=()=>{
   if(!draft.trim()||running)return;
   cleanup();setRunning(true);setResult(null);setShowSolution(false);setStage('Python იტვირთება…');
   const worker=new Worker('/python-practice-worker.js');workerRef.current=worker;
   // First load initializes the locally hosted Python WebAssembly runtime.
   timeoutRef.current=setTimeout(()=>{cleanup();setRunning(false);setStage('');setResult({output:'',error:'გაშვების დრო ამოიწურა. გადაამოწმე ლოკალური Pyodide ფაილები და სცადე ხელახლა.',correct:false,reason:'შესრულება შეჩერდა.'});},45000);
   worker.onmessage=event=>{
     const msg=event.data;
     if(msg.type==='loading'){setStage('Python-ის გარემო იტვირთება…');return;}
     if(msg.type==='running'){
       setStage('კოდი სრულდება…');
       if(timeoutRef.current)clearTimeout(timeoutRef.current);
       timeoutRef.current=setTimeout(()=>{cleanup();setRunning(false);setStage('');setResult({output:'',error:'შესრულება 8 წამში ვერ დასრულდა — შესაძლოა კოდში უსასრულო ციკლია.',correct:false,reason:'კოდის გაშვება შეჩერდა.'});},8000);
       return;
     }
     if(msg.type==='result'){
       cleanup();setRunning(false);setStage('');setResult({output:msg.output||'',error:msg.error||'',correct:!!msg.correct,reason:msg.reason||''});
     }
   };
   worker.onerror=()=>{cleanup();setRunning(false);setStage('');setResult({output:'',error:'Python-ის ლოკალური გარემო ვერ ჩაიტვირთა. Terminal-ში გაუშვი npm run setup:python და გადაამოწმე /pyodide/pyodide.js.',correct:false,reason:'გაშვება ვერ შესრულდა.'});};
   worker.postMessage({code:draft,taskId:lesson.slug==='introduction'?'first-program':lesson.slug});
 };
 return <div className="checkpoint" id="checkpoint">
  <div className="checkpoint-header"><div><span className="kicker">გაკვეთილის გამეორება</span><h2>შევამოწმოთ, რა გაიგე</h2><p>ჯერ უპასუხე კითხვებს, შემდეგ დაწერე საკუთარი პროგრამა და გაუშვი საიტზევე. ეს ჯერ არ არის ოფიციალური გამოცდა.</p></div><div className="checkpoint-score"><strong>{graded?pct+'%':'—'}</strong><span>მიზანი 80%</span></div></div>
  <div className="checkpoint-questions">{questions.map((q,i)=><section className="check-question" key={i}><div className="check-qtop"><span>{String(i+1).padStart(2,'0')} / {questions.length}</span><span className="question-chip">{q.tag}</span></div><h3>{q.q}</h3>{q.code&&<PythonCode code={q.code}/>}<div className="check-answers">{q.options.map((option,n)=><label key={n} className={'check-option '+(answers[i]===n?'is-selected':'')}><input type="radio" disabled={graded} checked={answers[i]===n} name={'checkpoint-'+lesson.slug+'-'+i} onChange={()=>setAnswers(prev=>({...prev,[i]:n}))}/><span className={q.code?'check-answer-mono':undefined}>{option}</span></label>)}</div>{graded&&<p className={'check-explanation '+(answers[i]===q.answer?'correct':'incorrect')}>{answers[i]===q.answer?'✓ სწორია. ':'↳ განმარტება: '}{q.why}</p>}</section>)}</div>
  {!graded?<button className="btn btn-primary" disabled={Object.keys(answers).length!==questions.length} onClick={()=>setGraded(true)}>შეამოწმე პასუხები →</button>:<div className="check-outcome"><strong>{pct>=80?'კითხვებზე მინიმალური ზღვარი გადალახე!':'გაიმეორე შესაბამისი ახსნა და სცადე თავიდან.'}</strong><p>შედეგი: {score}/{questions.length} ({pct}%). ეს არის მიმდინარე გაკვეთილის თვითშემოწმება.</p><button className="btn btn-outline btn-small" onClick={()=>{setGraded(false);setAnswers({})}}>თავიდან ცდა ↺</button></div>}
  <section className="practice-box"><div className="practice-heading"><div><span className="kicker">პრაქტიკული დავალება</span><h3>{lesson.practice.title}</h3></div><span className="question-chip">Python 3</span></div><p>{lesson.practice.prompt}</p><p className="practice-guidance">დაწერე კოდი აქ ან ჩააკოპირე PyCharm-იდან / VS Code-იდან. რედაქტორი ყოველთვის ცარიელით იწყება. Python-ის გაშვება მუშაობს ლოკალური Pyodide ფაილებით (დაყენება: npm run setup:python).</p><label className="editor-label" htmlFor="practice-editor">შენი კოდი · main.py</label><PythonCodeEditor value={draft} onChange={value=>{setDraft(value);setResult(null);setShowSolution(false);}}/>
  <div className="practice-run-bar"><span>შეასრულე დავალება და ნახე რეალური Output.</span><button className="btn btn-primary" disabled={!draft.trim()||running} onClick={runCode}>{running?'იტვირთება…':'▶ კოდის გაშვება'}</button></div>
  {running&&<p className="practice-loading" role="status">{stage}</p>}
  {result&&<div className="practice-result" aria-live="polite"><div className="practice-result-header"><b>Output / შედეგი</b><span className={result.correct?'practice-pass':'practice-review'}>{result.error?'შეცდომა':result.correct?'✓ შესრულებულია':'შესამოწმებელია'}</span></div><pre>{result.output||'(პროგრამამ არაფერი დაბეჭდა)'}</pre>{result.error&&<><b className="practice-error-label">Python Error</b><pre className="practice-error-output">{result.error}</pre><p>{describePythonError(result.error)}</p></>}<p className={result.correct?'practice-feedback-ok':'practice-feedback-help'}>{result.reason}</p>{result.correct&&<button className="btn btn-outline btn-small" onClick={()=>setShowSolution(s=>!s)}>{showSolution?'დამალე მარტივი გადაწყვეტა':'ნახე მარტივი გადაწყვეტა'}</button>}</div>}
  {showSolution&&result?.correct&&<div className="solution-panel"><b>ერთ-ერთი მარტივი გადაწყვეტა</b><PythonCode code={lesson.practice.solution}/><p>შენი გადაწყვეტა შეიძლება განსხვავებული იყოს. შეფასება ეფუძნება შესრულებას, კოდის სტრუქტურას და ამ კონკრეტული ამოცანის მოთხოვნებს.</p></div>}
  <div className="practice-footer"><span>კოდი სრულდება ბრაუზერის ცალკე Worker-ში (Pyodide). კოდი Next.js სერვერზე არ იგზავნება. ეს არის დამწყების პრაქტიკის შეფასება და არა ოფიციალური 80%-იანი გამოცდა.</span></div>
  </section>
 </div>;
}
