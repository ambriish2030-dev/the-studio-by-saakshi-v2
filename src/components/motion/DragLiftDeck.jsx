import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Move } from 'lucide-react';

export default function DragLiftDeck({ items = [], theme = 'light' }) {
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [drag, setDrag] = useState({ active: false, x: 0, y: 0 });
  const startRef = useRef({ x: 0, y: 0, pointerId: null });

  if (!items.length) return null;

  const cycleNext = () => {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  };

  const cyclePrev = () => {
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    startRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    setDrag({ active: true, x: 0, y: 0 });
  };

  const onPointerMove = (e) => {
    if (!drag.active || e.pointerId !== startRef.current.pointerId) return;
    setDrag({
      active: true,
      x: e.clientX - startRef.current.x,
      y: (e.clientY - startRef.current.y) * 0.45,
    });
  };

  const endDrag = (e) => {
    if (!drag.active) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {}
    const threshold = 75;
    if (Math.abs(drag.x) > threshold) {
      cycleNext();
    }
    setDrag({ active: false, x: 0, y: 0 });
  };

  const isDark = theme === 'dark';

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-[360px] h-[440px] sm:h-[470px] select-none touch-none mx-auto">
        {order.slice(0, 4).reverse().map((itemIdx, stackPos, arr) => {
          const isTop = stackPos === arr.length - 1;
          const depth = arr.length - 1 - stackPos;
          const item = items[itemIdx];

          const restingRotate = depth === 0 ? 0 : depth % 2 === 1 ? -3.2 * depth : 2.8 * depth;
          const restingScale = 1 - depth * 0.045;
          const restingY = depth * 10;

          const activeTransform = isTop
            ? `translate3d(${drag.x}px, ${drag.y + (drag.active ? -10 : 0)}px, 0) rotate(${
                drag.x * 0.055
              }deg) scale(${drag.active ? 1.04 : 1})`
            : `translate3d(0, ${restingY}px, 0) rotate(${restingRotate}deg) scale(${restingScale})`;

          return (
            <div
              key={item.id}
              onPointerDown={isTop ? onPointerDown : undefined}
              onPointerMove={isTop ? onPointerMove : undefined}
              onPointerUp={isTop ? endDrag : undefined}
              onPointerCancel={isTop ? endDrag : undefined}
              style={{
                transform: activeTransform,
                zIndex: 10 + stackPos,
                transition:
                  isTop && drag.active
                    ? 'box-shadow 180ms ease'
                    : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease',
              }}
              className={`absolute inset-0 rounded-[24px] overflow-hidden border ${
                isDark ? 'bg-[#26282C] border-[#F2F4F1]/14' : 'bg-white border-[#1C1D20]/10'
              } ${
                isTop
                  ? drag.active
                    ? 'cursor-grabbing shadow-[0_36px_64px_-20px_rgba(0,0,0,0.45)]'
                    : 'cursor-grab shadow-[0_24px_48px_-24px_rgba(28,29,32,0.3)]'
                  : 'pointer-events-none shadow-md'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                draggable={false}
                className="w-full h-[76%] object-cover pointer-events-none"
              />
              <div
                className={`h-[24%] px-5 py-3.5 flex flex-col justify-center ${
                  isDark ? 'text-[#F2F4F1]' : 'text-[#1C1D20]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow-label text-[10px] text-[#FFC928] bg-[#1C1D20] px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                  {isTop && (
                    <span className="inline-flex items-center gap-1 text-[11px] opacity-65">
                      <Move className="w-3 h-3" /> Drag card
                    </span>
                  )}
                </div>
                <p className="mt-2 font-semibold text-sm sm:text-[15px] leading-snug line-clamp-1">
                  {item.title}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={cyclePrev}
          aria-label="Previous lookbook card"
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
            isDark
              ? 'border-[#F2F4F1]/20 text-[#F2F4F1] hover:border-[#FFC928] hover:text-[#FFC928]'
              : 'border-[#1C1D20]/15 text-[#1C1D20] hover:bg-[#1C1D20] hover:text-[#F2F4F1]'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className={`font-mono-tech text-xs ${isDark ? 'text-[#A8ACB4]' : 'text-[#5B5E66]'}`}>
          {String(order[0] + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={cycleNext}
          aria-label="Next lookbook card"
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
            isDark
              ? 'border-[#F2F4F1]/20 text-[#F2F4F1] hover:border-[#FFC928] hover:text-[#FFC928]'
              : 'border-[#1C1D20]/15 text-[#1C1D20] hover:bg-[#1C1D20] hover:text-[#F2F4F1]'
          }`}
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
