'use client';
import { useState } from 'react';
import type { PythonLesson } from '@/lib/python-lessons';
import { PythonCode } from '@/components/python-code-editor';

export default function LessonCheckpoint({ lesson, language="Python 3" }: { lesson: PythonLesson; language?:string }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [graded, setGraded] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const questions = lesson.questions;
  const answered = Object.keys(answers).length;
  const correct = questions.reduce((total, q, index) => total + (answers[index] === q.answer ? 1 : 0), 0);
  const percentage = Math.round((correct / questions.length) * 100);
  const expectedOutput = lesson.practice.expectedOutput;

  return (
    <div className="checkpoint" id="checkpoint">
      <div className="checkpoint-header">
        <div>
          <span className="kicker">გაკვეთილის გამეორება</span>
          <h2>შევამოწმოთ, რა გაიგე</h2>
          <p>უპასუხე კითხვებს და წაიკითხე ახსნა. შემდეგ პრაქტიკული დავალება შეასრულე მითითებულ გარემოში.</p>
        </div>
        <div className="checkpoint-score"><strong>{graded ? percentage + '%' : '—'}</strong><span>თვითშემოწმება · მიზანი 80%</span></div>
      </div>
      <div className="checkpoint-questions">
        {questions.map((q, index) => (
          <section className="check-question" key={index}>
            <div className="check-qtop"><span>{String(index + 1).padStart(2, '0')} / {questions.length}</span><span className="question-chip">{q.tag}</span></div>
            <h3>{q.q}</h3>
            {q.code && <PythonCode code={q.code} label={language}/>}
            <div className="check-answers">
              {q.options.map((option, n) => (
                <label key={n} className={'check-option ' + (answers[index] === n ? 'is-selected' : '')}>
                  <input type="radio" name={'checkpoint-' + lesson.slug + '-' + index}
                    disabled={graded} checked={answers[index] === n}
                    onChange={() => setAnswers(prev => ({ ...prev, [index]: n }))} />
                  <span className={q.code ? 'check-answer-mono' : undefined}>{option}</span>
                </label>
              ))}
            </div>
            {graded && <p className={'check-explanation ' + (answers[index] === q.answer ? 'correct' : 'incorrect')}>
              {answers[index] === q.answer ? '✓ სწორია. ' : '↳ განმარტება: '}{q.why}
            </p>}
          </section>
        ))}
      </div>
      {!graded ? (
        <button className="btn btn-primary" disabled={answered !== questions.length} onClick={() => setGraded(true)}>
          შეამოწმე პასუხები ({answered}/{questions.length}) →
        </button>
      ) : (
        <div className="check-outcome">
          <strong>{percentage >= 80 ? 'თვითშემოწმების ზღვარი გადალახე!' : 'გაიმეორე მასალა და სცადე თავიდან.'}</strong>
          <p>შედეგი: {correct}/{questions.length} ({percentage}%). ეს არ არის ოფიციალური გამოცდა და არ ხსნის შემდეგ გაკვეთილს.</p>
          <button className="btn btn-outline btn-small" onClick={() => { setAnswers({}); setGraded(false); }}>თავიდან ცდა ↺</button>
        </div>
      )}
      <section className="practice-box">
        <div className="practice-heading"><div><span className="kicker">პრაქტიკული დავალება · შენი კომპიუტერი</span><h3>{lesson.practice.title}</h3></div><span className="question-chip">{language}</span></div>
        <p>{lesson.practice.prompt}</p>
        <p className="practice-guidance">{language==="Python 3"?"კოდი დაწერე მითითებულ Python ფაილში PyCharm-ში ან VS Code-ში და გაუშვი ინსტრუქციით.":language==="SQL"?"მოთხოვნა შეასრულე სასწავლო PostgreSQL ბაზაში psql-ით ან pgAdmin-ით.":"ბრძანებები ან კონფიგურაცია შეასრულე სასწავლო პროექტში მითითებული ინსტრუქციით."} ქვემოთ მოცემულია მოსალოდნელი შედეგის ერთ-ერთი მაგალითი; შენი გადაწყვეტა შეიძლება განსხვავებული იყოს.</p>
        <div className="output-card">
          <b>მოსალოდნელი Output / შედეგი</b>
          <pre>{expectedOutput ?? 'გადაამოწმე დავალების აღწერაში მითითებული შედეგი.'}</pre>
        </div>
        <div className="practice-run-bar">
          <span>ჯერ დამოუკიდებლად ამოხსენი. შემდეგ სურვილისამებრ ნახე ერთ-ერთი სწორი გადაწყვეტა.</span>
          <button type="button" className="btn btn-outline" aria-expanded={showSolution} onClick={() => setShowSolution(v => !v)}>
            {showSolution ? 'დამალე ამოხსნა' : 'აჩვენე ამოხსნის მაგალითი'}
          </button>
        </div>
        {showSolution && (
          <div className="solution-panel">
            <b>ამოხსნის ერთ-ერთი შესაძლო ვერსია</b>
            <PythonCode code={lesson.practice.solution} label={language}/>
            <p>შეადარე ნაბიჯები და ლოგიკა საკუთარ კოდს. კოდის ტექსტური დამთხვევა აუცილებელი არ არის.</p>
          </div>
        )}
        <div className="practice-footer"><span>შესრულება და შედეგის შედარება ხდება შენს კომპიუტერში. საიტი ამ ეტაპზე დამოუკიდებელი პრაქტიკული კოდის ავტომატურ შეფასებას არ აკეთებს.</span></div>
      </section>
    </div>
  );
}
