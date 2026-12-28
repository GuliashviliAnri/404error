import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getPublicExamQuestions} from '@/lib/exam';
import {getCurriculum} from '@/lib/backend-courses';
import PythonFinalExam from '@/components/python-final-exam';
export default async function Exam({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const course=getCurriculum(slug);if(!course)notFound();
 return <main className="container page"><Link className="back" href={`/courses/${slug}`}>← {course.label}</Link><div className="page-title"><span className="kicker">{course.label}</span><h1>შემაჯამებელი გამოცდა</h1><p>კითხვები ეხება კურსის ყველა გამოქვეყნებულ გაკვეთილს. კოდის პრაქტიკული შეფასება ჯერ თითოეული გაკვეთილის ბოლოშია.</p></div><PythonFinalExam key={slug} questions={getPublicExamQuestions(slug)} courseSlug={slug} courseLabel={course.label}/></main>;
}
