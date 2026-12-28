export type Track = 'fullstack' | 'frontend' | 'backend';
export type Course = { slug:string; title:string; subtitle:string; icon:string; color:string; lessons:number; group:string; };
export const courses:Course[] = [
 {slug:'python-basics',title:'Python Fundamentals',subtitle:'სინტაქსი, ტიპები, პირობითები, ციკლები, ფუნქციები',icon:'Py',color:'#3479a8',lessons:37,group:'Backend'},
 {slug:'web-basics',title:'HTML & CSS',subtitle:'სემანტიკური HTML, CSS, Responsive Design',icon:'</>',color:'#e9794f',lessons:0,group:'Frontend'},
 {slug:'javascript',title:'JavaScript',subtitle:'ენა, DOM, ასინქრონული კოდი და API',icon:'JS',color:'#b89b1d',lessons:0,group:'Frontend'},
 {slug:'react',title:'React',subtitle:'კომპონენტები, props, state და hooks',icon:'Re',color:'#16a6a7',lessons:0,group:'Frontend'},
 {slug:'nextjs',title:'Next.js',subtitle:'React-ზე დაფუძნებული ვებფრეიმვორკი',icon:'N',color:'#607176',lessons:0,group:'Frontend'},
 {slug:'postgresql',title:'PostgreSQL',subtitle:'SQL, ცხრილები, კავშირები, მოთხოვნები',icon:'DB',color:'#537b9f',lessons:12,group:'Backend'},
 {slug:'django',title:'Django & REST APIs',subtitle:'Python ვებფრეიმვორკი, ORM, API, ავტორიზაცია',icon:'Dj',color:'#32816f',lessons:15,group:'Backend'},
 {slug:'engineering',title:'Git & Software Engineering',subtitle:'GitHub, ტესტები, უსაფრთხოება, Deploy',icon:'Git',color:'#8d6754',lessons:8,group:'Core'}
];
export const tracks:Record<Track,{label:string;description:string;steps:string[]}> = {
 fullstack:{label:'Full-stack',description:'Frontend და Backend — ორივე მიმართულება ერთ სასწავლო გზაზე.',steps:['web-basics','javascript','react','nextjs','python-basics','postgresql','django','engineering']},
 frontend:{label:'Frontend',description:'მომხმარებლის ინტერფეისები, ბრაუზერი და React ეკოსისტემა.',steps:['web-basics','javascript','react','nextjs','engineering']},
 backend:{label:'Backend',description:'Python, მონაცემთა ბაზები და API-ების შექმნა.',steps:['python-basics','postgresql','django','engineering']}
};
