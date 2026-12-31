import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScribbleReveal({
  children,
  color = '#FFC928',
  className = '',
  strokeWidth = 3,
}) {
  const pathRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    const root = rootRef.current;
    if (!path || !root) return undefined;

    const length = path.getTotalLength();
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = '0';
      return undefined;
    }

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 86%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <span ref={rootRef} className={`relative inline-block ${className}`.trim()}>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 220 18"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 left-0 w-full h-3.5 z-0"
      >
        <path
          ref={pathRef}
          d="M3 12.5C44 5.5 112 3.5 217 9.5C164 11.2 98 13.8 24 15.2"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
