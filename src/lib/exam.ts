import {getCurriculum} from './backend-courses';
export type PublicExamQuestion={id:string;section:string;tag:string;question:string;code?:string;options:string[];language?:string};
export function getExamQuestions(slug='python-basics'){
 const course=getCurriculum(slug);
 return course?.lessons.flatMap(lesson=>lesson.questions.slice(0,3).map((q,i)=>({
  id:`${lesson.slug}:${i}`,section:lesson.title,tag:q.tag,question:q.q,code:q.code??undefined,options:q.options,language:lesson.language,correct:q.answer,explanation:q.why
 })))??[];
}
export function getPublicExamQuestions(slug:string):PublicExamQuestion[]{
 return getExamQuestions(slug).map(({id,section,tag,question,code,options,language})=>({id,section,tag,question,code,options,language}));
}
export function scoreExam(answers:Record<string,number>,slug='python-basics'){
 const questions=getExamQuestions(slug);
 const details=questions.map(q=>({id:q.id,correct:answers[q.id]===q.correct,explanation:q.explanation,correctOption:q.options[q.correct]}));
 const correct=details.filter(d=>d.correct).length;
 return {correct,total:details.length,percentage:details.length?Math.round(100*correct/details.length):0,passed:details.length>0&&correct/details.length>=0.8,details};
}
