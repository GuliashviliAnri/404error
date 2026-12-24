import type {Course} from '@/lib/content';
const iconNames:Record<string,string>={
 'python-basics':'python/python-original.svg',
 'web-basics':'html5/html5-original.svg',
 'javascript':'javascript/javascript-original.svg',
 'react':'react/react-original.svg',
 'nextjs':'nextjs/nextjs-original.svg',
 'postgresql':'postgresql/postgresql-original.svg',
 'django':'django/django-plain.svg',
 'engineering':'git/git-original.svg'
};
export default function TechLogo({course,size=30}:{course:Pick<Course,'slug'|'title'>;size?:number}){
 const path=iconNames[course.slug];
 return <span className={`tech-logo tech-logo--${course.slug}`} style={{width:size+18,height:size+18}}>
 {path?<img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/${path}`} alt={`${course.title} ლოგო`} width={size} height={size} loading="lazy"/>:<span aria-hidden="true">⌘</span>}
 </span>
}
