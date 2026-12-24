import {pythonLessons} from './python-lessons';

export type PublicExamQuestion={id:string;section:string;tag:string;question:string;code?:string;options:string[]};
// Fixed, reviewed sample of six questions per lesson. Explanations and answer keys never go to the client before grading.
export const examQuestions=pythonLessons.flatMap(lesson=>lesson.questions.slice(0,6).map((q,i)=>({
  id:`${lesson.slug}:${i}`,section:lesson.title,tag:q.tag,question:q.q,code:q.code,options:q.options,
  correct:q.answer,explanation:q.why
})));
export const publicExamQuestions:PublicExamQuestion[]=examQuestions.map(({id,section,tag,question,code,options})=>({id,section,tag,question,code,options}));
export function scoreExam(answers:Record<string,number>){
  const details=examQuestions.map(q=>({id:q.id,correct:answers[q.id]===q.correct,explanation:q.explanation,correctOption:q.options[q.correct]}));
  const correct=details.filter(d=>d.correct).length;
  return {correct,total:details.length,percentage:Math.round(100*correct/details.length),passed:correct/details.length>=0.8,details};
}
