import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function NumberOdometer({
  value,
  suffix = '',
  className = '',
  duration = 0.65,
}) {
  const containerRef = useRef(null);
  const digits = String(value).split('');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const strips = el.querySelectorAll('[data-digit-strip]');

    if (reduce) {
      strips.forEach((strip) => {
        const target = Number(strip.dataset.target || 0);
        strip.style.transform = `translateY(-${target * 10}%)`;
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      strips.forEach((strip, idx) => {
        const target = Number(strip.dataset.target || 0);
        gsap.fromTo(
          strip,
          { yPercent: 0 },
          {
            yPercent: -target * 10,
            duration,
            delay: idx * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [value, duration]);

  return (
    <span ref={containerRef} className={`inline-flex items-baseline font-mono-tech tabular-nums ${className}`.trim()}>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {digits.map((char, index) => {
          if (!/\d/.test(char)) {
            return <span key={`sym-${index}`}>{char}</span>;
          }
          return (
            <span
              key={`num-${index}`}
              className="relative inline-block h-[1.15em] overflow-hidden align-bottom leading-[1.15]"
            >
              <span
                data-digit-strip
                data-target={char}
                className="flex flex-col will-change-transform"
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                  <span key={d} className="block h-[1.15em] leading-[1.15]">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
        {suffix ? <span className="ml-0.5 text-[0.55em] font-sans font-semibold tracking-wider uppercase opacity-80">{suffix}</span> : null}
      </span>
    </span>
  );
}
