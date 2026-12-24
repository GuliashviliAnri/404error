"""Run from project root after generating fixtures with scripts/extract_lessons.cjs."""
import json, subprocess, sys, pathlib
root=pathlib.Path(__file__).resolve().parents[1]
fixtures=root/'scripts'/'lesson-fixtures.json'
if not fixtures.exists():
 print('Missing fixtures: run node scripts/extract_lessons.cjs');sys.exit(2)
lessons=json.loads(fixtures.read_text())
count=0;failed=[]
for lesson in lessons:
 for section in lesson['sections']:
  if not section.get('code'):continue
  count+=1
  try:
   proc=subprocess.run([sys.executable,'-c',section['code']],text=True,capture_output=True,timeout=10)
   if proc.returncode or proc.stdout.strip()!=(section.get('output') or '').strip():failed.append((lesson['slug'],section['heading'],proc.stderr,proc.stdout))
  except Exception as e:failed.append((lesson['slug'],section['heading'],str(e)))
 for q in lesson['questions']:
  if not 0<=q['answer']<len(q['options']):failed.append((lesson['slug'],'invalid answer index',q['q']))
print(f'{len(lessons)} lessons, {count} Python examples, {len(failed)} failures')
for item in failed:print(item)
sys.exit(1 if failed else 0)
