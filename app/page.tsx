import { Fragment } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Database, Gauge, Layers, Mail, ScanEye } from 'lucide-react';
import { Github, Linkedin } from '@/components/BrandIcons';
import { availability, capabilities, education, enset, experience, hero, process, profile, projects, signal, skills } from '@/lib/content';
import { allLogos } from '@/lib/logos';
import { SectionRail } from '@/components/SectionRail';
import { SkillMap } from '@/components/SkillMap';
import { SoonButton } from '@/components/SoonButton';
import { ResumeLink } from '@/components/ResumeLink';
import { ToolStrip } from '@/components/ToolStrip';
import { TrackedLink } from '@/components/TrackedLink';
import { HeroField } from '@/components/HeroField';
import { WorkArt } from '@/components/WorkArt';
import { CountUp } from '@/components/CountUp';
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

const ICONS = [ScanEye, Gauge, Database, Layers];
const TONES = ['var(--accent)', 'var(--coral)', 'var(--amber)', 'var(--blue)'];
const pad = (n: number) => String(n).padStart(2, '0');
const order = (i: number) => ({ '--i': i } as React.CSSProperties);

function SectionHead({ id, index, label, title, accent, lede }: { id: string; index: string; label: string; title: string; accent?: string; lede?: string }) {
  return (
    <header className="section-head" data-reveal>
      <div>
        <p className="label"><span className="idx">[{index}]</span> {label}</p>
        <h2 id={id + '-title'}>{title}{accent && <> <em>{accent}</em></>}</h2>
      </div>
      {lede && <p className="lede">{lede}</p>}
    </header>
  );
}

