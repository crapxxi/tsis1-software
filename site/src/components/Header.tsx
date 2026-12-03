import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useContent, useLang } from '@/lang/hooks';

export default function Header() {
  const lang = useLang();
  const c = useContent();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { to: `/${lang}`, label: c.nav.home, end: true },
    { to: `/${lang}/education`, label: c.nav.education },
    { to: `/${lang}/subjects`, label: c.nav.subjects },
    { to: `/${lang}/projects`, label: c.nav.projects },
    { to: `/${lang}/activities`, label: c.nav.activities },
    { to: `/${lang}/plans`, label: c.nav.plans },
    { to: `/${lang}/contact`, label: c.nav.contact },
  ];

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
      isActive
        ? 'text-teal-800 font-semibold'
        : 'text-slate-600 hover:text-teal-700'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to={`/${lang}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-teal-800 font-semibold text-white tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            aria-label={c.header.logoAlt}
          >
            AT
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end} className={navClass}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto lg:ml-0">
            <LanguageSwitcher ariaLabel={c.footer.langLabel} />
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? c.header.menuClose : c.header.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <div id="mobile-nav" className="lg:hidden border-t border-slate-200 pb-4 pt-2">
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className={navClass}>
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
