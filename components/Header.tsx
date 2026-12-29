'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '@/lib/content';
import { LocalTime } from '@/components/LocalTime';
import { ScrollProgress } from '@/components/ScrollProgress';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useActiveSection } from '@/lib/useActiveSection';

const links = [
  ['Capabilities', '/#skills'],
  ['Experience', '/#experience'],
  ['Work', '/#work'],
  ['Research', '/#research'],
  ['Contact', '/#contact'],
] as const;
// Every home section, so that a link is only marked while the reader is in its own section.
const sections = ['signal', 'skills', 'experience', 'work', 'process', 'contact'];

export function Header() {
  const section = useActiveSection(sections);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="header">
      <ScrollProgress />
      <div className="header-inner wrap">
        <Link className="wordmark" href="/" aria-label="Gashahun Demise, home"><span aria-hidden="true" className="mark" />Gashahun Demise</Link>
        <button
          ref={menuRef}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          {links.map(([name, href]) => (
            <Link key={href} href={href} aria-current={section && href === '/#' + section ? 'location' : undefined} onClick={() => setOpen(false)}>{name}</Link>
          ))}
        </nav>
        <ThemeToggle />
        <a className="button ghost header-cta" href={'mailto:' + profile.email}>Email me</a>
        <span className="header-time" title="Time in Addis Ababa"><span className="sr-only">Time in Addis Ababa: </span><LocalTime /></span>
      </div>
    </header>
  );
}
