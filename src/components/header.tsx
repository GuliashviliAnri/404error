'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import ThemeToggle from './theme-toggle';
import { getBrowserSupabase } from '@/lib/supabase';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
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
        <button className="mobile-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" aria-label={menuOpen ? "მენიუს დახურვა" : "მენიუს გახსნა"} onClick={()=>setMenuOpen(!menuOpen)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{menuOpen?<path d="m6 6 12 12M18 6 6 18"/>:<path d="M4 6h16M4 12h16M4 18h16"/>}</svg></button>
        <nav id="primary-nav" className={`top-nav${menuOpen ? " is-open" : ""}`} aria-label="მთავარი ნავიგაცია" onClick={()=>setMenuOpen(false)}>
          <Link href="/">მთავარი</Link>
          <Link href="/courses">კურსები</Link>
          <Link href="/roadmap">Roadmap</Link>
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
