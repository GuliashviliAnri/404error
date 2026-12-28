'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { getBrowserSupabase } from '@/lib/supabase';
import TechLogo from '@/components/tech-logo';
import UIIcon from '@/components/ui-icon';

export type CourseLesson = { slug: string; title: string };
export type CourseModule = { id: number; title: string; lessons: CourseLesson[] };

type ProgressState = {
  userId: string | null;
  completed: string[];
  loading: boolean;
  error: string;
};

const progressChanged = '404error:lesson-progress-changed';

export function usePythonProgress() {
  const [state, setState] = useState<ProgressState>({ userId: null, completed: [], loading: true, error: '' });

  const refresh = useCallback(async () => {
    const supabase = getBrowserSupabase();
    if (!supabase) {
      setState({userId: null, completed: [], loading: false, error: 'Supabase-ის პარამეტრები არ არის დაყენებული.'});
      return;
    }
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError && authError.name !== 'AuthSessionMissingError') {
      setState({userId: null, completed: [], loading: false, error: 'ანგარიშის შემოწმება ვერ შესრულდა. სცადე გვერდის განახლება.'});
      return;
    }
    if (!user) {
      setState({userId: null, completed: [], loading: false, error: ''});
      return;
    }
    const { data, error } = await supabase.from('lesson_progress')
      .select('lesson_slug')
      .eq('user_id', user.id)
      .eq('status', 'completed');
    if (error) {
      setState({userId: user.id, completed: [], loading: false, error: 'პროგრესის წაკითხვა ვერ მოხერხდა: ' + error.message});
      return;
    }
    setState({userId: user.id, completed: (data ?? []).map(row => row.lesson_slug), loading: false, error: ''});
  }, []);

  useEffect(() => {
    void refresh();
    const supabase = getBrowserSupabase();
    const subscription = supabase?.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'USER_UPDATED') {
        // Supabase recommends keeping async queries out of the auth callback itself.
        queueMicrotask(() => { void refresh(); });
      }
    }).data.subscription;
    const listener = () => { void refresh(); };
    window.addEventListener(progressChanged, listener);
    return () => {
      subscription?.unsubscribe();
      window.removeEventListener(progressChanged, listener);
    };
  }, [refresh]);

  const completeLesson = useCallback(async (slug: string): Promise<string | null> => {
    const supabase = getBrowserSupabase();
    if (!supabase) return 'Supabase არ არის მიერთებული.';
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return 'პროგრესის შესანახად ჯერ ანგარიშში შედი.';
    const { error } = await supabase.from('lesson_progress').upsert({
      user_id: user.id, lesson_slug: slug, status: 'completed', completed_at: new Date().toISOString(),
    }, { onConflict: 'user_id,lesson_slug' });
    if (error) return 'შენახვა ვერ შესრულდა: ' + error.message;
    window.dispatchEvent(new Event(progressChanged));
    return null;
  }, []);

  return { ...state, completedSet: useMemo(() => new Set(state.completed), [state.completed]), refresh, completeLesson };
}

function percentage(completed: number, total: number) {
  return total ? Math.round(100 * completed / total) : 0;
}

function ProgressBar({value, label}: {value: number; label: string}) {
  return <div className="python-progress-bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
    <span style={{width: `${value}%`}} />
  </div>;
}

