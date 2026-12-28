'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBrowserSupabase } from '@/lib/supabase';
import { usePythonProgress, type CourseModule } from '@/components/python-progress';
import TechLogo from '@/components/tech-logo';
import UIIcon from '@/components/ui-icon';

type DashboardCourse = {slug:string;label:string;modules:CourseModule[]};
const shortLabels: Record<string,string> = {
  'python-basics':'Python',
  postgresql:'PostgreSQL',
  django:'Django & REST API',
  engineering:'Git & Engineering'
};

export default function ProgressPanel({courses}: {courses:DashboardCourse[]}) {
  const [name, setName] = useState('');
  const {completedSet,loading,error,userId,refresh} = usePythonProgress();
  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    let mounted = true;
    const displayName = (user: {user_metadata?:Record<string,unknown>;email?:string}|null) => {
      const candidate = user?.user_metadata?.display_name;
      return typeof candidate === 'string' && candidate.trim() ? candidate.trim() : user?.email?.split('@')[0] || '';
    };
    void supabase.auth.getUser().then(({data})=>{if(mounted)setName(displayName(data.user));}).catch(()=>{});
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,session) => {
      if(mounted) setName(displayName(session?.user ?? null));
    });
    return () => {mounted = false;subscription.unsubscribe();};
  }, []);
  const ready = !loading && !error && !!userId;
  const items = courses.map(course=>{
    const lessons = course.modules.flatMap(module=>module.lessons);
    const count = lessons.filter(lesson=>completedSet.has(lesson.slug)).length;
    const next = lessons.find(lesson=>!completedSet.has(lesson.slug));
    const percent = lessons.length ? Math.round(count / lessons.length * 100) : 0;
    return {...course, count, total:lessons.length, next, percent};
  });
  const completed = items.reduce((sum,course)=>sum+course.count,0);
  const total = items.reduce((sum,course)=>sum+course.total,0);

  return <>
    <div className="dashboard-heading">
      <div>
        <h1>ჩემი პანელი</h1>
        {name && userId && <p className="dashboard-greeting">გამარჯობა, {name}</p>}
      </div>
      {ready && <div className="dashboard-total">
        <span className="dashboard-total-icon"><UIIcon name="check" size={21}/></span>
        <span><strong>{completed}<span>/{total}</span></strong><small>გავლილი გაკვეთილი</small></span>
      </div>}
    </div>
    {!loading && error && <div className="dashboard-status" role="alert"><span>პროგრესი ვერ ჩაიტვირთა.</span><button className="btn btn-outline btn-small" onClick={()=>void refresh()}>ხელახლა ცდა</button></div>}
    {!loading && !error && !userId && <div className="dashboard-status"><span>შედი პროგრესის სანახავად.</span><Link className="btn btn-primary btn-small" href="/login">შესვლა <UIIcon name="arrow" size={16}/></Link></div>}
    <div className="dashboard-section-heading"><h2>ჩემი კურსები</h2><span>{items.length} კურსი</span></div>
    <div className="dashboard-course-grid" aria-busy={loading}>
      {items.map(course=>{
        const label=shortLabels[course.slug] ?? course.label;
        const complete=ready && course.total>0 && course.count===course.total;
        return <section className="dashboard-course" key={course.slug} aria-label={label}>
          <Link className="dashboard-course-link" href={`/courses/${course.slug}`} aria-label={label+' · კურსის ნახვა'}>
            <div className="dashboard-course-top">
              <TechLogo course={{slug:course.slug,title:label}} size={30}/>
              <div className="dashboard-course-title">
                <h3>{label}</h3>
                <p>{ready ? `${course.count}/${course.total} გაკვეთილი` : `${course.total} გაკვეთილი`}</p>
              </div>
              <div className="dashboard-course-percent">
                {loading ? <span className="dashboard-placeholder" aria-label="იტვირთება"/> : <strong>{ready ? course.percent+'%' : '—'}</strong>}
                {complete && <UIIcon name="check" size={17}/>}
              </div>
            </div>
            <div className="dashboard-course-track" {...(ready ? {role:'progressbar','aria-label':label+' · პროგრესი','aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':course.percent} : {'aria-hidden':true})}>
              <span style={{width:ready?course.percent+'%':'0%'}}/>
            </div>
          </Link>
          {ready && <div className="dashboard-course-bottom">
            <div className="dashboard-next">
              <small>{complete?'დასრულებულია':course.count?'შემდეგი გაკვეთილი':'დაიწყე სწავლა'}</small>
              <span title={course.next?.title}>{complete?'შემაჯამებელი':course.next?.title ?? label}</span>
            </div>
            <Link className="dashboard-resume" href={course.next ? `/learn/${course.next.slug}` : `/exam/${course.slug}`} aria-label={label+' · '+(complete?'შემაჯამებელი': 'სწავლის გაგრძელება')}>
              {complete?'ტესტი':course.count?'გაგრძელება':'დაწყება'} <UIIcon name="arrow" size={16}/>
            </Link>
          </div>}
        </section>;
      })}
    </div>
    {ready && <p className="dashboard-note">პროგრესი ითვლება გავლილად მონიშნული გაკვეთილებით.</p>}
  </>;
}
