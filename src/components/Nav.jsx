import { useState } from 'react';
import data from '../data/data.json';
import { MenuIcon, CloseIcon } from './icons';
import './Nav.css';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#" className="nav-wordmark" onClick={() => setMenuOpen(false)}>
          {data.profile.wordmark}
        </a>

        <nav className="nav-links">
          {LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="nav-link">
              {link.label}
            </a>
          ))}
          <a className="btn btn-secondary btn-sm" href={data.profile.resumeUrl} download>
            Resume
          </a>
        </nav>

        <div className="nav-mobile">
          <a className="btn btn-secondary btn-sm" href={data.profile.resumeUrl} download>
            Resume
          </a>
          <button
            className="nav-menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="nav-mobile-panel">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="nav-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