export function PythonDashboardProgress({modules, courseSlug="python-basics", courseLabel="Python"}: {modules: CourseModule[];courseSlug?:string;courseLabel?:string}) {
  const {completedSet, loading, error, userId} = usePythonProgress();
  const lessons = modules.flatMap(module => module.lessons);
  const count = lessons.filter(lesson => completedSet.has(lesson.slug)).length;
  const pct = percentage(count, lessons.length);
  const next = lessons.find(lesson => !completedSet.has(lesson.slug));
  const nextModule = modules.find(module => module.lessons.some(lesson => lesson.slug === next?.slug));

  return <section className="panel python-dashboard-course" aria-label={courseLabel+" · საერთო პროგრესი"}>
    <div className="python-progress-heading">
      <TechLogo course={{slug:courseSlug,title:courseLabel}} size={42}/>
      <div className="python-progress-heading-copy">
        <span className="kicker">ჩემი კურსი</span>
        <h2>{courseSlug==="python-basics"?"Python Developer Path":courseLabel}</h2>
        <p>საფუძვლებიდან დამოუკიდებელ პროექტამდე</p>
      </div>
      <Link className="btn btn-outline btn-small" href={`/courses/${courseSlug}`}>ყველა მოდული ↗</Link>
    </div>
    {loading ? <p aria-live="polite">პროგრესი იტვირთება…</p> : error ? <p role="alert" className="notice">{error}</p> : !userId ? <p className="notice">შედი ანგარიშში, რომ შენს პროგრესს ხედავდე. <Link className="text-link" href="/login">შესვლა ↗</Link></p> : <>
      <div className="python-progress-summary">
        <strong>{pct}%</strong>
        <span>{count} / {lessons.length} გავლილად მონიშნული გაკვეთილი</span>
      </div>
      <ProgressBar value={pct} label={courseLabel+" · მთლიანი პროგრესი"}/>
      <div className="python-resume-row">
        <div>
          <span className="kicker">{next ? 'საიდან გავაგრძელო' : 'ყველა გაკვეთილი გავლილადაა მონიშნული'}</span>
          <h3>{next ? next.title : courseLabel+' · შემაჯამებელი'}</h3>
          <p>{nextModule ? `მოდული ${nextModule.id} · ${nextModule.title}` : 'გადახედე შენს კურსს და შემაჯამებელ გამოცდას.'}</p>
        </div>
        <Link className="btn btn-primary" href={next ? `/learn/${next.slug}` : `/exam/${courseSlug}`}>{next ? 'სწავლის გაგრძელება →' : 'შემაჯამებელი →'}</Link>
      </div>
    </>}
    <p className="python-progress-disclaimer">პროცენტი აჩვენებს ანგარიშზე გავლილად მონიშნულ გაკვეთილებს; გამოცდის ჩაბარების ქულა ცალკეა.</p>
  </section>;
}

export function PythonLessonSidebar({lessons, currentSlug, courseLabel="Python"}: {lessons: CourseLesson[]; currentSlug: string;courseLabel?:string}) {
  const {completedSet, userId, loading, error} = usePythonProgress();
  const sidebarRef = useRef<HTMLElement>(null);
  const currentRef = useRef<HTMLAnchorElement>(null);
  const ready = !!userId && !loading && !error;
  const count = ready ? lessons.filter(lesson => completedSet.has(lesson.slug)).length : 0;

  useEffect(() => {
    const sidebar = sidebarRef.current;
    const current = currentRef.current;
    if (!sidebar || !current || sidebar.scrollHeight <= sidebar.clientHeight) return;
    const top = current.getBoundingClientRect().top - sidebar.getBoundingClientRect().top + sidebar.scrollTop;
    sidebar.scrollTop = Math.max(0, top - sidebar.clientHeight / 2 + current.offsetHeight / 2);
  }, [currentSlug]);

  return <aside className="panel lesson-sidebar" ref={sidebarRef} aria-label={courseLabel+" · სწავლის გეგმა"}>
    <span className="kicker">{courseLabel} · სწავლის გეგმა</span>
    <h3>გაკვეთილები</h3>
    {ready && <div className="lesson-sidebar-progress"><span>{count}/{lessons.length} გავლილია</span><strong>{percentage(count, lessons.length)}%</strong><ProgressBar value={percentage(count, lessons.length)} label={courseLabel+" · პროგრესი"}/></div>}
    <nav aria-label={courseLabel+" · გაკვეთილები"}>
      {lessons.map((lesson, index) => {
        const active = lesson.slug === currentSlug;
        const done = ready && completedSet.has(lesson.slug);
        return <Link key={lesson.slug} ref={active ? currentRef : undefined} href={`/learn/${lesson.slug}`}
          className={`lesson-nav-link ${active ? 'sidebar-active' : 'sidebar-muted'}${done ? ' is-complete' : ''}`}
          aria-current={active ? 'page' : undefined}
          aria-label={`${index + 1}. ${lesson.title}${done ? ' — გავლილია' : ''}`}>
          <span className="lesson-nav-number">{String(index+1).padStart(2,'0')}</span>
          <span>{lesson.title}</span>
          <span className={`lesson-nav-status${done ? ' is-complete' : ''}`} aria-hidden="true">
            {done ? <UIIcon name="check" size={19}/> : active ? <span className="lesson-nav-current-dot"/> : <span className="lesson-nav-incomplete-dot"/>}
          </span>
        </Link>;
      })}
    </nav>
    <div className="notice">გაკვეთილები დალაგებულია წინაპირობების მიხედვით.</div>
  </aside>;
}

