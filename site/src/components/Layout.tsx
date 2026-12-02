import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LangProvider from '@/lang/LangProvider';
import { useContent } from '@/lang/hooks';

function Shell() {
  const c = useContent();
  const { pathname, hash } = useLocation();

  // Router does not reset scroll or follow #hash links; move focus to <main> so screen readers notice the new page.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-teal-800 focus:px-4 focus:py-2 focus:text-white"
      >
        {c.header.skipLink}
      </a>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default function Layout() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  );
}
