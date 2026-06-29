'use client';
import { useEffect, useRef } from 'react';
import styles from './Artists.module.css';

const artists = [
  { name: 'Kira Null', initials: 'KN', color: '#1a0540' },
  { name: 'Fractal Mind', initials: 'FM', color: '#0a1540' },
  { name: 'Zephyr.void', initials: 'ZV', color: '#1a0030' },
  { name: 'Echo Chamber', initials: 'EC', color: '#0a2030' },
  { name: 'Dark Matter', initials: 'DM', color: '#200530' },
];

export default function Artists() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add(styles.visible); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.section}>
      <div className="page-container">
        <div className={styles.header}>
          <h2 className={styles.heading}>
            Artists{' '}
            <span className={styles.count}>24</span>
          </h2>
        </div>
        <div className={styles.row}>
          {artists.map(artist => (
            <a key={artist.name} href="#" className={styles.artistCard}>
              <div className={styles.avatar} style={{ background: artist.color }}>
                <span className={styles.avatarInitials}>{artist.initials}</span>
              </div>
              <div className={styles.info}>
                <p className={styles.name}>{artist.name}</p>
                <p className={styles.role}>Artist</p>
              </div>
            </a>
          ))}
        </div>
        <div className={styles.seeAllWrap}>
          <a href="#" className={styles.seeAll}>
            See all
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
