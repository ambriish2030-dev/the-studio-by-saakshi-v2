import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function LogoCoverPreloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem('saakshi_preloader_seen');
  });

  const rootRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    sessionStorage.setItem('saakshi_preloader_seen', '1');
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete?.();
        },
      });

      tl.fromTo(
        badgeRef.current,
        { scale: 0.72, opacity: 0, rotate: -14 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.45, ease: 'power3.out' }
      )
        .fromTo(
          titleRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' },
          '-=0.2'
        )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: 'power2.inOut' },
          '-=0.25'
        )
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.65,
          ease: 'power4.inOut',
        });
    }, rootRef);

    return () => ctx.revert();
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading The Studio by Saakshi"
      onClick={() => setVisible(false)}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1C1D20] text-[#F2F4F1] cursor-pointer select-none px-6"
    >
      <div className="flex flex-col items-center text-center">
        <div ref={badgeRef} className="relative mb-6">
          <div className="w-20 h-20 rounded-full bg-[#FFC928] flex items-center justify-center shadow-[0_0_50px_rgba(255,201,40,0.28)]">
            <span className="font-editorial text-4xl font-semibold tracking-tight text-[#1C1D20]">
              TS
            </span>
          </div>
        </div>

        <div ref={titleRef}>
          <p className="eyebrow-label text-[#FFC928] mb-2">76, Mall Road · Shimla</p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F4F1]">
            The Studio by Saakshi
          </h2>
        </div>

        <div className="mt-8 w-44 h-[2px] bg-[#F2F4F1]/15 overflow-hidden rounded-full">
          <div ref={barRef} className="h-full w-full bg-[#FFC928] origin-left" />
        </div>
      </div>
    </div>
  );
}
