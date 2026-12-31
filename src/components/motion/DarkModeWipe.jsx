import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function DarkModeWipe({
  children,
  className = '',
  id,
  activeDark = true,
}) {
  const sectionRef = useRef(null);
  const veilRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const veil = veilRef.current;
    if (!section || !veil) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      veil.style.clipPath = activeDark
        ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
        : 'polygon(0 0, 0 0, 0 100%, 0 100%)';
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        veil,
        {
          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
        },
        {
          clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 1.05,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeDark]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative overflow-hidden ${
        activeDark ? 'bg-[#F2F4F1] text-[#F2F4F1]' : 'bg-[#F2F4F1] text-[#1C1D20]'
      } ${className}`.trim()}
    >
      <div
        ref={veilRef}
        aria-hidden="true"
        className={`absolute inset-0 z-0 transition-colors duration-500 ${
          activeDark ? 'bg-[#1C1D20]' : 'bg-[#F2F4F1]'
        }`}
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
