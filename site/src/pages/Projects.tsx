import { ExternalLink } from 'lucide-react';
import PageShell from '@/components/PageShell';
import Reveal from '@/components/Reveal';
import { useContent } from '@/lang/LangContext';

export default function Projects() {
  const c = useContent();

  return (
    <PageShell
      title={c.meta.projectsTitle}
      description={c.meta.projectsDescription}
      intro={c.projects.intro}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {c.projects.items.map((project) => (
          <Reveal key={project.title} className="h-full">
            <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <h2 className="text-lg font-semibold text-slate-900">{project.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-100 pt-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 rounded"
                  >
                    {link.label}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
