import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LangProvider from '@/lang/LangProvider';
import { useContent } from '@/lang/hooks';

function Shell() {
  const c = useContent();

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
