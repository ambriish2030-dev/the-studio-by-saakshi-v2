import { useState } from 'react';
import { ChevronDown, Expand } from 'lucide-react';
import FoldText from '../components/reactbits/FoldText';
import MagnetElement from '../components/motion/MagnetElement';
import BendingImage from '../components/motion/BendingImage';
import DragLiftDeck from '../components/motion/DragLiftDeck';
import GalleryLightbox from '../components/GalleryLightbox';
import { FAQS, GALLERY_ITEMS } from '../data/salonData';

const CATEGORIES = [
  'All',
  'Salon Interiors',
  'Hair & Colour',
  'Bridal & Makeup',
  'Nail Art',
  'Skincare & Spa',
  'Men’s Grooming',
  'Exterior & Studio',
];

export default function GalleryFaqsPage({ onLightboxChange }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const openViewer = (idx) => {
    setLightboxIndex(idx);
    onLightboxChange?.(true);
  };

  const closeViewer = () => {
    setLightboxIndex(null);
    onLightboxChange?.(false);
  };

  return (
    <div className="bg-[#F2F4F1] text-[#1C1D20] pt-28 sm:pt-36 pb-20">
      <div className="studio-container">
        {/* Header + Interactive Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-6">
            <p className="eyebrow-label text-[#5B5E66] mb-3">Portfolio &amp; Studio FAQs</p>
            <h1 className="mb-5">
              <FoldText
                text={'Gallery &\nQuestions'}
                foldStyle="paper"
                splitBy="word"
                hinge="top"
                trigger="mount"
                stagger={0.055}
                fontSize="clamp(2.6rem, 5.4vw, 4.7rem)"
                fontWeight={700}
                className="font-editorial leading-[0.96]"
              />
            </h1>
            <p className="text-sm sm:text-base text-[#5B5E66] leading-relaxed max-w-xl">
              Explore our sunlit Mall Road studio interior, signature hair artistry, bridal and
              evening glam, nail sculpting, facial care, and men’s grooming—plus quick answers to
              common appointment questions.
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <DragLiftDeck items={GALLERY_ITEMS} />
          </div>
        </div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter gallery images"
          className="flex flex-wrap gap-2 pb-8 mb-10 border-b border-[#1C1D20]/12"
        >
          {CATEGORIES.map((cat) => (
            <MagnetElement key={cat} strength={0.16}>
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1C1D20] text-[#FFC928]'
                    : 'bg-white text-[#1C1D20] border border-[#1C1D20]/15 hover:bg-[#1C1D20]/5'
                }`}
              >
                {cat}
              </button>
            </MagnetElement>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {filteredItems.map((item, idx) => (
            <article key={item.id} className="group flex flex-col">
              <div className="relative">
                <BendingImage
                  src={item.image}
                  alt={item.title}
                  aspectClass={item.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'}
                  clipMode="inset"
                  bendIntensity={6}
                  onClick={() => openViewer(idx)}
                />
                <button
                  type="button"
                  onClick={() => openViewer(idx)}
                  aria-label={`Open full view of ${item.title}`}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#1C1D20]/75 text-[#F2F4F1] backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <span className="eyebrow-label text-[10px] text-[#5B5E66]">
                    {item.category}
                  </span>
                  <h2 className="font-editorial text-xl font-semibold text-[#1C1D20] mt-0.5">
                    {item.title}
                  </h2>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* FAQs Section */}
        <section
          id="faqs"
          className="rounded-[28px] bg-white border border-[#1C1D20]/10 p-6 sm:p-10 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="eyebrow-label text-[#5B5E66] mb-3">Helpful Details</p>
              <h2 className="font-editorial text-4xl font-semibold leading-tight mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-[#5B5E66] leading-relaxed">
                Everything you need to know before walking into 76, Mall Road, Middle Bazar, near
                Shiv Mandir.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#1C1D20]/12">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-editorial text-xl sm:text-2xl font-medium text-[#1C1D20] group-hover:text-[#5B5E66] transition-colors">
                        {faq.q}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isOpen
                            ? 'bg-[#FFC928] text-[#1C1D20] rotate-180'
                            : 'bg-[#F2F4F1] text-[#1C1D20]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <p className="mt-3 text-sm sm:text-base text-[#5B5E66] leading-relaxed pr-10">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={closeViewer}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
