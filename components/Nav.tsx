'use client';
import { useState } from 'react';
import styles from './Nav.module.css';

const VoidIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="14" cy="14" r="12.5" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="14" cy="14" r="5" stroke="currentColor" strokeWidth="1.4" />
    <line x1="14" y1="1.5" x2="14" y2="26.5" stroke="currentColor" strokeWidth="1.4" />
    <line x1="1.5" y1="14" x2="26.5" y2="14" stroke="currentColor" strokeWidth="1.4" />
    <ellipse cx="14" cy="14" rx="8.5" ry="12.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

const ChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M15.5 9.5a6.5 6.5 0 01-8-8 6.5 6.5 0 108 8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10.5 10.5l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const navItems = [
  {
    label: 'Community',
    items: ['Membership', 'Void Fragments', 'Echo Pieces', 'Null Space', 'Genesis Society', 'Events'],
  },
  {
    label: 'Art',
    items: ['Artists', 'Grails', 'Collections', 'Exhibitions'],
  },
  {
    label: 'Media',
    items: ['Podcast'],
  },
  {
    label: 'Shop',
    items: ['Void Marketplace'],
  },
];

export default function Nav() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggle = (label: string) =>
    setOpenMenu(prev => (prev === label ? null : label));

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Logo */}
        <a href="/" className={styles.logo} aria-label="Void Collective home">
          <VoidIcon />
        </a>

        {/* Search */}
        <div className={styles.search}>
          <SearchIcon />
          <span className={styles.searchPlaceholder}>Search (⌘K)</span>
        </div>

        {/* Nav links */}
        <nav className={styles.nav}>
          {navItems.map(item => (
            <div key={item.label} className={styles.navItem}>
              <button
                className={styles.navButton}
                onClick={() => toggle(item.label)}
                aria-expanded={openMenu === item.label}
              >
                {item.label}
                <span
                  className={styles.chevron}
                  style={{
                    transform: openMenu === item.label ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                >
                  <ChevronDown />
                </span>
              </button>
              {openMenu === item.label && (
                <div className={styles.dropdown}>
                  {item.items.map(sub => (
                    <a key={sub} href="#" className={styles.dropdownItem}>
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right actions */}
        <div className={styles.actions}>
          <button className={styles.themeToggle} aria-label="Toggle theme">
            <MoonIcon />
          </button>
          <a href="#" className={styles.connectBtn}>
            Connect
          </a>
        </div>
      </div>
    </header>
  );
}
