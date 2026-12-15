import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { Github, Linkedin } from '@/components/BrandIcons';
import { availability, capabilities, education, enset, experience, hero, process, profile, projects, signal, skills } from '@/lib/content';
import { SoonButton } from '@/components/SoonButton';
import { ResumeLink } from '@/components/ResumeLink';
import { TrackedLink } from '@/components/TrackedLink';
import { HeroMatrix } from '@/components/HeroMatrix';
import { CardArt } from '@/components/CardArt';
import { LocalTime } from '@/components/LocalTime';
import { siteUrl } from '@/lib/site';

export const metadata = { alternates: { canonical: '/' } };

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  email: 'mailto:' + profile.email,
  jobTitle: 'Computer Vision Researcher',
  worksFor: { '@type': 'Organization', name: 'Ethiopian Artificial Intelligence Institute' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Addis Ababa Science and Technology University' },
  knowsAbout: ['Computer vision', 'Machine learning', 'Deep learning', 'Model evaluation', 'Reinforcement learning environments', 'AI benchmark design', 'Software engineering'],
  sameAs: [profile.github, profile.linkedin],
};

function SectionHead({ id, index, label, title, accent, lede }: { id: string; index: string; label: string; title: string; accent?: string; lede?: string }) {
  return (
    <header className="section-head">
      <div>
        <p className="label"><span className="idx">[{index}]</span> {label}</p>
        <h2 id={id + '-title'}>{title}{accent && <> <em>{accent}</em></>}</h2>
      </div>
      {lede && <p className="lede">{lede}</p>}
    </header>
  );
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function Home() {
  const featured = projects.filter(p => p.featured);
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-meta">
              <span className="meta-item"><span className="live" aria-hidden="true" />{hero.eyebrow}</span>
              <span className="meta-item"><span className="sep" aria-hidden="true" />Addis Ababa <LocalTime /></span>
            </p>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="statement">{hero.statement[0]} <em>{hero.statement[1]}</em> {hero.statement[2]}</p>
            <p className="hero-sub">{hero.sub}</p>
            <div className="actions">
              <TrackedLink event="email" className="button primary" href={'mailto:' + profile.email}>Email me <ArrowRight size={16} aria-hidden="true" /></TrackedLink>
              <a className="button secondary" href="#work">See the work <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <HeroMatrix />
        </div>
      </section>

      <section id="signal" className="section wrap" aria-labelledby="signal-title">
        <SectionHead id="signal" index="01" label="Signal" title="Track record" />
        <ul className="stats">
          {signal.map(s => (
            <li key={s.label}>
              <p className="stat-value">{s.prefix && <small>{s.prefix}</small>}{s.value}</p>
              <p className="stat-label">{s.label}</p>
              <p className="stat-source">{s.source}</p>
            </li>
          ))}
        </ul>
        <p className="footnote">Project figures are self-reported.</p>
      </section>

      <section id="skills" className="section wrap" aria-labelledby="skills-title">
        <SectionHead id="skills" index="02" label="Capabilities" title="What I" accent="build" lede="Vision models, the tests that judge them, the data they learn from, and the apps that put them to work." />
        <ol className="cards four">
          {capabilities.map((c, i) => (
            <li key={c.title} className="card capability" style={{ '--tone': `var(--tone-${i})` } as React.CSSProperties}>
              <p className="card-idx">{pad(i + 1)}</p>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <ul className="tags">{c.tags.map(t => <li key={t}>{t}</li>)}</ul>
            </li>
          ))}
        </ol>
        <details className="toolkit">
          <summary>Full toolkit <span>{skills.reduce((n, s) => n + s.items.length, 0)} tools</span></summary>
          <dl>
            {skills.map(s => (
              <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join(' · ')}</dd></div>
            ))}
          </dl>
        </details>
      </section>

      <section id="experience" className="section wrap" aria-labelledby="experience-title">
        <SectionHead id="experience" index="03" label="Experience" title="Research and" accent="evaluation" lede="In-house research at a national AI institute, plus remote contracts on frontier-model training and evaluation." />
        <ol className="cards four">
          {experience.map(job => (
            <li key={job.org} className={job.current ? 'card job current' : 'card job'}>
              <p className="job-mode">{job.mode}{job.current && <span className="now">Now</span>}</p>
              <h3>{job.org}</h3>
              <p className="job-role">{job.role}</p>
              <p>{job.summary}</p>
              <ul className="tags">{job.tools.map(t => <li key={t}>{t}</li>)}</ul>
              <p className="chip">{job.period}</p>
            </li>
          ))}
        </ol>
        <div id="education" className="education">
          <h3 className="minor">Education &amp; certifications</h3>
          <ul>
            {education.map(e => (
              <li key={e.title}>
                <span className="edu-title">{e.title}</span>
                <span className="edu-org">{e.org}</span>
                <span className="edu-note">{e.note}</span>
                <span className="edu-period">{e.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className="section wrap" aria-labelledby="work-title">
        <SectionHead id="work" index="04" label="Selected work" title="Shipped" accent="systems" lede="One study in preparation and five builds: client, university, tooling and open source." />
        <ol className="cards three">
          <li id="research" className="card work research">
            <CardArt seed="enset" tone={0} />
            <div className="work-body">
              <p className="card-idx">01 <span>{enset.kind}</span></p>
              <h3>{enset.short}</h3>
              <p>{enset.question} {enset.teaser}</p>
              <p className="work-foot"><span className="chip">{enset.period}</span>
                <SoonButton className="text-link">See the full study <ArrowRight size={15} aria-hidden="true" /></SoonButton>
              </p>
            </div>
          </li>
          {featured.map((p, i) => (
            <li key={p.slug} className="card work">
              <CardArt seed={p.slug} tone={i + 1} />
              <div className="work-body">
                <p className="card-idx">{pad(i + 2)} <span>{p.kind}</span></p>
                <h3><Link className="stretch" href={'/projects/' + p.slug}>{p.name}</Link></h3>
                <p>{p.summary}</p>
                <p className="work-foot"><span className="chip">{p.period ?? p.credit}</span><ArrowUpRight size={18} aria-hidden="true" /></p>
              </div>
            </li>
          ))}
        </ol>
        <Link className="text-link more" href="/projects">All projects and case studies <ArrowRight size={15} aria-hidden="true" /></Link>
      </section>

      <section id="process" className="section wrap" aria-labelledby="process-title">
        <SectionHead id="process" index="05" label="Process" title="Measure first," accent="then build" />
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.step}>
              <span className="step-dot">{pad(i + 1)}</span>
              <h3>{s.step}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap contact-inner">
          <div>
            <p className="label"><span className="idx">[06]</span> Next step</p>
            <h2 id="contact-title">Have a model to test, or a vision problem to <em>solve</em>?</h2>
            <p className="lede">Send me the problem and what success looks like.</p>
            <div className="actions">
              <TrackedLink event="email" className="button primary" href={'mailto:' + profile.email}><Mail size={16} aria-hidden="true" />{profile.email}</TrackedLink>
              <ResumeLink className="button secondary" />
            </div>
            <div className="actions social">
              <TrackedLink event="github" className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden="true" />GitHub</TrackedLink>
              <TrackedLink event="linkedin" className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={15} aria-hidden="true" />LinkedIn</TrackedLink>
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
