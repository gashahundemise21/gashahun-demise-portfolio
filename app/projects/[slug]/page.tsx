import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/content';
import { TrackedLink } from '@/components/TrackedLink';
import { SystemDiagram } from '@/components/SystemDiagram';
import { MediaCredit } from '@/components/MediaCredit';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find(p => p.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: '/projects/' + slug },
    openGraph: { title: p.name + ' | Gashahun Demise', description: p.summary, url: '/projects/' + slug },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = projects.find(p => p.slug === slug);
  if (!p) notFound();
  const others = projects.filter(o => o.slug !== p.slug).slice(0, 4);
  const media = p.media && (p.media.detail ?? { image: p.media.card, width: 1280, height: 800, alt: p.media.alt, caption: p.media.caption });
  return (
    <main id="main" className="case wrap">
      <Link className="text-link back" href="/#work"><ArrowLeft size={16} aria-hidden="true" /> Selected work</Link>
      <header className="case-head">
        <p className="kind">{p.kind}{p.period && <span>{p.period}</span>}</p>
        <h1>{p.name}</h1>
        <p className="paper-dek">{p.summary}</p>
      </header>

      {media && (
        <figure className="case-media">
          {media.video ? (
            <video src={media.video} poster={p.media!.card} width={media.width} height={media.height} aria-label={media.alt} controls muted playsInline preload="metadata" />
          ) : (
            <Image src={media.image!} alt={media.alt} width={media.width} height={media.height} sizes="(min-width: 1256px) 1160px, 100vw" priority />
          )}
          <figcaption>{media.caption} <MediaCredit credit={p.media!.credit} /></figcaption>
        </figure>
      )}

      <div className="case-layout">
        <div className="case-main">
          <SystemDiagram project={p} />
          {p.sections.map(s => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map(b => <p key={b.slice(0, 24)}>{b}</p>)}
            </section>
          ))}
        </div>
        <aside className="case-aside" aria-label="Project facts">
          <dl>
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            <div><dt>Outcome</dt><dd>{p.outcome}</dd></div>
            <div><dt>Sources</dt><dd>{p.evidence}</dd></div>
            <div><dt>Stack</dt><dd>{p.stack.join(', ')}</dd></div>
          </dl>
          {p.links.length > 0 ? (
            <div className="case-links">
              {p.links.map(l => (
                <TrackedLink key={l.href} event={'repository_' + p.slug} className="button secondary" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label} <ArrowUpRight size={15} aria-hidden="true" />
                </TrackedLink>
              ))}
            </div>
          ) : (
            <p className="muted-note">Private code. No public link.</p>
          )}
        </aside>
      </div>

      <nav className="case-next" aria-labelledby="more-title">
        <h2 id="more-title">More work</h2>
        <ul className="index-list">
          {others.map(o => (
            <li key={o.slug}>
              <Link href={'/projects/' + o.slug}>
                <span className="row-name">{o.name}</span>
                <span className="row-text">{o.summary}</span>
                <span className="row-note">{o.kind}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link className="text-link more" href="/projects">All projects <ArrowRight size={16} aria-hidden="true" /></Link>
      </nav>
    </main>
  );
}
