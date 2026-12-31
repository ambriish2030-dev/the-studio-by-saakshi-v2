import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GalleryLightbox({ items, activeIndex, onClose, onChangeIndex }) {
  const isOpen = activeIndex !== null && items[activeIndex];

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[90] bg-[#1C1D20]/94 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 text-[#F2F4F1]"
    >
      <div className="flex items-center justify-between gap-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <span className="eyebrow-label bg-[#FFC928] text-[#1C1D20] px-3 py-1 rounded-full text-[10px]">
            {item.category}
          </span>
          <span className="font-mono-tech text-xs text-[#A8ACB4]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="w-10 h-10 rounded-full bg-[#F2F4F1]/10 hover:bg-[#FFC928] hover:text-[#1C1D20] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
          className="hidden sm:flex w-11 h-11 rounded-full border border-[#F2F4F1]/20 items-center justify-center hover:bg-[#F2F4F1] hover:text-[#1C1D20] transition-colors mr-4 shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <img
          src={item.image}
          alt={item.title}
          className="max-h-[72vh] max-w-full rounded-2xl object-contain shadow-2xl"
        />

        <button
          type="button"
          aria-label="Next image"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          className="hidden sm:flex w-11 h-11 rounded-full border border-[#F2F4F1]/20 items-center justify-center hover:bg-[#F2F4F1] hover:text-[#1C1D20] transition-colors ml-4 shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#F2F4F1]/12 pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-editorial text-2xl font-medium text-[#F2F4F1]">{item.title}</h3>
          <p className="text-sm text-[#A8ACB4] mt-0.5">{item.caption}</p>
        </div>

        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            className="px-4 py-2 rounded-full border border-[#F2F4F1]/20 text-xs font-semibold"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            className="px-4 py-2 rounded-full bg-[#FFC928] text-[#1C1D20] text-xs font-semibold"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
