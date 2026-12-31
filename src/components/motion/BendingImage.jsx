import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BendingImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  clipMode = 'inset', // 'inset' | 'diagonal' | 'none'
  bendIntensity = 6,
  onClick,
}) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;

    const ctx = gsap.context(() => {
      if (!reduce && clipMode !== 'none') {
        const fromClip =
          clipMode === 'diagonal'
            ? 'polygon(0 0, 0 0, 0 100%, 0 100%)'
            : 'inset(12% 0% 12% 0% round 16px)';
        const toClip =
          clipMode === 'diagonal'
            ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
            : 'inset(0% 0% 0% 0% round 16px)';

        gsap.fromTo(
          wrap,
          { clipPath: fromClip },
          {
            clipPath: toClip,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, wrapRef);

    if (reduce || coarse) {
      return () => ctx.revert();
    }

    const rxTo = gsap.quickTo(inner, 'rotateX', { duration: 0.45, ease: 'power3.out' });
    const ryTo = gsap.quickTo(inner, 'rotateY', { duration: 0.45, ease: 'power3.out' });
    const skewTo = gsap.quickTo(inner, 'skewY', { duration: 0.45, ease: 'power3.out' });
    const scaleTo = gsap.quickTo(inner, 'scale', { duration: 0.45, ease: 'power3.out' });

    const handleMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      ryTo(nx * bendIntensity * 1.4);
      rxTo(-ny * bendIntensity * 1.2);
      skewTo(nx * (bendIntensity * 0.28));
      scaleTo(1.03);
    };

    const handleLeave = () => {
      rxTo(0);
      ryTo(0);
      skewTo(0);
      scaleTo(1);
    };

    wrap.addEventListener('pointermove', handleMove);
    wrap.addEventListener('pointerleave', handleLeave);

    return () => {
      ctx.revert();
      wrap.removeEventListener('pointermove', handleMove);
      wrap.removeEventListener('pointerleave', handleLeave);
    };
  }, [clipMode, bendIntensity]);

  return (
    <div
      ref={wrapRef}
      onClick={onClick}
      style={{ perspective: '900px' }}
      className={`clip-reveal-media relative overflow-hidden rounded-2xl bg-[#E6E9E3] ${aspectClass} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`.trim()}
    >
      <div ref={innerRef} className="bending-card-inner w-full h-full will-change-transform">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-500 ${imgClassName}`.trim()}
        />
      </div>
    </div>
  );
}
