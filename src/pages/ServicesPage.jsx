import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import FoldText from '../components/reactbits/FoldText';
import Silk from '../components/reactbits/Silk';
import MagnetElement from '../components/motion/MagnetElement';
import BendingImage from '../components/motion/BendingImage';
import { FadeSweepSection, DiagonalClipReveal } from '../components/motion/ScrollRevealGroup';
import { SERVICE_CATEGORIES, STUDIO_INFO, getWhatsAppUrl } from '../data/salonData';

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [hash]);

  const visibleCategories =
    activeFilter === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <div className="bg-[#F2F4F1] text-[#1C1D20] pt-28 sm:pt-36 pb-20">
      <div className="studio-container">
        {/* Page Title */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="eyebrow-label text-[#5B5E66] mb-3">Complete Salon Menu</p>
          <h1 className="mb-5">
            <FoldText
              text={'Services &\nStudio Rituals'}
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
          <p className="text-sm sm:text-base text-[#5B5E66] leading-relaxed">
            Tailored unisex hair design, dimensional colouring, bridal &amp; occasion makeup,
            restorative skincare, nail artistry, and men’s grooming—crafted daily between{' '}
            <span className="font-mono-tech text-[#1C1D20]">10:30 AM – 8:00 PM</span>. Reach out
            for personalized treatment consultations and custom package estimates.
          </p>
        </div>

        {/* Magnetic Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter service categories"
          className="flex flex-wrap gap-2.5 pb-10 mb-12 border-b border-[#1C1D20]/12"
        >
          <MagnetElement strength={0.18}>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#1C1D20] text-[#FFC928]'
                  : 'bg-white text-[#1C1D20] border border-[#1C1D20]/15 hover:bg-[#1C1D20]/5'
              }`}
            >
              All Services ({SERVICE_CATEGORIES.length})
            </button>
          </MagnetElement>

          {SERVICE_CATEGORIES.map((cat) => (
            <MagnetElement key={cat.id} strength={0.18}>
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  activeFilter === cat.id
                    ? 'bg-[#1C1D20] text-[#FFC928]'
                    : 'bg-white text-[#1C1D20] border border-[#1C1D20]/15 hover:bg-[#1C1D20]/5'
                }`}
              >
                {cat.title}
              </button>
            </MagnetElement>
          ))}
        </div>

        {/* Service Category Sections */}
        <div className="space-y-16 sm:space-y-24">
          {visibleCategories.map((cat, idx) => {
            if (cat.featuredDark) {
              return (
                <section
                  id={cat.id}
                  key={cat.id}
                  className="relative rounded-[28px] overflow-hidden bg-[#1C1D20] text-[#F2F4F1] p-6 sm:p-10 lg:p-14 scroll-mt-28"
                >
                  <div className="absolute inset-0 z-0 opacity-75">
                    <Silk
                      color="#1C1D20"
                      sheenColor="#FFC928"
                      speed={3.2}
                      scale={1.1}
                      depth={0.62}
                      sheen={0.5}
                      glow={0.3}
                      fade={0.2}
                    />
                  </div>

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-5">
                      <span className="eyebrow-label inline-flex items-center gap-1.5 text-[#FFC928] mb-3">
                        <Sparkles className="w-3.5 h-3.5" /> {cat.badge}
                      </span>
                      <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-tight mb-3">
                        {cat.title}
                      </h2>
                      <p className="text-sm text-[#D6D8DC] mb-6">{cat.subtitle}</p>

                      <DiagonalClipReveal className="rounded-2xl overflow-hidden shadow-2xl mb-6">
                        <img
                          src={cat.image}
                          alt={cat.title}
                          className="w-full aspect-[4/3] object-cover"
                        />
                      </DiagonalClipReveal>

                      <a
                        href={getWhatsAppUrl(cat.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] text-[#1C1D20] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#ffd552] transition-colors"
                      >
                        Book Bridal Consultation <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>

                    <FadeSweepSection className="lg:col-span-7 divide-y divide-[#F2F4F1]/14">
                      {cat.items.map((item) => (
                        <div key={item.name} className="fade-sweep-item py-5 first:pt-0 last:pb-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                            <h3 className="font-editorial text-2xl font-medium text-[#F2F4F1]">
                              {item.name}
                            </h3>
                            <Link
                              to={`/contact?service=${encodeURIComponent(item.name)}#enquiry`}
                              className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFC928] hover:underline"
                            >
                              Enquire &rarr;
                            </Link>
                          </div>
                          <p className="text-sm text-[#A8ACB4] leading-relaxed">{item.detail}</p>
                        </div>
                      ))}
                    </FadeSweepSection>
                  </div>
                </section>
              );
            }

            return (
              <section
                id={cat.id}
                key={cat.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-28 pb-12 border-b border-[#1C1D20]/10 last:border-b-0"
              >
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <p className="eyebrow-label text-[#5B5E66] mb-2">{cat.badge}</p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight mb-2">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-[#5B5E66] mb-6">{cat.subtitle}</p>

                  <BendingImage
                    src={cat.image}
                    alt={cat.title}
                    aspectClass="aspect-[4/3]"
                    clipMode="inset"
                    bendIntensity={5}
                  />
                </div>

                <FadeSweepSection
                  className={`lg:col-span-7 bg-white rounded-[24px] p-6 sm:p-8 border border-[#1C1D20]/10 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="divide-y divide-[#1C1D20]/10">
                    {cat.items.map((item) => (
                      <div key={item.name} className="fade-sweep-item py-5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                          <h3 className="font-editorial text-2xl font-semibold text-[#1C1D20]">
                            {item.name}
                          </h3>
                          <a
                            href={getWhatsAppUrl(item.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1C1D20] hover:text-[#5B5E66]"
                          >
                            Book / Enquire <ArrowUpRight className="w-3.5 h-3.5 text-[#FFC928]" />
                          </a>
                        </div>
                        <p className="text-sm text-[#5B5E66] leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </FadeSweepSection>
              </section>
            );
          })}
        </div>

        {/* Bottom Direct Studio CTA */}
        <div className="mt-16 rounded-[24px] bg-[#1C1D20] text-[#F2F4F1] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="eyebrow-label text-[#FFC928] mb-2">Custom Packages &amp; Quotes</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold">
              Need help selecting the right ritual?
            </h2>
            <p className="text-sm text-[#A8ACB4] mt-2 max-w-xl">
              Call {STUDIO_INFO.primaryPhone} or {STUDIO_INFO.secondaryPhone}, or visit us at 76,
              Mall Road, Middle Bazar for an in-person hair, skin, or bridal trial consultation.
            </p>
          </div>
          <Link
            to="/contact#enquiry"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#FFC928] text-[#1C1D20] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#ffd552] transition-colors"
          >
            Request Appointment <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
