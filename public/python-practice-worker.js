/* Python runs in a browser Worker, never on the Next.js server.
   Pin the Pyodide version; isolate run state by restarting this worker when it hangs. */
const PYODIDE_URL = '/pyodide/pyodide.js';
const PYODIDE_INDEX = '/pyodide/';
let runtimePromise;
const grader = `
import ast, json

def grade_first_program(source, output):
    tree = ast.parse(source)
    statements = tree.body
    assignments = []
    prints = []
    for node in statements:
        if isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name):
            name = node.targets[0].id
            if name in ('name', 'age'):
                try:
                    val = ast.literal_eval(node.value)
                except (ValueError, TypeError, SyntaxError, MemoryError, RecursionError):
                    val = None
                assignments.append((node.lineno, name, val))
        if isinstance(node, ast.Expr) and isinstance(node.value, ast.Call):
            call = node.value
            if isinstance(call.func, ast.Name) and call.func.id == 'print' and len(call.args) == 1 and isinstance(call.args[0], ast.Name):
                prints.append((node.lineno, call.args[0].id))
    names = [(line, v) for line, n, v in assignments if n == 'name' and isinstance(v, str) and v.strip()]
    ages = [(line, v) for line, n, v in assignments if n == 'age' and isinstance(v, int) and not isinstance(v, bool)]
    if not names:
        return {'correct': False, 'reason': 'შექმენი name ცვლადი და მიანიჭე შენი სახელი ბრჭყალებში.'}
    if len(ages) < 2:
        return {'correct': False, 'reason': 'age-ს ჯერ მიანიჭე ასაკი, შემდეგ კი სხვა რიცხვი.'}
    if ages[-1][1] == ages[0][1]:
        return {'correct': False, 'reason': 'მეორე მინიჭებით age-ის მნიშვნელობა უნდა შეიცვალოს.'}
    expected_order = ['name','age','age']
    if [p[1] for p in prints] != expected_order:
        return {'correct': False, 'reason': 'გამოიტანე ზუსტად სამი მნიშვნელობა ამ რიგით: print(name), print(age), age-ის შეცვლის შემდეგ print(age).'}
    if not (names[0][0] < prints[0][0] and ages[0][0] < prints[1][0] < ages[-1][0] < prints[2][0]):
        return {'correct': False, 'reason': 'ჯერ შექმენი ცვლადები, შემდეგ დაბეჭდე მათი მნიშვნელობები, შეცვალე age და ხელახლა დაბეჭდე.'}
    expected = [names[-1][1], str(ages[0][1]), str(ages[-1][1])]
    actual = output.splitlines()
    if actual != expected:
        return {'correct': False, 'reason': 'კოდი გაეშვა, მაგრამ შედეგი ჯერ ვერ ემთხვევა დავალებას. შეამოწმე გამოტანის რიგი და მინიჭებები.'}
    return {'correct': True, 'reason': 'სწორია! ცვლადები შექმენი, დაბეჭდე და age-ის მნიშვნელობაც შეცვალე.'}

def grade_other(task, source, output):
    tree = ast.parse(source)
    nodes = list(ast.walk(tree))
    assigns = [n for n in nodes if isinstance(n, ast.Assign)]
    printed = [n for n in nodes if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == 'print']
    if task == 'data-and-arithmetic':
        names = {t.id for n in assigns for t in n.targets if isinstance(t, ast.Name)}
        multiplied = any(isinstance(n, ast.BinOp) and isinstance(n.op, ast.Mult) and isinstance(n.left, ast.Name) and isinstance(n.right, ast.Name) for n in nodes)
        ok = {'price','quantity','total'}.issubset(names) and multiplied and output.strip() == '36' and len(printed) == 1
        return {'correct':ok, 'reason':'სწორია — ჯამი ცვლადებითა და გამრავლებით გამოთვალე.' if ok else 'საჭიროა price = 12, quantity = 3, total = price * quantity და print(total). შეამოწმე, რომ შედეგი 36-ია.'}
    if task == 'conditions':
        has_if_else = any(isinstance(n, ast.If) and n.orelse and isinstance(n.test, ast.Compare) for n in nodes)
        age_assigned = any(isinstance(t, ast.Name) and t.id == 'age' and isinstance(n.value, ast.Constant) and n.value.value == 17 for n in assigns for t in n.targets)
        ok = has_if_else and age_assigned and output.strip() == 'არასრულწლოვანი' and len(printed) >= 2
        return {'correct':ok, 'reason':'სწორია — if/else ასაკის მიხედვით სწორად მუშაობს.' if ok else 'დააყენე age = 17, გამოიყენე if age >= 18: და else: შესაბამისი print()-ებით.'}
    if task == 'loops':
        has_for = any(isinstance(n, ast.For) and isinstance(n.iter, ast.Call) and isinstance(n.iter.func, ast.Name) and n.iter.func.id == 'range' for n in nodes)
        ok = has_for and output.splitlines() == ['1','2','3','4','5'] and len(printed) == 1
        return {'correct':ok, 'reason':'სწორია — for ციკლი ხუთ მნიშვნელობას ცალ-ცალკე ბეჭდავს.' if ok else 'გამოიყენე for და range(1, 6), შემდეგ შეწეული print(number). შედეგში უნდა იყოს 1–5 ცალკე ხაზებზე.'}
    return {'correct':False,'reason':'ამ სავარჯიშოს შემმოწმებელი ჯერ არ არის შექმნილი.'}

json.dumps(grade_first_program(student_source, student_output) if task_name == 'first-program' else grade_other(task_name, student_source, student_output), ensure_ascii=False)
`;
async function getRuntime() {
  if (!runtimePromise) runtimePromise=(async()=>{
    importScripts(PYODIDE_URL);
    return await self.loadPyodide({indexURL: PYODIDE_INDEX});
  })();
  return runtimePromise;
}
self.onmessage=async event=>{
  const {code,taskId}=event.data||{};
  if(typeof code !== 'string') return;
  const stdout=[],stderr=[];
  try {
    self.postMessage({type:'loading'});
    const py=await getRuntime();
    py.setStdout({batched: text=>stdout.push(text)});
    py.setStderr({batched: text=>stderr.push(text)});
    self.postMessage({type:'running'});
    // Do not evaluate arbitrary user input in JS or send it to the app server.
    await py.runPythonAsync(code);
    const output=stdout.join('\n');
    let graded={correct:false,reason:'ამ დავალების ავტომატური შეფასება ჯერ არ არის ხელმისაწვდომი.'};
    if(['first-program','data-and-arithmetic','conditions','loops'].includes(taskId)){
      py.globals.set('task_name',taskId);
      py.globals.set('student_source',code);
      py.globals.set('student_output',output);
      graded=JSON.parse(py.runPython(grader));
      py.globals.delete('task_name');
      py.globals.delete('student_source');
      py.globals.delete('student_output');
    }
    self.postMessage({type:'result',output,error:stderr.join('\n'),...graded});
  } catch(e) {
    const detail=String(e?.message||e);
    const loadingFailed = !runtimePromise || !self.loadPyodide || /failed to fetch|networkerror|importscripts|404|wasm|load pyodide/i.test(detail);
    self.postMessage({type:'result',output:stdout.join('\n'),error:detail,correct:false,reason:loadingFailed?'Python-ის გარემო ვერ ჩაიტვირთა. გადაამოწმე, შესრულებულია თუ არა npm run setup:python და იხსნება თუ არა /pyodide/pyodide.js.':'Python-მა კოდის შესრულებისას შეცდომა აღმოაჩინა. ნახე შეცდომის დეტალები ქვემოთ.'});
  }
};
