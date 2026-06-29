'use client';
import { useEffect, useRef } from 'react';
import styles from './MediaSection.module.css';

const mediaItems = [
  {
    id: 1,
    bg: 'linear-gradient(135deg, #2a1547 0%, #180040 50%, #0a0020 100%)',
    type: 'Podcast',
    title: 'The Void Cast',
    isLogo: true,
  },
  {
    id: 2,
    bg: 'linear-gradient(135deg, #0a1540 0%, #1a2060 40%, #2a1050 100%)',
    type: 'Episode',
    title: 'Generative Art and the Infinite Canvas',
  },
  {
    id: 3,
    bg: 'linear-gradient(135deg, #200530 0%, #3a0560 40%, #1a0050 100%)',
    type: 'Community',
    title: 'What Collectors Really Want in 2026',
  },
];

const VoidLogo = () => (
  <div className={styles.logoMark}>
    <svg width="52" height="52" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="12.5" stroke="white" strokeWidth="1.4" />
      <circle cx="14" cy="14" r="5" stroke="white" strokeWidth="1.4" />
      <line x1="14" y1="1.5" x2="14" y2="26.5" stroke="white" strokeWidth="1.4" />
      <line x1="1.5" y1="14" x2="26.5" y2="14" stroke="white" strokeWidth="1.4" />
      <ellipse cx="14" cy="14" rx="8.5" ry="12.5" stroke="white" strokeWidth="1.4" />
    </svg>
    <span className={styles.logoText}>VOID COLLECTIVE</span>
  </div>
);

export default function MediaSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add(styles.visible); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.section}>
      <div className="page-container">
        <h2 className={styles.heading}>Media</h2>
        <div className={styles.grid}>
          {mediaItems.map(item => (
            <a key={item.id} href="#" className={styles.card}>
              <div className={styles.cardImage} style={{ background: item.bg }}>
                {item.isLogo && <VoidLogo />}
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardType}>{item.type}</p>
                <p className={styles.cardTitle}>{item.title}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
