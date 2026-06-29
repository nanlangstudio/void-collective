'use client';
import { useEffect, useRef } from 'react';
import styles from './Exhibitions.module.css';

const exhibitions = [
  {
    id: 1,
    bg: 'linear-gradient(135deg, #0a0030 0%, #1a0060 50%, #0d0040 100%)',
    title: 'Genesis Exhibition',
    curator: 'Void Collective',
    avatarInitials: 'VC',
    avatarColor: '#2a1547',
  },
  {
    id: 2,
    bg: 'linear-gradient(135deg, #001020 0%, #002040 50%, #001530 100%)',
    title: 'Fractures by Kira Null',
    curator: 'Void Curated',
    avatarInitials: 'KN',
    avatarColor: '#0f2040',
  },
  {
    id: 3,
    bg: 'linear-gradient(135deg, #1a0030 0%, #300060 50%, #100020 100%)',
    title: 'Archive of Echoes by Null',
    curator: 'Void x Pace',
    avatarInitials: 'AP',
    avatarColor: '#200040',
  },
];

export default function Exhibitions() {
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
        <h2 className={styles.heading}>Recent Exhibitions</h2>
        <div className={styles.grid}>
          {exhibitions.map(ex => (
            <a key={ex.id} href="#" className={styles.card}>
              <div className={styles.cardImage} style={{ background: ex.bg }}>
                <div className={styles.cardImageOverlay} />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardTitle}>{ex.title}</p>
                <div className={styles.cardMeta}>
                  <div
                    className={styles.avatar}
                    style={{ background: ex.avatarColor }}
                    aria-hidden="true"
                  >
                    <span className={styles.avatarInitials}>{ex.avatarInitials}</span>
                  </div>
                  <span className={styles.curator}>{ex.curator}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
