import Link from 'next/link';
import { profile } from '@/lib/content';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {profile.name}. {profile.location}.</p>
        <nav aria-label="Footer">
          <a href={'mailto:' + profile.email}>Email</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
