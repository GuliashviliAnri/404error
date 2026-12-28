import {createServerClient} from '@supabase/ssr'
import {NextRequest,NextResponse} from 'next/server'

export async function GET(request:NextRequest){
  const code=request.nextUrl.searchParams.get('code')
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL
  const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  const failed=()=>NextResponse.redirect(new URL('/login?auth_error=1',request.url))
  if(!code||!url||!key)return failed()
  const response=NextResponse.redirect(new URL('/dashboard',request.url))
  const supabase=createServerClient(url,key,{cookies:{
    getAll:()=>request.cookies.getAll(),
    setAll:cookies=>{for(const {name,value,options} of cookies)response.cookies.set(name,value,options)}
  }})
  try{const {error}=await supabase.auth.exchangeCodeForSession(code);return error?failed():response}
  catch{return failed()}
}
