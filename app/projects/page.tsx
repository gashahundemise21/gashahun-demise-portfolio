import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { enset, projects } from '@/lib/content';
import { SoonButton } from '@/components/SoonButton';

export const metadata = { title: 'Projects', alternates: { canonical: '/projects' } };

export default function Projects() {
  return (
    <main id="main" className="case wrap">
      <header className="case-head">
        <p className="label">Projects</p>
        <h1>Research and software</h1>
        <p className="paper-dek">One study in preparation and {projects.length} builds.</p>
      </header>
      <ul className="index-list">
        <li>
          <SoonButton className="index-row">
            <span className="more-kind">Computer vision · research<small>Coming soon</small></span>
            <span className="more-name">{enset.short}</span>
            <span className="more-summary">{enset.question}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </SoonButton>
        </li>
        {projects.map(p => (
          <li key={p.slug}>
            <Link href={'/projects/' + p.slug}>
              <span className="more-kind">{p.kind}{(p.period || p.demo) && <small>{p.period ?? 'Live demo'}</small>}</span>
              <span className="more-name">{p.name}</span>
              <span className="more-summary">{p.summary}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
