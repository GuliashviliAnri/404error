'use client';
import { useState } from 'react';
import type { CurriculumChapter } from '@/lib/backend-courses';
import { PythonCode } from '@/components/python-code-editor';

type Chapter = CurriculumChapter;
export default function PythonChapterReview({ chapter, courseLabel="Python" }: { chapter: Chapter;courseLabel?:string }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [solutions, setSolutions] = useState<Record<string, boolean>>({});
  const questions = chapter.questions;
  const correct = questions.filter(q => answers[q.id] === q.answer).length;
  const percent = Math.round((correct / questions.length) * 100);
  return <div className="checkpoint">
    <div className="checkpoint-header"><div><span className="kicker">{courseLabel} · {chapter.title}</span>
      <h1>გაიმეორე მოდულის მასალა · {chapter.lessons.length} გაკვეთილი</h1>
      <p>თეორია და კოდის ანალიზი ერთ შემაჯამებელში. პრაქტიკული ამოცანები შეასრულე PyCharm-ში ან VS Code-ში. მინიმალური თვითშემოწმების მიზანია 80%.</p>
    </div><div className="checkpoint-score"><strong>{submitted ? `${percent}%` : `${Object.keys(answers).length}/${questions.length}`}</strong><span>{submitted ? 'შედეგი' : 'პასუხი'}</span></div></div>
    <div className="checkpoint-questions">{questions.map((q, i) => <section className="check-question" key={q.id}>
      <div className="check-qtop"><span>{String(i+1).padStart(2, '0')} / {questions.length}</span><span className="question-chip">{q.section}</span></div>
      <h3>{q.q}</h3>{q.code && <PythonCode code={q.code} label={q.language}/>}
      <div className="check-answers">{q.options.map((option, n) => <label className={'check-option ' + (answers[q.id] === n ? 'is-selected' : '')} key={n}>
        <input type="radio" name={q.id} checked={answers[q.id] === n} disabled={submitted} onChange={() => setAnswers(prev => ({...prev, [q.id]: n}))}/><span>{option}</span>
      </label>)}</div>
      {submitted && <p className={'check-explanation ' + (answers[q.id] === q.answer ? 'correct' : 'incorrect')}>{answers[q.id] === q.answer ? '✓ სწორია. ' : `სწორი პასუხი: ${q.options[q.answer]}. `}{q.why}</p>}
    </section>)}</div>
    <section className="practice-box">
      <h2>პრაქტიკული გამეორება</h2>
      <p>ორი დამოუკიდებელი სავარჯიშო ამ თავიდან. შეასრულე შესაბამის სასწავლო გარემოში და ჯერ თვითონ შეადარე მოსალოდნელ Output-ს.</p>
      {[chapter.lessons[0], chapter.lessons[chapter.lessons.length - 1]].filter((lesson, index, list) => list.findIndex(l => l.slug === lesson.slug) === index).map(lesson => <div key={lesson.slug} className="panel article-section">
        <h3>{lesson.practice.title}</h3>
        <p>{lesson.practice.prompt}</p>
        <div className="output-card"><b>მოსალოდნელი Output</b><pre>{lesson.practice.expectedOutput ?? 'იხელმძღვანელე დავალების პირობებით.'}</pre></div>
        <button type="button" className="btn btn-outline btn-small" aria-expanded={!!solutions[lesson.slug]}
          onClick={() => setSolutions(old => ({...old,[lesson.slug]:!old[lesson.slug]}))}>
          {solutions[lesson.slug] ? 'დამალე ამოხსნა' : 'აჩვენე მარტივი ამოხსნა'}
        </button>
        {solutions[lesson.slug] && <PythonCode code={lesson.practice.solution} label={lesson.language}/>}
      </div>)}
      <p className="muted">ეს პრაქტიკა თვითშეფასებადია: საიტი ამ ეტაპზე შენს კომპიუტერში შესრულებულ კოდს ავტომატურად ვერ ამოწმებს.</p>
    </section>
    {!submitted ? <button className="btn btn-primary" disabled={Object.keys(answers).length !== questions.length} onClick={() => setSubmitted(true)}>შეამოწმე თავი ({Object.keys(answers).length}/{questions.length})</button> :
      <div className="check-outcome" role="status"><h3>{percent >= 80 ? 'თავის თვითშემოწმება წარმატებით გაიარე' : 'გაიმეორე თემები და სცადე თავიდან'}</h3>
        <p>{correct}/{questions.length} სწორია · {percent}%. ეს შედეგი ცოდნის თვითშემოწმებაა და არა სერვერზე დადასტურებული გამოცდა.</p>
        <button className="btn btn-outline" onClick={() => { setAnswers({}); setSubmitted(false); }}>თავიდან ცდა</button>
      </div>}
  </div>;
}
