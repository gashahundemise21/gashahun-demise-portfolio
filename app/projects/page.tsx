import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { enset, projects } from '@/lib/content';
import { SoonButton } from '@/components/SoonButton';

export const metadata = { title: 'Projects', alternates: { canonical: '/projects' } };

export default function Projects() {
  return (
    <main id="main" className="case wrap">
      <header className="case-head">
        <h1>Projects</h1>
        <p className="paper-dek">One study in preparation and {projects.length} software projects.</p>
      </header>
      <ul className="index-list">
        <li>
          <SoonButton className="index-row">
            <span className="row-name">{enset.short}</span>
            <span className="row-text">{enset.question}</span>
            <span className="row-note">Research · coming soon</span>
            <ArrowRight size={18} aria-hidden="true" />
          </SoonButton>
        </li>
        {projects.map(p => (
          <li key={p.slug}>
            <Link href={'/projects/' + p.slug}>
              <span className="row-name">{p.name}</span>
              <span className="row-text">{p.summary}</span>
              <span className="row-note">{p.kind}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
