import Link from 'next/link';
import {notFound} from 'next/navigation';
import {publicExamQuestions} from '@/lib/exam';
import PythonFinalExam from '@/components/python-final-exam';
export default async function Exam({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(slug!=='python-basics')notFound();
 return <main className="container page"><Link className="back" href="/courses/python-basics">← Python-ის კურსი</Link><div className="page-title"><span className="kicker">Python Fundamentals</span><h1>შემაჯამებელი გამოცდა</h1><p>კითხვები ეხება ყველა გამოქვეყნებულ Python გაკვეთილს. კოდის პრაქტიკული შეფასება ჯერ თითოეული გაკვეთილის ბოლოშია.</p></div><PythonFinalExam questions={publicExamQuestions}/></main>;
}
