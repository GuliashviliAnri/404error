import {pythonLessons, type PythonLesson, type CheckQuestion} from './python-lessons';
import {pythonChapters} from './python-chapters';
import postgres from './backend/postgresql.json';
import django from './backend/django.json';
import engineering from './backend/engineering.json';

export type BackendCourseSlug = 'python-basics' | 'postgresql' | 'django' | 'engineering';
export type CurriculumLesson = PythonLesson & {language?:string; module?:number};
export type CurriculumChapter = {id:number;title:string;lessons:CurriculumLesson[];questions:(CheckQuestion & {id:string;section:string;language?:string})[]};
type Curriculum = {slug:BackendCourseSlug;label:string;lessons:CurriculumLesson[];chapters:CurriculumChapter[]};
function organize(slug:BackendCourseSlug,label:string,lessons:CurriculumLesson[],titles:string[]):Curriculum {
 return {slug,label,lessons,chapters:titles.map((title,i)=>{
  const group=lessons.filter(l=>l.module===i+1);
  return {id:i+1,title,lessons:group,questions:group.flatMap(l=>l.questions.slice(0,2).map((q,j)=>({...q,id:l.slug+':'+j,section:l.title,language:l.language})))};
 })};
}
const curriculum:Record<BackendCourseSlug,Curriculum>={
 'python-basics':{slug:'python-basics',label:'Python',lessons:pythonLessons,chapters:pythonChapters},
 postgresql:organize('postgresql','PostgreSQL',postgres,['SQL საფუძვლები და CRUD','ცხრილების კავშირები და ანალიტიკა','ტრანზაქციები, ოპტიმიზაცია და პროექტი']),
 django:organize('django','Django & REST API',django,['HTTP და Django საფუძვლები','ORM, PostgreSQL და Admin','ფორმები, REST API და ავტორიზაცია','ტესტირება, უსაფრთხოება და პროექტი']),
 engineering:organize('engineering','Git & Software Engineering',engineering,['Git და სამუშაო გარემო','CI, Docker და Deployment','Monitoring და გასაუბრება']),
};
export function getCurriculum(slug:string):Curriculum|undefined {
 return Object.prototype.hasOwnProperty.call(curriculum,slug)?curriculum[slug as BackendCourseSlug]:undefined;
}
export function findCurriculumLesson(slug:string){
 for(const course of Object.values(curriculum)){
  const lesson=course.lessons.find(l=>l.slug===slug);
  if(lesson)return {course,lesson};
 }
}
export function reviewHref(course:string,id:number){return course==='python-basics'?`/review/${id}`:`/review/${course}-${id}`;}
export function reviewFromParam(param:string){
 const match=param.match(/^(?:(postgresql|django|engineering)-)?(\d+)$/);
 if(!match)return;
 const course=getCurriculum(match[1]||'python-basics');
 const chapter=course?.chapters.find(c=>c.id===Number(match[2]));
 if(course&&chapter)return {course,chapter};
}
export function curriculumModules(course:Curriculum){
 return course.chapters.map(c=>({id:c.id,title:c.title,lessons:c.lessons.map(({slug,title})=>({slug,title}))}));
}
export const backendCurricula=Object.values(curriculum);
