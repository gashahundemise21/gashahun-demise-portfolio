'use client';
import { useActiveSection } from '@/lib/useActiveSection';

const sections = [['signal', 'Signal'], ['skills', 'Capabilities'], ['experience', 'Experience'], ['work', 'Work'], ['process', 'Process'], ['contact', 'Contact']] as const;
const ids = sections.map(([id]) => id);

// Numbered section markers in the left margin, on screens wide enough to have one.
export function SectionRail() {
  const active = useActiveSection(ids);
  return (
    <nav className="rail" aria-label="Sections">
      <ol>
        {sections.map(([id, name], i) => (
          <li key={id}>
            <a href={'#' + id} aria-current={active === id ? 'location' : undefined}>
              <span className="rail-tick" aria-hidden="true" />
              <span aria-hidden="true">0{i + 1}</span>
              <span className="rail-name">{name}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
