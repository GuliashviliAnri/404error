'use client';
import {useState, type ReactNode} from 'react';

type OS = 'windows'|'macos';
type Editor = 'vscode'|'pycharm';
const SourceLink=({href,children}:{href:string;children:ReactNode})=><a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;

export default function PythonSetupGuide(){
 const [os,setOs]=useState<OS>('windows');
 const [editor,setEditor]=useState<Editor>('vscode');
 const versionCmd=os==='windows'?'python --version':'python3 --version';
 const runCmd=os==='windows'?'python hello.py':'python3 hello.py';
 return <div className="python-install-guide" id="python-setup">
  <h3>ნაბიჯ-ნაბიჯ დაყენება</h3>
  <p>აირჩიე შენი კომპიუტერი და სასურველი გარემო. ნაბიჯები მხოლოდ შენს არჩევანზე შეიცვლება.</p>
  <div className="install-choice" role="group" aria-label="ოპერაციული სისტემა">
   <button type="button" aria-pressed={os==='windows'} className={os==='windows'?'chosen':''} onClick={()=>setOs('windows')}>Windows</button>
   <button type="button" aria-pressed={os==='macos'} className={os==='macos'?'chosen':''} onClick={()=>setOs('macos')}>macOS</button>
  </div>
  <ol className="install-steps">
   <li><b>დააყენე Python 3.</b> გახსენი <SourceLink href="https://www.python.org/downloads/">Python-ის ოფიციალური ჩამოტვირთვის გვერდი</SourceLink>, აირჩიე {os==='windows'?'Windows-ის შესაბამისი ინსტალერი/Install Manager':'macOS-ის შესაბამისი ინსტალერი'}, და მიჰყევი მის ნაბიჯებს. {os==='windows'?'ინსტალაციის შემდეგ გახსენი ახალი PowerShell ფანჯარა.':'ინსტალაციის შემდეგ გახსენი ახალი Terminal ფანჯარა.'}</li>
   <li><b>შეამოწმე ინსტალაცია.</b> {os==='windows'?'PowerShell-ში':'Terminal-ში'} გაუშვი:<pre className="setup-command"><code>{versionCmd}</code></pre>{os==='windows'&&<span>თუ ბრძანება ვერ მოიძებნა, სცადე <code>py --version</code>. თუ ესეც არ მუშაობს, გადაამოწმე ინსტალაცია და Python-ის ბრძანებების კონფიგურაცია.</span>}</li>
  </ol>
  <h4>რომელი რედაქტორი რისთვისაა კარგი?</h4>
  <p><b>PyCharm</b> სპეციალურად Python-ისთვის შექმნილი IDE-ა. კარგია Python-ის საფუძვლებისთვის, კოდის გაშვებისთვის, შეცდომების ძებნისთვის და მოგვიანებით Django-სთვისაც. Django-ს ზოგი დამატებითი შესაძლებლობა შეიძლება ფასიან Pro რეჟიმს საჭიროებდეს.</p>
  <p><b>Visual Studio Code (VS Code)</b> მრავალენოვანი კოდის რედაქტორია. განსაკუთრებით მოსახერხებელია HTML, CSS, JavaScript, TypeScript, React და Next.js პროექტებისთვის, თუმცა Python-საც კარგად ემსახურება <b>Python (Microsoft)</b> გაფართოებით. VS Code არ არის იგივე, რაც სრული Visual Studio.</p>
  <p><b>რომელი აირჩიო?</b> მხოლოდ Python-ზე თუ აკეთებ აქცენტს, შეგიძლია PyCharm-ით დაიწყო. თუ Frontend-სა და Backend-ს ერთად აპირებ, VS Code პრაქტიკული უნივერსალური არჩევანია. ორივე სწორია Python-ის შესასწავლად — ერთდროულად ორივეს დაყენება არ გჭირდება.</p>
  <h4>აირჩიე რედაქტორი — ერთიც საკმარისია</h4>
  <div className="install-choice" role="group" aria-label="კოდის რედაქტორი">
   <button type="button" className={editor==='vscode'?'chosen':''} aria-pressed={editor==='vscode'} onClick={()=>setEditor('vscode')}>Visual Studio Code</button>
   <button type="button" className={editor==='pycharm'?'chosen':''} aria-pressed={editor==='pycharm'} onClick={()=>setEditor('pycharm')}>PyCharm</button>
  </div>
  {editor==='vscode'?<ol className="install-steps" start={3}>
   <li>ჩამოტვირთე და დააყენე <SourceLink href="https://code.visualstudio.com/download">Visual Studio Code</SourceLink>. ეს არის VS Code და არა სრული Visual Studio.</li>
   <li>VS Code-ში გახსენი <b>Extensions</b>, მოძებნე <b>Python (Microsoft)</b> და დააყენე. გახსენი Command Palette, აირჩიე <b>Python: Select Interpreter</b> და მონიშნე დაყენებული Python 3. <SourceLink href="https://code.visualstudio.com/docs/python/python-tutorial">ოფიციალური ინსტრუქცია</SourceLink>.</li>
   <li>გახსენი საქაღალდე, შექმენი <code>hello.py</code>, ჩაწერე ქვემოთ მოცემული კოდი და გამოიყენე <b>Run Python File</b>. შედეგად უნდა გამოჩნდეს <code>გამარჯობა!</code>.</li>
  </ol>:<ol className="install-steps" start={3}>
   <li>ჩამოტვირთე და დააყენე <SourceLink href="https://www.jetbrains.com/pycharm/download/">PyCharm</SourceLink> {os==='macos'?'macOS-ისთვის':'Windows-ისთვის'}. Python-ის საბაზისო ფუნქციები უფასოა. <SourceLink href="https://www.jetbrains.com/help/pycharm/installation-guide.html">ოფიციალური დაყენება</SourceLink>.</li>
   <li>გახსენი PyCharm, შექმენი <b>New Project</b> და გადაამოწმე, რომ პროექტს არჩეული აქვს მოქმედი <b>Python Interpreter</b>. თუ ვერ ხედავს Python-ს, მიუთითე დაყენებული ინტერპრეტატორი. <SourceLink href="https://www.jetbrains.com/help/pycharm/quick-start-guide.html">ოფიციალური გზამკვლევი</SourceLink>.</li>
   <li>პროექტში შექმენი <code>hello.py</code>, ჩაწერე ქვემოთ მოცემული კოდი და გაუშვი ფაილი <b>Run</b> მოქმედებით.</li>
  </ol>}
  <div className="code-block"><div className="code-bar">hello.py <span>Python</span></div><pre>{'print("გამარჯობა!")'}</pre></div>
  <p>თუ გირჩევნია ბრძანებით გაუშვა, ჯერ {os==='windows'?'PowerShell-ში':'Terminal-ში'} გახსენი ფაილის საქაღალდე, შემდეგ აკრიფე:</p>
  <pre className="setup-command"><code>{runCmd}</code></pre>
  <p className="setup-note">თუ <code>File not found</code> მიიღო, სავარაუდოდ სხვა საქაღალდეში ხარ. თუ Python ვერ მოიძებნა, გადაამოწმე ინსტალაცია ან არჩეული ინტერპრეტატორი. სწავლის გაგრძელებამდე დარწმუნდი, რომ <code>გამარჯობა!</code> ნამდვილად დაიბეჭდა.</p>
 </div>;
}
