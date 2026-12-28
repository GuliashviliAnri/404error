'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBrowserSupabase } from '@/lib/supabase';
import { pythonLessons } from '@/lib/python-lessons';

// These are self-reported studies from prior practice, not verified exam results.
const priorSlugs = [
 'introduction','data-and-arithmetic','conditions','loops','lists','strings',
 'input-and-conversion','functions','return-and-guards','dictionaries',
 'tuples-and-sets','references-and-copy','identity-and-equality',
 'boolean-and-truthiness','formatting','errors-and-debugging',
 'algorithms-counting','scope-and-defaults'
];
export default function PythonPriorProgress() {
  const [userId, setUserId] = useState<string | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>(priorSlugs);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    const sb=getBrowserSupabase(); if (!sb) return;
    let mounted=true;
    void sb.auth.getUser().then(async ({data:{user}})=>{
      if(!mounted || !user) return;
      setUserId(user.id);
      const {data,error}=await sb.from('lesson_progress').select('lesson_slug').eq('user_id',user.id);
      if(mounted && !error) setCompleted((data??[]).map(row=>row.lesson_slug));
    });
    return ()=>{mounted=false};
  },[]);
  async function importPrior() {
    const sb=getBrowserSupabase(); if(!sb||!userId||busy) return;
    setBusy(true);setMessage('');
    const rows=selected.filter(slug=>!completed.includes(slug)).map(lesson_slug=>({
      user_id:userId,lesson_slug,status:'completed',completed_at:new Date().toISOString()
    }));
    if(rows.length){
      const {error}=await sb.from('lesson_progress').upsert(rows,{onConflict:'user_id,lesson_slug'});
      if(error){setMessage('ვერ შეინახა: '+error.message);setBusy(false);return;}
    }
    setCompleted(old=>Array.from(new Set([...old,...selected])));
    setMessage('შერჩეული თემები შენს ანგარიშზე მონიშნულია როგორც ადრე ნასწავლი. გამოცდები ავტომატურად ჩაბარებულად არ ჩაითვლება.');
    setBusy(false);
  }
  return <section className="panel" style={{marginTop:20}}>
    <span className="kicker">ჩემი Python პროგრესი</span>
    <h2>{completed.filter(slug=>pythonLessons.some(l=>l.slug===slug)).length} / {pythonLessons.length} გაკვეთილი</h2>
    <p>ეს არის შენახული, მონიშნული გაკვეთილების რაოდენობა და არა გამოცდით დადასტურებული ქულა.</p>
    {!userId ? <p><Link href="/login" className="text-link">შედი ანგარიშში, რომ პროგრესი შენახული იყოს ↗</Link></p> : <>
      <h3>ჩვენთან ადრე ნასწავლი თემების მონიშვნა</h3>
      <p>ქვემოთ მონიშნულია წინა მეცადინეობების თემები. გადაამოწმე და მონიშვნა მოხსენი, რაც ჯერ არ გისწავლია. ეს იმოქმედებს მხოლოდ შენს ანგარიშზე.</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))',gap:8,margin:'16px 0'}}>
        {pythonLessons.filter(l=>priorSlugs.includes(l.slug)).map(l=><label key={l.slug} className="check-option" style={{display:'flex',alignItems:'center',gap:8}}>
          <input type="checkbox" checked={selected.includes(l.slug)} onChange={e=>setSelected(old=>e.target.checked?[...old,l.slug]:old.filter(x=>x!==l.slug))}/><span>{l.title}</span>
        </label>)}
      </div>
      <button className="btn btn-primary" disabled={busy||!selected.length} onClick={importPrior}>{busy?'ინახება...':'მონიშნული თემების შენახვა'}</button>
      {message&&<p role="status">{message}</p>}
    </>}
  </section>;
}
