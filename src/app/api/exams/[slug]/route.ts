import {NextRequest,NextResponse} from 'next/server';
import {getExamQuestions,scoreExam} from '@/lib/exam';
export async function POST(request:NextRequest,{params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const examQuestions=getExamQuestions(slug);
  if(!examQuestions.length)return NextResponse.json({error:"გამოცდა ვერ მოიძებნა."},{status:404});
  let body:unknown;
  try{body=await request.json();}catch{return NextResponse.json({error:'არასწორი მოთხოვნა.'},{status:400});}
  if(!body||typeof body!=='object'||!('answers' in body))return NextResponse.json({error:'პასუხები არ არის მოცემული.'},{status:400});
  const answers=(body as {answers:unknown}).answers;
  if(!answers||typeof answers!=='object'||Array.isArray(answers))return NextResponse.json({error:'პასუხების არასწორი ფორმატი.'},{status:400});
  const selected=answers as Record<string,unknown>;
  if(Object.keys(selected).length!==examQuestions.length||examQuestions.some(q=>typeof selected[q.id]!=='number'||!Number.isInteger(selected[q.id] as number)||(selected[q.id] as number)<0||(selected[q.id] as number)>=q.options.length))return NextResponse.json({error:'უპასუხე ყველა შეკითხვას.'},{status:400});
  // This evaluates the theory portion; a real certification also needs a trusted isolated code grader, identity and persisted attempts.
  return NextResponse.json(scoreExam(selected as Record<string,number>,slug),{headers:{'Cache-Control':'no-store'}});
}
