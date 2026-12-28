import { notFound } from 'next/navigation';
import Link from 'next/link';
import { reviewFromParam } from '@/lib/backend-courses';
import PythonChapterReview from '@/components/python-chapter-review';
export default async function ChapterReview({params}:{params:Promise<{chapter:string}>}) {
  const {chapter:chapterParam}=await params;
  const result = reviewFromParam(chapterParam);
  if (!result) notFound();
  const {course,chapter}=result;
  return <main className="container page"><Link className="back" href={`/courses/${course.slug}`}>← {course.label} კურსი</Link>
    <PythonChapterReview key={chapterParam} chapter={chapter} courseLabel={course.label}/></main>;
}
