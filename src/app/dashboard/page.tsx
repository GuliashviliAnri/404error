import ProgressPanel from '@/components/progress-panel';
import {backendCurricula,curriculumModules} from '@/lib/backend-courses';
export default function Dashboard(){
 return <main className="container page dashboard-page"><ProgressPanel courses={backendCurricula.map(c=>({slug:c.slug,label:c.label,modules:curriculumModules(c)}))}/></main>;
}
