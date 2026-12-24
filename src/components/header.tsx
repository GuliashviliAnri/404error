'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import ThemeToggle from './theme-toggle';
import { getBrowserSupabase } from '@/lib/supabase';

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) { setChecking(false); return; }
    let active = true;
    supabase.auth.getUser().then(({ data, error }) => {
      if (active) { setUser(error ? null : data.user); setChecking(false); }
    }).catch(() => { if (active) setChecking(false); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) { setUser(session?.user ?? null); setChecking(false); }
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  async function signOut() {
    const supabase = getBrowserSupabase();
    if (!supabase || signingOut) return;
    setSigningOut(true);
    const { error } = await supabase.auth.signOut();
    setSigningOut(false);
    if (!error) { setUser(null); window.location.assign('/'); }
    else window.alert('გასვლა ვერ შესრულდა. სცადე თავიდან.');
  }

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link className="brand" href="/"><span className="brand-mark">&lt;/&gt;</span> 404<span className="brand-accent">error</span></Link>
        <nav className="top-nav" aria-label="მთავარი ნავიგაცია">
          <Link href="/">მთავარი</Link>
          <Link href="/courses">კურსები</Link>
          <Link href="/roadmap">Roadmap</Link>
          <Link href="/arena">Arena</Link>
          <Link href="/dashboard">ჩემი პანელი</Link>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          {checking ? (
            <span className="muted tiny" aria-live="polite">...</span>
          ) : user ? (
            <>
              <Link className="btn btn-ghost btn-small" href="/dashboard">ჩემი პანელი</Link>
              <button className="btn btn-primary btn-small" type="button" disabled={signingOut} onClick={signOut}>
                {signingOut ? 'გასვლა...' : 'გასვლა'}
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-ghost btn-small" href="/login">შესვლა</Link>
              <Link className="btn btn-primary btn-small" href="/register">რეგისტრაცია</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
