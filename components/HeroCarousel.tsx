'use client';
import { useState, useEffect, useCallback } from 'react';
import styles from './HeroCarousel.module.css';

const slides = [
  {
    id: 0,
    bg: 'radial-gradient(ellipse at 30% 60%, rgba(90, 0, 160, 0.18) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(50, 0, 120, 0.12) 0%, transparent 50%), linear-gradient(160deg, #0a0010 0%, #000000 55%, #0d0025 100%)',
    eyebrow: null,
    title: 'Void Collective',
    description: null,
    button: { text: 'Coming Soon', href: '#' },
  },
  {
    id: 1,
    bg: 'radial-gradient(ellipse at 70% 50%, rgba(80, 0, 180, 0.2) 0%, transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(40, 0, 100, 0.15) 0%, transparent 50%), linear-gradient(160deg, #050015 0%, #0f0035 50%, #0a0020 100%)',
    eyebrow: 'Genesis Drop',
    title: '3,333 Unique Generative Pieces',
    description: null,
    button: { text: 'Explore', href: '#' },
  },
  {
    id: 2,
    bg: 'radial-gradient(ellipse at 60% 30%, rgba(100, 0, 200, 0.22) 0%, transparent 50%), radial-gradient(ellipse at 15% 70%, rgba(60, 0, 140, 0.15) 0%, transparent 55%), linear-gradient(160deg, #000000 0%, #080020 40%, #180060 100%)',
    eyebrow: null,
    title: 'Void Grails',
    description: '18 artists. 18+ works of art.\nChoose wisely.',
    button: { text: 'View now', href: '#' },
  },
  {
    id: 3,
    bg: 'radial-gradient(ellipse at 50% 40%, rgba(70, 0, 150, 0.2) 0%, transparent 60%), radial-gradient(ellipse at 85% 75%, rgba(40, 0, 100, 0.12) 0%, transparent 50%), linear-gradient(160deg, #03000f 0%, #0c0035 55%, #000005 100%)',
    eyebrow: 'Exhibition',
    title: 'Null Space',
    description: 'The first solo exhibition by Void Collective.\nA story told in 33 acts.',
    button: { text: 'View more', href: '#' },
  },
];

const INTERVAL = 6000;
const FADE_DURATION = 1500;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [fading, setFading] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (fading || index === current) return;
      setPrev(current);
      setFading(true);
      setCurrent(index);
      setTimeout(() => {
        setPrev(null);
        setFading(false);
      }, FADE_DURATION);
    },
    [current, fading]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  const goBack = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className={styles.section}>
      {/* Slides */}
      <div className={styles.stageWrap}>
        {slides.map((slide, i) => {
          const isActive = i === current;
          const isPrev = i === prev;
          return (
            <div
              key={slide.id}
              className={styles.slide}
              style={{
                background: slide.bg,
                opacity: isActive ? 1 : isPrev ? 0 : 0,
                transition: isActive
                  ? `opacity ${FADE_DURATION}ms ease-out`
                  : isPrev
                  ? `opacity ${FADE_DURATION}ms ease-out`
                  : 'none',
                zIndex: isActive ? 2 : isPrev ? 1 : 0,
              }}
              aria-hidden={!isActive}
            >
              {/* Subtle noise overlay */}
              <div className={styles.noiseOverlay} />

              {/* Slide content – bottom-left */}
              <div className={styles.content}>
                {slide.eyebrow && (
                  <p className={styles.eyebrow}>{slide.eyebrow}</p>
                )}
                <h1 className={styles.title}>{slide.title}</h1>
                {slide.description && (
                  <p className={styles.description}>
                    {slide.description.split('\n').map((line, j) => (
                      <span key={j}>
                        {line}
                        {j < slide.description!.split('\n').length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                )}
                <a href={slide.button.href} className={styles.button}>
                  {slide.button.text}
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <button
          className={styles.arrow}
          onClick={goBack}
          aria-label="Previous slide"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className={styles.dots}>
          {slides.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          className={styles.arrow}
          onClick={next}
          aria-label="Next slide"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
