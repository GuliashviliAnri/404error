import { pythonLessons } from './python-lessons';

export const CHAPTER_SIZE = 5;
const moduleTitles = [
  'Python-ის საფუძვლები',
  'სტრიქონები და ფუნქციები',
  'კოლექციები და კოდის ქცევა',
  'ალგორითმები და სამუშაო გარემო',
  'OOP და ფაილებთან მუშაობა',
  'მოწინავე Python და ტესტირება',
  'Async, ბიბლიოთეკები და კოდის ხარისხი',
  'საბოლოო პროექტი და გასაუბრება',
];
export const pythonChapters = Array.from({ length: Math.ceil(pythonLessons.length / CHAPTER_SIZE) }, (_, index) => {
  const lessons = pythonLessons.slice(index * CHAPTER_SIZE, (index + 1) * CHAPTER_SIZE);
  return {
    id: index + 1,
    title: moduleTitles[index] ?? `Python · მოდული ${index + 1}`,
    lessons,
    questions: lessons.flatMap((lesson) => lesson.questions.slice(0, 2).map((question, position) => ({
      id: `${lesson.slug}:${position}`,
      section: lesson.title,
      ...question,
    }))),
  };
});
export function getPythonChapter(id: number) { return pythonChapters.find(chapter => chapter.id === id); }
