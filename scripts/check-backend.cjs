const fs=require('node:fs');
const assert=require('node:assert/strict');
const lessons=JSON.parse(fs.readFileSync('scripts/lesson-fixtures.json','utf8'));
const slugs=new Set(lessons.map(l=>l.slug));
let total=0,questions=0,modules=0;
for(const [course,count] of [['postgresql',12],['django',15],['engineering',8]]){
 const items=JSON.parse(fs.readFileSync('src/lib/backend/'+course+'.json','utf8'));
 assert.equal(items.length,count);
 const groups=new Set();
 for(const l of items){
  assert(!slugs.has(l.slug),l.slug);slugs.add(l.slug);groups.add(l.module);
  assert(l.title&&l.sections.every(s=>s.heading&&s.paragraphs.length&&s.paragraphs.every(Boolean)));
  assert(l.sections.some(s=>s.code&&s.output));
  assert(l.terms.length>=3&&l.questions.length>=3&&l.practice.solution&&l.practice.expectedOutput);
  for(const q of l.questions){
   assert(q.q&&q.why&&q.options.length===3&&new Set(q.options).size===3&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);
   questions++;
  }
  total++;
 }
 modules+=groups.size;
}
console.log(`${total} new lessons, ${modules} modules, ${questions} questions; integrity OK`);
