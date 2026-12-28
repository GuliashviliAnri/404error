'use client';
import {useState} from 'react';
import type {PublicExamQuestion} from '@/lib/exam';
import {PythonCode} from './python-code-editor';

type Result={correct:number;total:number;percentage:number;passed:boolean;details:{id:string;correct:boolean;explanation:string;correctOption:string}[]};
export default function PythonFinalExam({questions,courseSlug="python-basics",courseLabel="Python"}:{questions:PublicExamQuestion[];courseSlug?:string;courseLabel?:string}){
 const [answers,setAnswers]=useState<Record<string,number>>({});
 const [result,setResult]=useState<Result|null>(null);
 const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 const count=Object.keys(answers).length;
 async function submit(){
  if(count!==questions.length||busy)return;
  setBusy(true);setError('');
  try{
   const response=await fetch(`/api/exams/${courseSlug}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({answers})});
   const data=await response.json();
   if(!response.ok)throw new Error(data.error||'შეფასება ვერ შესრულდა.');
   setResult(data);
  }catch(e){setError(e instanceof Error?e.message:'სერვერთან კავშირი ვერ მოხერხდა.');}
  finally{setBusy(false);}
 }
 return <div className="checkpoint">
  <div className="checkpoint-header"><div><span className="kicker">{courseLabel} · შემაჯამებელი ტესტი</span><h2>თეორია და კოდის ანალიზი</h2><p>კითხვები მოიცავს კურსის ყველა გამოქვეყნებულ გაკვეთილს. სწორი პასუხები გამოჩნდება მხოლოდ ჩაბარების შემდეგ. მინიმალური ზღვარი — 80%.</p></div><div className="checkpoint-score"><strong>{count}/{questions.length}</strong><span>პასუხი</span></div></div>
  <div className="checkpoint-questions">{questions.map((q,i)=>{const detail=result?.details.find(d=>d.id===q.id);return <section className="check-question" key={q.id}><div className="check-qtop"><span>{String(i+1).padStart(2,'0')} / {questions.length} · {q.section}</span><span className="question-chip">{q.tag}</span></div><h3>{q.question}</h3>{q.code&&<PythonCode code={q.code} label={q.language}/>}<div className="check-answers">{q.options.map((option,n)=><label className={'check-option '+(answers[q.id]===n?'is-selected':'')} key={n}><input type="radio" name={'exam-'+q.id} disabled={!!result} checked={answers[q.id]===n} onChange={()=>setAnswers(old=>({...old,[q.id]:n}))}/><span>{option}</span></label>)}</div>{detail&&<p className={'check-explanation '+(detail.correct?'correct':'incorrect')}>{detail.correct?'✓ სწორია. ':'✕ სწორი პასუხი: '+detail.correctOption+'. '}{detail.explanation}</p>}</section>})}</div>
  {result?<div className="check-outcome" role="status"><h3>{result.passed?'თეორიის ზღვარი გადალახულია':'საჭიროა გამეორება'}</h3><p>{result.correct}/{result.total} სწორი პასუხი · {result.percentage}% · მინიმუმ 80%.</p><p>ეს შედეგი არის თეორიული ტესტის შეფასება. პრაქტიკული კოდი, მომხმარებლის იდენტიფიკაცია და სერვერული პროგრესი ჯერ აუცილებელია საბოლოო სერტიფიცირებისთვის.</p><button className="btn btn-outline" onClick={()=>{setResult(null);setAnswers({});window.scrollTo({top:0,behavior:'smooth'})}}>თავიდან ჩაბარება</button></div>:<button className="btn btn-primary" disabled={count!==questions.length||busy} onClick={submit}>{busy?'მოწმდება…':`შეამოწმე პასუხები (${count}/${questions.length})`}</button>}
  {error&&<p role="alert" className="check-explanation incorrect">{error}</p>}
 </div>
}
