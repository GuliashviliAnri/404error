'use client';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
export default function RouteProgress(){
 const pathname=usePathname();const [moving,setMoving]=useState(false);
 useEffect(()=>{setMoving(true);const id=window.setTimeout(()=>setMoving(false),430);return()=>window.clearTimeout(id)},[pathname]);
 return <div className={'route-progress '+(moving?'is-moving':'')} aria-hidden="true"/>;
}
