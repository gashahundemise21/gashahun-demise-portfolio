import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { Github, Linkedin } from '@/components/BrandIcons';
import { LocalTime } from '@/components/LocalTime';
import { profile } from '@/lib/content';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <p className="footer-name" aria-hidden="true">{profile.name}</p>
          <p className="footer-tag">Models that work,<br />and the evidence that they do.</p>
        </div>
        <ul className="footer-grid">
          <li><span><Mail size={13} aria-hidden="true" />Email</span><a href={'mailto:' + profile.email}>{profile.email}</a></li>
          <li><span><MapPin size={13} aria-hidden="true" />Location</span>{profile.location}</li>
          <li><span><Github size={13} aria-hidden="true" />GitHub</span><a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/gashahundemise21</a></li>
          <li><span><Linkedin size={13} aria-hidden="true" />LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/gashahun-demise</a></li>
        </ul>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name} · <Link href="/privacy">Privacy</Link></span>
          <span>Addis Ababa <LocalTime /> <span className="open"><span className="live" aria-hidden="true" />Open to roles</span></span>
        </div>
      </div>
    </footer>
  );
}