export function PythonModulesProgress({modules, courseSlug="python-basics", courseLabel="Python"}: {modules: CourseModule[];courseSlug?:string;courseLabel?:string}) {
  const {completedSet, loading, error, userId} = usePythonProgress();
  const lessons = modules.flatMap(module => module.lessons);
  const count = lessons.filter(lesson => completedSet.has(lesson.slug)).length;
  const pct = percentage(count, lessons.length);
  const next = lessons.find(lesson => !completedSet.has(lesson.slug));
  const currentModuleId = modules.find(module => module.lessons.some(lesson => lesson.slug === next?.slug))?.id;
  return <div className="python-modules-wrap">
    <div className="python-course-overview">
      <div className="python-progress-summary"><strong>{loading ? '…' : error || !userId ? '—' : `${pct}%`}</strong><span>{courseLabel} · მთლიანი კურსი · {error || !userId ? 'ანგარიშში შესვლის შემდეგ გამოჩნდება' : `${count}/${lessons.length} გაკვეთილი`}</span></div>
      <ProgressBar value={error || !userId ? 0 : pct} label={courseLabel+" · მთლიანი პროგრესი"}/>
      {error && <p role="alert" className="notice">{error}</p>}
      {!loading && !error && !userId && <p className="notice"><Link href="/login" className="text-link">ანგარიშში შესვლა ↗</Link> — პროგრესი შენახული იქნება Supabase-ში.</p>}
      {!loading && userId && !error && <Link className="btn btn-primary btn-small" href={next ? `/learn/${next.slug}` : `/exam/${courseSlug}`}>{next ? 'გავაგრძელოთ: '+next.title+' →' : 'შემაჯამებელი ტესტი →'}</Link>}
    </div>
    <div className="python-module-list">
      {modules.map(module => {
        const completed = module.lessons.filter(lesson => completedSet.has(lesson.slug)).length;
        const modulePct = percentage(completed, module.lessons.length);
        return <details className="python-module" key={module.id} open={module.id === currentModuleId}>
          <summary>
            <span className="python-module-number">{completed === module.lessons.length && !loading && userId && !error ? <UIIcon name="check" size={23}/> : String(module.id).padStart(2,'0')}</span>
            <span className="python-module-copy"><b>მოდული {module.id} · {module.title}</b><small>{completed}/{module.lessons.length} გაკვეთილი</small><ProgressBar value={modulePct} label={`მოდული ${module.id} პროგრესი`}/></span>
            <strong className="python-module-percent">{loading ? '…' : error || !userId ? '—' : `${modulePct}%`}</strong>
            <span className="python-module-chevron" aria-hidden="true"><UIIcon name="chevron" size={19}/></span>
          </summary>
          <div className="python-module-lessons">
            {module.lessons.map((lesson,index) => <Link href={`/learn/${lesson.slug}`} key={lesson.slug} className="python-module-lesson">
              <span className={`python-lesson-status ${completedSet.has(lesson.slug) ? 'is-complete' : ''}`}>{completedSet.has(lesson.slug) && !error && userId ? <UIIcon name="check" size={18}/> : `${index+1}`}</span>
              <span>{lesson.title}</span>
              {next?.slug === lesson.slug && userId && !error && <span className="python-current-tag">მიმდინარე</span>}
            </Link>)}
            <Link className="python-module-review" href={courseSlug==="python-basics"?`/review/${module.id}`:`/review/${courseSlug}-${module.id}`}>ამ მოდულის შემაჯამებელი →</Link>
          </div>
        </details>;
      })}
    </div>
    <p className="python-progress-disclaimer">მოდულების პროცენტები ითვლება Supabase-ში შენახული მონიშვნებით. 80%-იანი ოფიციალური გამოცდით განბლოკვა ცალკე ფუნქციაა და ამ გვერდით არ ირთვება.</p>
  </div>;
}

export function PythonLessonCompletion({slug}: {slug: string}) {
  const {completedSet, loading, userId, error, completeLesson} = usePythonProgress();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const done = completedSet.has(slug);
  async function save() {
    if (busy || done) return;
    setBusy(true);
    setMessage('');
    const result = await completeLesson(slug);
    setBusy(false);
    setMessage(result ?? 'გაკვეთილი შენახულია შენს პროგრესში ✓');
  }
  return <section className="panel python-lesson-completion">
    <div><span className="kicker">გაკვეთილის პროგრესი</span><h3>{done ? '✓ გავლილად არის მონიშნული' : 'დაასრულე გაკვეთილი'}</h3><p>როდესაც თეორიას, კითხვებსა და პრაქტიკას გაივლი, მონიშნე ეს გაკვეთილი. ეს თვითდადასტურებაა და არა გამოცდის ქულა.</p></div>
    {loading ? <span>იტვირთება…</span> : userId && !error ? <button type="button" className="btn btn-primary" disabled={busy || done} onClick={save}>{busy ? 'ინახება…' : done ? '✓ გავლილია' : '✓ გავიარე ეს გაკვეთილი'}</button> : <Link className="btn btn-outline" href="/login">შესვლა პროგრესის შესანახად ↗</Link>}
    {(error || message) && <p role={error?'alert':'status'}>{error || message}</p>}
  </section>;
}
