import {NextRequest} from 'next/server';
import {POST as grade} from '../[slug]/route';
export function POST(request:NextRequest){
 return grade(request,{params:Promise.resolve({slug:'python-basics'})});
}
