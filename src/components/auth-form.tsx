'use client';
import {FormEvent,useEffect,useState} from 'react';
import Link from 'next/link';
import {getBrowserSupabase} from '@/lib/supabase';
import {authErrorMessage,duplicateEmailMessage,duplicateSignup} from '@/lib/auth-feedback';

function GitHubLogo(){return <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.26-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16a10.7 10.7 0 0 1 5.62 0c2.15-1.46 3.09-1.16 3.09-1.16.61 1.55.23 2.69.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.31-2.63 5.27-5.14 5.55.4.35.77 1.04.77 2.09v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg>}

export default function AuthForm({kind}:{kind:'login'|'register'}){
 const isRegister=kind==='register';
 const [name,setName]=useState(''), [email,setEmail]=useState(''), [password,setPassword]=useState('');
 const [loading,setLoading]=useState<'email'|'github'|null>(null);
 const [message,setMessage]=useState(''), [error,setError]=useState(false);
 useEffect(()=>{if(new URLSearchParams(window.location.search).has('auth_error')){setError(true);setMessage('ავტორიზაცია ვერ დასრულდა. სცადე ხელახლა იმავე ბრაუზერში ან გახსენი ახალი დადასტურების ბმული.');}},[]);
 function fail(message:string){setError(true);setMessage(message)}
 async function submit(e:FormEvent){
   e.preventDefault(); if(loading)return;
   const supabase=getBrowserSupabase();if(!supabase){fail('სერვისთან კავშირი ვერ დამყარდა. სცადე მოგვიანებით.');return;}
   setLoading('email');setMessage('');setError(false);
   try{
     const address=email.trim().toLowerCase();
     if(isRegister){
       const {data,error}=await supabase.auth.signUp({email:address,password,options:{data:{display_name:name.trim()},emailRedirectTo:window.location.origin+'/auth/callback'}});
       if(duplicateSignup(data.user,error)){fail(duplicateEmailMessage);return;}
       if(error)throw error;
       if(data.session){window.location.assign('/dashboard');return;}
       setMessage('შეამოწმე ელფოსტა და გახსენი დადასტურების ბმული იმავე ბრაუზერში. თუ უკვე გაქვს ანგარიში, გადადი შესვლის გვერდზე.');
     }else{
       const {error}=await supabase.auth.signInWithPassword({email:address,password});if(error)throw error;window.location.assign('/dashboard');
     }
   }catch(e){fail(authErrorMessage(e));}finally{setLoading(null);}
 }
 async function github(){
   if(loading)return; const supabase=getBrowserSupabase();if(!supabase){fail('სერვისთან კავშირი ვერ დამყარდა.');return;}
   setLoading('github');setMessage('');setError(false);
   try{
     const {data,error}=await supabase.auth.signInWithOAuth({provider:'github',options:{redirectTo:window.location.origin+'/auth/callback',skipBrowserRedirect:true}});
     if(error)throw error;if(data.url){window.location.assign(data.url);return;}fail('GitHub-ით შესვლა ვერ დაიწყო.');
   }catch(e){fail(authErrorMessage(e));}finally{setLoading(null)}
 }
 return <div className="auth-card"><div className="auth-top"><h1>{isRegister?'შექმენი ანგარიში':'კეთილი იყოს შენი დაბრუნება'}</h1><p>{isRegister?'დაიწყე სწავლა და შეინახე შენი პროგრესი.':'გააგრძელე სწავლა იქიდან, სადაც გაჩერდი.'}</p></div>
 <button type="button" className="btn btn-outline full github-auth" disabled={!!loading} onClick={github}><GitHubLogo/>{loading==='github'?'GitHub იხსნება…':'გაგრძელება GitHub-ით'}</button>
 <div className="auth-separator"><span>ან ელფოსტით</span></div>
 <form onSubmit={submit} className="auth-form">{isRegister&&<label>სახელი<input required minLength={2} maxLength={100} value={name} onChange={e=>setName(e.target.value)} placeholder="შენი სახელი" autoComplete="name"/></label>}
 <label>ელფოსტა<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email" autoCapitalize="none" spellCheck={false}/></label>
 <label>პაროლი<input required type="password" minLength={isRegister?6:undefined} value={password} onChange={e=>setPassword(e.target.value)} placeholder={isRegister?'მინიმუმ 6 სიმბოლო':'შენი პაროლი'} autoComplete={isRegister?'new-password':'current-password'}/></label>
 <button className="btn btn-primary full" disabled={!!loading}>{loading==='email'?'მუშავდება…':isRegister?'ანგარიშის შექმნა':'შესვლა'}</button></form>
 {message&&<p role={error?'alert':'status'} className={'notice auth-message'+(error?' auth-message-error':'')}>{message}</p>}
 <p className="auth-switch">{isRegister?'უკვე გაქვს ანგარიში?':'არ გაქვს ანგარიში?'} <Link href={isRegister?'/login':'/register'}>{isRegister?'შესვლა':'რეგისტრაცია'}</Link></p></div>
}
