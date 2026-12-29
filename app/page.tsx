import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Github, Linkedin } from '@/components/BrandIcons';
import { availability, capabilities, education, enset, experience, hero, process, profile, projects, signal, skills } from '@/lib/content';
import { MediaCredit } from '@/components/MediaCredit';
import { SoonButton } from '@/components/SoonButton';
import { ResumeLink } from '@/components/ResumeLink';
import { TrackedLink } from '@/components/TrackedLink';
import { siteUrl } from '@/lib/site';

export const metadata = { alternates: { canonical: '/' } };

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  ...(profile.photo && { image: siteUrl + profile.photo }),
  email: 'mailto:' + profile.email,
  jobTitle: 'Computer Vision Researcher',
  worksFor: { '@type': 'Organization', name: 'Ethiopian Artificial Intelligence Institute' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Addis Ababa Science and Technology University' },
  knowsAbout: ['Computer vision', 'Machine learning', 'Deep learning', 'Model evaluation', 'Reinforcement learning environments', 'AI benchmark design', 'Software engineering'],
  sameAs: [profile.github, profile.linkedin],
};

function SectionHead({ id, title, lede }: { id: string; title: string; lede?: string }) {
  return (
    <header className="section-head">
      <h2 id={id + '-title'}>{title}</h2>
      {lede && <p>{lede}</p>}
    </header>
  );
}

export default function Home() {
  const featured = projects.filter(p => p.featured);
  const shown = featured.filter(p => p.media);
  const listed = featured.filter(p => !p.media);
  const now = experience.filter(j => j.current);
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-role">{hero.eyebrow}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="statement">{hero.statement}</p>
          <p className="hero-sub">{hero.sub}</p>
          <div className="actions">
            <TrackedLink event="email" className="button primary" href={'mailto:' + profile.email}>Email me</TrackedLink>
            <ResumeLink />
            <TrackedLink event="github" className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />GitHub</TrackedLink>
            <TrackedLink event="linkedin" className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" />LinkedIn</TrackedLink>
          </div>
        </div>
        {profile.photo && (
          <Image className="portrait" src={profile.photo} alt={'Portrait of ' + profile.name} width={436} height={436} sizes="(min-width: 901px) 300px, 132px" priority />
        )}
        <aside className="now" aria-label="Currently">
          <dl>
            {now.map(j => (
              <div key={j.org}><dt>{j.org}</dt><dd>{j.role}<span>{j.mode}</span></dd></div>
            ))}
            <div><dt>Open to</dt><dd>{availability[0][1]}</dd></div>
          </dl>
        </aside>
      </section>

      <section id="signal" className="section wrap" aria-labelledby="signal-title">
        <SectionHead id="signal" title="Track record" lede="Results from shipped work, plus the frontier-AI teams I build evaluations for." />
        <div className="section-body">
          <ul className="stats">
            {signal.map(s => (
              <li key={s.label}>
                <p className="stat-value">{s.prefix && <small>{s.prefix} </small>}{s.value}</p>
                <p className="stat-label">{s.label}</p>
                <p className="stat-source">{s.source}</p>
              </li>
            ))}
          </ul>
          <p className="footnote">Project figures are self-reported.</p>
        </div>
      </section>

      <section id="skills" className="section wrap" aria-labelledby="skills-title">
        <SectionHead id="skills" title="What I build" lede="Vision models, the tests that judge them, the data they learn from, and the apps that put them to work." />
        <div className="section-body">
          <ul className="capabilities">
            {capabilities.map(c => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <p className="tools">{c.tags.join(', ')}</p>
              </li>
            ))}
          </ul>
          <details className="toolkit">
            <summary>Full toolkit</summary>
            <dl>
              {skills.map(s => (
                <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join(', ')}</dd></div>
              ))}
            </dl>
          </details>
        </div>
      </section>

      <section id="experience" className="section wrap" aria-labelledby="experience-title">
        <SectionHead id="experience" title="Experience" lede="In-house research at a national AI institute, plus remote contracts on frontier-model training and evaluation." />
        <div className="section-body">
          <ol className="jobs">
            {experience.map(job => (
              <li key={job.org}>
                <p className="job-when">{job.period}</p>
                <div>
                  <h3>{job.role}</h3>
                  <p className="job-org">{job.org}<span>{job.mode}</span></p>
                  <p>{job.summary}</p>
                  <p className="tools">{job.tools.join(', ')}</p>
                </div>
              </li>
            ))}
          </ol>
          <div id="education" className="education">
            <h3>Education and certifications</h3>
            <ul>
              {education.map(e => (
                <li key={e.title}>
                  <span className="job-when">{e.period}</span>
                  <span><strong>{e.title}</strong><span className="edu-org">{e.org}{e.note !== 'Degree' && ', ' + e.note.toLowerCase()}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="work" className="section wrap stacked" aria-labelledby="work-title">
        <SectionHead id="work" title="Selected work" lede="One study in preparation and seven builds: computer vision, client, university, tooling and open source." />
        <div className="section-body wide">
          <article id="research" className="study">
            <p className="kind">{enset.kind}</p>
            <h3>{enset.title}</h3>
            <p>{enset.teaser}</p>
            <p className="study-foot">
              <span>{enset.role}, {enset.period}</span>
              <SoonButton className="text-link">See the full study <ArrowRight size={16} aria-hidden="true" /></SoonButton>
            </p>
          </article>
          {shown.map(p => (
            <article key={p.slug} className="feature">
              <figure>
                <Image src={p.media!.card} alt={p.media!.alt} width={1280} height={800} sizes="(min-width: 901px) 660px, 100vw" />
                <figcaption>{p.media!.caption} <MediaCredit credit={p.media!.credit} /></figcaption>
              </figure>
              <div className="feature-copy">
                <p className="kind">{p.kind}{p.period && <span>{p.period}</span>}</p>
                <h3><Link href={'/projects/' + p.slug}>{p.name}</Link></h3>
                <p>{p.summary}</p>
                <p className="tools">{p.stack.slice(0, 5).join(', ')}</p>
                <Link className="text-link" href={'/projects/' + p.slug} aria-label={'Case study: ' + p.name}>Case study <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
          <ul className="rows">
            {listed.map(p => (
              <li key={p.slug}>
                <Link href={'/projects/' + p.slug}>
                  <span className="row-name">{p.name}</span>
                  <span className="row-text">{p.summary}</span>
                  <span className="row-note">{p.period ?? p.credit}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link className="text-link more" href="/projects">All projects <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section id="process" className="section wrap" aria-labelledby="process-title">
        <SectionHead id="process" title="How I work" lede="Measure first, then build." />
        <ol className="section-body steps">
          {process.map(s => (
            <li key={s.step}>
              <h3>{s.step}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap contact-inner">
          <div>
            <h2 id="contact-title">Have a model to test, or a vision problem to solve?</h2>
            <p>Send me the problem and what success looks like.</p>
            <div className="actions">
              <TrackedLink event="email" className="button primary" href={'mailto:' + profile.email}>{profile.email}</TrackedLink>
              <ResumeLink />
            </div>
          </div>
          <dl className="facts">
            {availability.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </section>
    </main>
  );
}
