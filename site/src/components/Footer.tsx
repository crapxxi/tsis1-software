import { Link } from 'react-router-dom';
import { Github, Linkedin, Send } from 'lucide-react';
import { useContent, useLang } from '@/lang/LangContext';

export default function Footer() {
  const lang = useLang();
  const c = useContent();

  const social = [
    { label: 'GitHub', href: 'https://github.com/crapxxi', Icon: Github },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alikhanturugeldiyev/', Icon: Linkedin },
    { label: 'Telegram', href: 'https://t.me/tarratorich', Icon: Send },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© 2026 Alikhan Turugeldiyev</p>

          <div className="flex items-center gap-4">
            {social.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-slate-500 hover:text-teal-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 rounded"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
            <Link
              to={`/${lang}/contact#privacy`}
              className="text-sm text-slate-500 hover:text-teal-700 transition-colors underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 rounded"
            >
              {c.footer.privacyLink}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