export default function Home() {
  const featured = projects.filter(p => p.featured);
  const now = experience.filter(j => j.current);
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <SectionRail />
      <section className="hero" aria-labelledby="hero-title">
        <HeroField />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-meta">
              <span className="meta-item"><span className="live" aria-hidden="true" />{hero.eyebrow}</span>
              <span className="meta-item"><span className="sep" aria-hidden="true" />Addis Ababa <LocalTime /></span>
            </p>
            <h1 id="hero-title"><span className="name-color">{profile.name}</span></h1>
            <p className="headline">{hero.headline.split(' | ').map((part, i, all) => <Fragment key={part}><span>{part}{i < all.length - 1 && <i> |</i>}</span>{' '}</Fragment>)}</p>
            <p className="statement">{hero.statement[0]} <em>{hero.statement[1]}</em> {hero.statement[2]}</p>
            <p className="hero-sub">{hero.sub}</p>
            <div className="actions">
              <TrackedLink event="email" className="button primary" href={'mailto:' + profile.email}>Email me <ArrowRight size={16} aria-hidden="true" /></TrackedLink>
              <a className="button secondary" href="#work">See the work <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <aside className="now-card" aria-label="Currently">
            <p className="label">Currently</p>
            <ul>
              {now.map(j => (
                <li key={j.org}>
                  <span className="now-org">{j.org}</span>
                  <span className="now-role">{j.role}</span>
                  <span className="now-mode">{j.mode}</span>
                </li>
              ))}
            </ul>
            <p className="now-status"><span className="live" aria-hidden="true" />Open to ML, vision and AI-evaluation roles</p>
          </aside>
        </div>
        <ToolStrip logos={allLogos} />
      </section>

      <section id="signal" className="section wrap" aria-labelledby="signal-title">
        <SectionHead id="signal" index="01" label="Signal" title="Track record" lede="Results from shipped work, plus the frontier-AI teams I build evaluations for." />
        <ul className="stats">
          {signal.map((s, i) => (
            <li key={s.label} data-reveal style={order(i)}>
              <p className="stat-value">{s.prefix && <small>{s.prefix}</small>}<CountUp value={s.value} /></p>
              {s.fill !== undefined
                ? <span className="meter" aria-hidden="true"><span style={{ '--fill': s.fill } as React.CSSProperties} /></span>
                : <span className="meter count" aria-hidden="true">{[0, 1].map(k => <span key={k} />)}</span>}
              <p className="stat-label">{s.label}</p>
              <p className="stat-source">{s.source}</p>
            </li>
          ))}
        </ul>
        <p className="footnote" data-reveal>Project figures are self-reported.</p>
      </section>

      <section id="skills" className="section wrap" aria-labelledby="skills-title">
        <SectionHead id="skills" index="02" label="Capabilities" title="What I" accent="build" lede="Vision models, the tests that judge them, the data they learn from, and the apps that put them to work." />
        <ol className="cards four">
          {capabilities.map((c, i) => {
            const Icon = ICONS[i];
            return (
              <li key={c.title} className="card capability spot" data-reveal style={{ '--tone': TONES[i], '--i': i } as React.CSSProperties}>
                <div className="cap-top"><span className="cap-icon"><Icon size={20} aria-hidden="true" /></span><span className="card-idx">{pad(i + 1)}</span></div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ul className="tags">{c.tags.map(t => <li key={t}>{t}</li>)}</ul>
              </li>
            );
          })}
        </ol>
        <div data-reveal><SkillMap groups={skills} /></div>
        <details className="toolkit" open data-reveal>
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
        <ol className="timeline">
          {experience.map((job, i) => (
            <li key={job.org} className={job.current ? 'tl current' : 'tl'} data-reveal style={order(i)}>
              <div className="tl-when">
                <span className="tl-dot" aria-hidden="true" />
                <span className="tl-period">{job.period}</span>
                {job.current && <span className="now">Now</span>}
              </div>
              <div className="tl-head">
                <h3>{job.org}</h3>
                <p className="job-role">{job.role}</p>
                <p className="job-mode">{job.mode}</p>
              </div>
              <div className="tl-body">
                <p>{job.summary}</p>
                <ul className="tags">{job.tools.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
        <div id="education" className="education" data-reveal>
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
        <SectionHead id="work" index="04" label="Selected work" title="Shipped" accent="systems" lede="One study in preparation and seven builds: computer vision, client, university, tooling and open source." />
        <ol className="cards three">
          <li id="research" className="card work research spot" data-reveal style={{ '--tone': TONES[0], '--i': 0 } as React.CSSProperties}>
            <WorkArt slug="enset" />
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
            <li key={p.slug} className={p.wide ? 'card work spot wide' : 'card work spot'} data-reveal style={{ '--tone': TONES[(i + 1) % 4], '--i': (i + 1) % 3 } as React.CSSProperties}>
              <WorkArt slug={p.slug} />
              <div className="work-body">
                <p className="card-idx">{pad(i + 2)} <span>{p.kind}</span></p>
                <h3><Link className="stretch" href={'/projects/' + p.slug}>{p.name}</Link></h3>
                <p>{p.summary}</p>
                <p className="work-foot"><span className="chip">{p.period ?? p.credit}</span><span className="work-go">Case study <ArrowUpRight size={16} aria-hidden="true" /></span></p>
              </div>
            </li>
          ))}
        </ol>
        <p className="work-links">
          <Link className="text-link more" href="/projects">All projects and case studies <ArrowRight size={15} aria-hidden="true" /></Link>
          <Link className="text-link more" href="/projects/password-generator">Try the password generator <ArrowRight size={15} aria-hidden="true" /></Link>
        </p>
      </section>

      <section id="process" className="section wrap" aria-labelledby="process-title">
        <SectionHead id="process" index="05" label="Process" title="Measure first," accent="then build" />
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.step} data-reveal style={order(i)}>
              <span className="step-dot">{pad(i + 1)}</span>
              <h3>{s.step}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap contact-inner">
          <div data-reveal>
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
          <dl className="facts" data-reveal style={order(1)}>
            {availability.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </section>
    </main>
  );
}
