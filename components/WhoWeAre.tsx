'use client';
import { useEffect, useRef } from 'react';
import styles from './WhoWeAre.module.css';

export default function WhoWeAre() {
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
      <div className={`page-container ${styles.grid}`}>
        <div className={styles.left}>
          <p className="section-label">Who we are</p>
          <h2 className={styles.heading}>
            Art is proof of our collective void.
          </h2>
        </div>
        <div className={styles.right}>
          <p className={styles.body}>
            From handprints on cave walls to pixels on screens, art forms the unbroken chain of our
            shared human experience. Art isn't frivolous — it's fundamental to the stories we tell,
            cultures we create, and societies we build. But art is also at risk of being
            commodified.
          </p>
          <p className={styles.body}>
            At Void Collective, we're focused on creating unique generative experiences for
            collectors to connect with artists and to own and champion their art. Art is more than a
            floor price — it's humanity's handprint on the world.
          </p>
        </div>
      </div>
    </section>
  );
}
