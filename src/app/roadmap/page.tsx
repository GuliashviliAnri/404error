'use client';
import {useState,Suspense} from 'react';
import {useSearchParams} from 'next/navigation';
import Link from 'next/link';
import {tracks,courses,type Track} from '@/lib/content';
import TechLogo from '@/components/tech-logo';
import UIIcon from '@/components/ui-icon';

const frontend=['web-basics','javascript','react','nextjs'];
const backend=['python-basics','postgresql','django'];
const getCourse=(slug:string)=>courses.find(c=>c.slug===slug)!;

function Branch({title,subtitle,steps,active,setActive,kind}:{title:string;subtitle:string;steps:string[];active:string|null;setActive:(s:string|null)=>void;kind:string}){
 return <section className={'tree-branch branch-'+kind} aria-label={title}>
  <div className="branch-heading"><span className="branch-heading-icon"><UIIcon name={kind==='frontend'?'frontend':kind==='backend'?'backend':'fullstack'} size={22}/></span><div><strong>{title}</strong><small>{subtitle}</small></div></div>
  <div className="branch-nodes">{steps.map((slug,i)=>{const c=getCourse(slug);const expanded=active===slug;return <div className={'tree-stage '+(expanded?'is-open':'')} key={slug}>
    <div className="tree-stage-connector" aria-hidden="true"><span>{i+1}</span></div>
    <div className="tree-stage-content"><button type="button" className="tree-stage-button" aria-expanded={expanded} onClick={()=>setActive(expanded?null:slug)}><TechLogo course={c} size={30}/><span className="tree-stage-copy"><strong>{c.title}</strong><small>{c.subtitle}</small></span><span className="tree-stage-chevron"><UIIcon name="chevron" size={18}/></span></button>
    <div className="tree-stage-expand"><div className="tree-stage-expand-inner"><p>{c.lessons} გამოქვეყნებული გაკვეთილი · თეორია · პრაქტიკული სავარჯიშოები. მასალები ეტაპობრივად გამოქვეყნდება შემოწმების შემდეგ.</p><Link href={`/courses/${slug}`} className="tree-stage-link">კურსის ნახვა <span aria-hidden="true">↗</span></Link></div></div></div>
  </div>})}</div>
 </section>
}

function RoadmapInner(){
 const params=useSearchParams();const fromQuery=params.get('track');
 const [track,setTrack]=useState<Track>(fromQuery==='frontend'||fromQuery==='backend'?fromQuery:'fullstack');
 const [active,setActive]=useState<string|null>(null);
 return <main className="container page roadmap-tree-page">
  <div className="roadmap-intro"><div><span className="kicker">404ERROR LEARNING PATH</span><h1>შენი გზა დეველოპერობამდე<span className="accent">.</span></h1><p>ყველა ნაბიჯს თავისი ადგილი აქვს. აირჩიე მიმართულება და ნახე, როგორ უკავშირდება თითოეული ტექნოლოგია შემდეგს.</p></div><div className="roadmap-hero-widget"><span className="roadmap-hero-icon"><UIIcon name="roadmap" size={34}/></span><b>სასწავლო რუკა</b><small>ნაბიჯ-ნაბიჯ, საფუძვლიდან</small></div></div>
  <div className="path-switch" role="tablist" aria-label="მიმართულების არჩევა">{(Object.keys(tracks) as Track[]).map(id=><button role="tab" aria-selected={track===id} key={id} className={track===id?'selected':''} onClick={()=>{setTrack(id);setActive(null)}}><span><UIIcon name={id==='frontend'?'frontend':id==='backend'?'backend':'fullstack'} size={19}/></span>{tracks[id].label}</button>)}</div>
  <div className="learning-tree" key={track}>
   <div className="tree-root"><span className="tree-root-symbol"><UIIcon name="roadmap" size={22}/></span><div><strong>{tracks[track].label} Roadmap</strong><small>{tracks[track].description}</small></div><span className="tree-root-chip">{tracks[track].steps.length} ეტაპი</span></div>
   <div className={'tree-lanes '+(track==='fullstack'?'tree-lanes-double':'tree-lanes-single')}>
    {track==='fullstack'?<><Branch title="Frontend" subtitle="რას ხედავს მომხმარებელი" steps={frontend} active={active} setActive={setActive} kind="frontend"/><Branch title="Backend" subtitle="რა მუშაობს სერვერზე" steps={backend} active={active} setActive={setActive} kind="backend"/></>:<Branch title={tracks[track].label} subtitle={track==='frontend'?'ვებინტერფეისების შექმნა':'სერვერისა და API-ების შექმნა'} steps={tracks[track].steps.filter(s=>s!=='engineering')} active={active} setActive={setActive} kind={track}/>}
   </div>
   <div className="tree-merge" aria-hidden="true"><span/></div>
   <div className="tree-finish"><div className="tree-finish-icon"><UIIcon name="fullstack" size={24}/></div><div><span className="tree-finish-eyebrow">გაერთიანება და პრაქტიკა</span><strong>Git, Testing & რეალური პროექტი</strong><small>GitHub · ტესტირება · უსაფრთხოება · Deployment</small></div><Link href="/courses/engineering" className="btn btn-primary btn-small">კურსის ნახვა ↗</Link></div>
  </div>
  <div className="tree-footer-widgets"><div className="tree-info-widget"><span className="tree-widget-icon"><UIIcon name="roadmap" size={22}/></span><div><strong>შენი საკუთარი ტემპი</strong><p>შეგიძლია გაკვეთილებს დაუბრუნდე ნებისმიერ დროს. 80%-იანი გამოცდით განბლოკვა ჯერ დაგეგმილი ფუნქციაა და ამ ხედში რეალურ პროგრესად არ არის ნაჩვენები.</p></div></div><div className="tree-info-widget"><span className="tree-widget-icon"><UIIcon name="practice" size={22}/></span><div><strong>ისწავლე პრაქტიკით</strong><p>გაკვეთილი → ახსნა → კოდის ანალიზი → პრაქტიკა → შემოწმება. თითოეული მოდული წინარე ცოდნას ეყრდნობა.</p></div></div></div>
 </main>
}
export default function Roadmap(){return <Suspense fallback={<main className="container page">იტვირთება...</main>}><RoadmapInner/></Suspense>}
