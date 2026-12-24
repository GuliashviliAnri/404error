'use client';
import {useEffect,useState} from 'react';
type Mode='light'|'dark'|'system';
function resolve(mode:Mode){return mode==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):mode;}
export default function ThemeToggle(){
 const [mode,setMode]=useState<Mode>('system');
 useEffect(()=>{const stored=localStorage.getItem('404-theme') as Mode|null; if(stored && ['light','dark','system'].includes(stored))setMode(stored);},[]);
 useEffect(()=>{const media=window.matchMedia('(prefers-color-scheme: dark)');const update=()=>document.documentElement.dataset.theme=resolve(mode);update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[mode]);
 return <select aria-label="გარეგნობის არჩევა" className="theme-select" value={mode} onChange={e=>{const m=e.target.value as Mode;localStorage.setItem('404-theme',m);setMode(m)}}><option value="light">☀ Light</option><option value="dark">☾ Dark</option><option value="system">◐ System</option></select>
}
