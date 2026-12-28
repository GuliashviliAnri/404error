'use client';

import { useEffect, useState } from 'react';
import { getBrowserSupabase } from '@/lib/supabase';
import { PythonDashboardProgress, type CourseModule } from '@/components/python-progress';

export default function ProgressPanel({courses}: {courses:{slug:string;label:string;modules:CourseModule[]}[]}) {
  const [name, setName] = useState('სტუდენტო');
  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    let mounted = true;
    async function loadName() {
      const { data: { user } } = await supabase!.auth.getUser();
      if (mounted) setName(user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'სტუდენტო');
    }
    void loadName();
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,session) => {
      if(mounted) setName(session?.user?.user_metadata?.display_name || session?.user?.email?.split('@')[0] || 'სტუდენტო');
    });
    return () => {mounted = false;subscription.unsubscribe();};
  }, []);

  return <>
    <div className="dashboard-welcome"><span className="kicker">ჩემი პანელი</span><h1>გამარჯობა, {name} 👋</h1><p>შენი Backend კურსები, შენახული პროგრესი და სწავლის გაგრძელების ადგილი.</p></div>
    <div className="backend-dashboard-grid">{courses.map(course=><PythonDashboardProgress key={course.slug} courseSlug={course.slug} courseLabel={course.label} modules={course.modules}/>)}</div>
  </>;
}
