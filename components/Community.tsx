'use client';
import { useEffect, useRef } from 'react';
import styles from './Community.module.css';

const communities = [
  {
    id: 1,
    bg: 'radial-gradient(ellipse at 50% 30%, rgba(100, 0, 200, 0.35) 0%, transparent 65%), linear-gradient(160deg, #0d0025 0%, #1a0050 100%)',
    title: 'Void Collective',
    description: 'A 3,333-piece generative art collection exploring the infinite void between signal and silence.',
  },
  {
    id: 2,
    bg: 'radial-gradient(ellipse at 40% 60%, rgba(60, 120, 220, 0.3) 0%, transparent 60%), linear-gradient(160deg, #000d20 0%, #001840 100%)',
    title: 'Void Fragments',
    description: 'Void Fragments are the collectors\' companion pieces to the main collection.',
  },
  {
    id: 3,
    bg: 'radial-gradient(ellipse at 60% 40%, rgba(180, 60, 200, 0.25) 0%, transparent 60%), linear-gradient(160deg, #0f0020 0%, #250050 100%)',
    title: 'Echo Pieces',
    description: '10,000 echo pieces born from the void between signal and silence, from the imagination of artist Null.',
  },
  {
    id: 4,
    bg: 'radial-gradient(ellipse at 50% 70%, rgba(80, 0, 160, 0.4) 0%, transparent 55%), linear-gradient(160deg, #0a0020 0%, #180050 100%)',
    title: 'Null Space',
    description: 'The unseen dimension where Void Collective pieces emerge. Step into the exhibition.',
  },
  {
    id: 5,
    bg: 'linear-gradient(160deg, #000510 0%, #001530 50%, #000a20 100%)',
    hasText: true,
    textContent: 'GENESIS\nSOCIETY',
    title: 'Genesis Society',
    description: 'Home of the Void Collective\'s community-supported builders and creators.',
  },
  {
    id: 6,
    bg: 'radial-gradient(ellipse at 50% 50%, rgba(80, 0, 180, 0.2) 0%, transparent 70%), linear-gradient(160deg, #05000f 0%, #0f0030 100%)',
    hasGrid: true,
    title: 'Builder Tools',
    description: 'Browse and use our assets, design system, and tech.',
  },
];

const GridPattern = () => (
  <svg
    className={styles.gridSvg}
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(120,60,200,0.35)" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="200" height="200" fill="url(#grid)" />
  </svg>
);

export default function Community() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add(styles.visible); },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.section}>
      <div className="page-container">
        <h2 className={styles.heading}>Community</h2>
        <div className={styles.grid}>
          {communities.map(item => (
            <a key={item.id} href="#" className={styles.card}>
              <div className={styles.cardImage} style={{ background: item.bg }}>
                {item.hasGrid && <GridPattern />}
                {item.hasText && (
                  <p className={styles.cardBgText}>
                    {item.textContent?.split('\n').map((line, i) => (
                      <span key={i}>{line}<br /></span>
                    ))}
                  </p>
                )}
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardTitle}>{item.title}</p>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
