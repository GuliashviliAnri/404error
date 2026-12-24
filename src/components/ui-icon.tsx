import type {SVGProps,ReactNode} from 'react';
type IconName='backend'|'frontend'|'fullstack'|'progress'|'practice'|'check'|'roadmap'|'trophy'|'chevron'|'arrow'|'book'|'terminal'|'lock';
export default function UIIcon({name,size=24,className,...props}:SVGProps<SVGSVGElement>&{name:IconName;size?:number}){
 const common={fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round' as const,strokeLinejoin:'round' as const};
 const drawing:Record<IconName,ReactNode>={
 backend:<><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h7M11 17.5h7"/></>,
 frontend:<><rect x="2.5" y="4" width="19" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></>,
 fullstack:<><path d="m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5"/></>,
 progress:<><path d="M4 20V13M10 20V9M16 20V4M22 20V11"/></>,
 practice:<><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/></>,
 check:<><rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/></>,
 roadmap:<><circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="13" cy="13" r="2"/><path d="m7 17 4.4-2.8M14.5 11.4 17.5 7.5"/></>,
 trophy:<><path d="M8 4h8v8a4 4 0 0 1-8 0V4ZM8 6H4v3a4 4 0 0 0 4 4M16 6h4v3a4 4 0 0 1-4 4M12 16v4M8 21h8"/></>,
 chevron:<path d="m6 9 6 6 6-6"/>,arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,
 book:<><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v14"/></>,
 terminal:<><rect x="2" y="3" width="20" height="18" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/></>,
 lock:<><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>
 };
 return <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" {...common} {...props}>{drawing[name]}</svg>
}
