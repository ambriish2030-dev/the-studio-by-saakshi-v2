import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Check, Sparkles, Sun, Moon } from 'lucide-react';
import FoldText from '../components/reactbits/FoldText';
import PixelCard from '../components/reactbits/PixelCard';
import HoldButton from '../components/reactbits/HoldButton';
import Silk from '../components/reactbits/Silk';
import MagnetElement from '../components/motion/MagnetElement';
import ScribbleReveal from '../components/motion/ScribbleReveal';
import NumberOdometer from '../components/motion/NumberOdometer';
import BendingImage from '../components/motion/BendingImage';
import DragLiftDeck from '../components/motion/DragLiftDeck';
import DarkModeWipe from '../components/motion/DarkModeWipe';
import { FadeSweepSection, DiagonalClipReveal } from '../components/motion/ScrollRevealGroup';
import {
  FEATURED_SERVICES,
  GALLERY_ITEMS,
  HERO_PILLARS,
  STUDIO_INFO,
  STUDIO_PULSE_METRICS,
  getWhatsAppUrl,
} from '../data/salonData';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const heroRef = useRef(null);
  const ridgeRef = useRef(null);
  const ensembleRef = useRef(null);
  const sunDiscRef = useRef(null);
  const [atelierDark, setAtelierDark] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      // Pour Scroll hero reveal sequence
      gsap.fromTo(
        sunDiscRef.current,
        { scale: 0.55, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.05, ease: 'power3.out', delay: 0.1 }
      );

      gsap.fromTo(
        ensembleRef.current,
        { y: 42, opacity: 0, clipPath: 'inset(14% 0% 0% 0%)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power3.out',
          delay: 0.25,
        }
      );

      // Subtle scroll-linked parallax ("Pour Scroll")
      gsap.to(ridgeRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* 1. HERO SECTION — Editorial Split + Sunshine Seal + Shimla Ridge + Ensemble */}
      <section
        ref={heroRef}
        className="relative bg-[#F2F4F1] text-[#1C1D20] pt-28 sm:pt-32 lg:pt-36 overflow-hidden border-b border-[#1C1D20]/10"
      >
        {/* Atmospheric Shimla Ink-Wash Ridge */}
        <div
          ref={ridgeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] sm:h-[65%] z-0 opacity-75"
        >
          <img
            src="/images/hero-shimla-ridge.jpg"
            alt=""
            className="w-full h-full object-cover object-bottom mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F2F4F1] via-[#F2F4F1]/30 to-transparent" />
        </div>

        <div className="studio-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Left/Center Typographic Crest Lockup */}
            <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-10">
              <div className="relative inline-block">
                <div
                  ref={sunDiscRef}
                  aria-hidden="true"
                  className="w-40 h-40 sm:w-52 sm:h-52 rounded-full bg-[#FFC928] absolute -top-6 sm:-top-8 left-4 sm:left-8 z-0"
                />
                <div className="relative z-10 pt-2">
                  <p className="eyebrow-label text-[#1C1D20]/75 mb-3">
                    76, Mall Road · Middle Bazar, Shimla
                  </p>
                  <h1 className="leading-[0.94]">
                    <FoldText
                      text={'THE STUDIO\nBY SAAKSHI'}
                      foldStyle="paper"
                      splitBy="char"
                      hinge="top"
                      trigger="mount"
                      hoverRefold
                      refoldRadius={130}
                      refoldAngle={36}
                      stagger={0.03}
                      fontSize="clamp(2.5rem, 6vw, 4.9rem)"
                      fontWeight={700}
                      className="font-editorial uppercase text-[#1C1D20] tracking-[-0.03em]"
                    />
                  </h1>
                </div>
              </div>

              {/* Vertical Service Pillar Index */}
              <div className="relative z-10 sm:pl-4 sm:border-l border-[#1C1D20]/15">
                <p className="eyebrow-label text-[#5B5E66] mb-3 text-[10px]">Unisex Studio</p>
                <ul className="space-y-2">
                  {HERO_PILLARS.map((pillar) => (
                    <li key={pillar.label}>
                      <Link
                        to={pillar.to}
                        className="group inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#1C1D20] hover:text-[#5B5E66] transition-colors"
                      >
                        <span>{pillar.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#1C1D20]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Floating Consultation Hairline Cards */}
            <div className="lg:col-span-4 flex flex-col gap-3 sm:max-w-xs lg:ml-auto w-full relative z-10">
              <MagnetElement strength={0.18} className="w-full">
                <Link
                  to="/contact?service=Bridal%20Makeup#enquiry"
                  className="group flex items-center justify-between gap-4 rounded-lg border border-[#1C1D20]/25 bg-[#F2F4F1]/82 backdrop-blur-sm px-5 py-4 hover:bg-[#1C1D20] hover:text-[#F2F4F1] transition-colors"
                >
                  <div>
                    <span className="block text-sm font-bold tracking-[0.06em] uppercase">
                      Bridal
                    </span>
                    <span className="block text-[11px] tracking-[0.16em] uppercase opacity-75 mt-0.5">
                      Consultation
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              </MagnetElement>

              <MagnetElement strength={0.18} className="w-full">
                <Link
                  to="/services"
                  className="group flex items-center justify-between gap-4 rounded-lg border border-[#1C1D20]/25 bg-[#F2F4F1]/82 backdrop-blur-sm px-5 py-4 hover:bg-[#1C1D20] hover:text-[#F2F4F1] transition-colors"
                >
                  <div>
                    <span className="block text-sm font-bold tracking-[0.06em] uppercase">
                      Hair &amp; Grooming
                    </span>
                    <span className="block text-[11px] tracking-[0.16em] uppercase opacity-75 mt-0.5">
                      Service Menu
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              </MagnetElement>
            </div>
          </div>

          {/* Foreground Unisex Ensemble */}
          <div ref={ensembleRef} className="mt-8 sm:mt-10 relative z-10 flex justify-center">
            <img
              src="/images/hero-ensemble-cutout.png"
              alt="Unisex hairstyling, grooming, and beauty models for The Studio by Saakshi in Shimla"
              className="w-full max-w-[1080px] max-h-[430px] object-contain object-bottom drop-shadow-[0_18px_36px_rgba(28,29,32,0.12)]"
            />
          </div>
        </div>
      </section>

      {/* 2. FEATURED SERVICES — PixelCard Interactive Grid */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] text-[#1C1D20]">
        <div className="studio-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <p className="eyebrow-label text-[#5B5E66] mb-3">01 / Featured Services</p>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.04]">
                Crafted for <ScribbleReveal color="#FFC928">Shimla</ScribbleReveal>,
                <br />
                Tailored to You
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-sm sm:text-base text-[#5B5E66] leading-relaxed">
                From precision haircuts and vibrant colour work to calm facial rituals, bridal
                artistry, and nail sculpting—designed equally for women and men.
              </p>
              <Link
                to="/services"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1C1D20] border-b border-[#1C1D20] pb-1 hover:border-[#FFC928]"
              >
                Explore All Services <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {FEATURED_SERVICES.map((svc, idx) => {
              const isDarkCard = svc.theme === 'dark';
              return (
                <PixelCard
                  key={svc.id}
                  theme={isDarkCard ? 'dark' : 'light'}
                  colors={
                    isDarkCard
                      ? ['#F2F4F1', '#FFC928', '#FFE58F']
                      : ['#1C1D20', '#5B5E66', '#FFC928']
                  }
                  glowColor="#FFC928"
                  shape="diamond"
                  gap={7}
                  pixelSize={2.4}
                  speed={28}
                  opacity={0.3}
                  fade={0.62}
                  introDelay={idx * 90}
                  radius={24}
                  className="pixel-card--fluid min-h-[430px]"
                >
                  <Link
                    to={svc.to}
                    className={`flex flex-col justify-between h-full w-full p-6 text-left group ${
                      isDarkCard ? 'text-[#F2F4F1]' : 'text-[#1C1D20]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`font-mono-tech text-[11px] uppercase tracking-[0.14em] ${
                            isDarkCard ? 'text-[#FFC928]' : 'text-[#5B5E66]'
                          }`}
                        >
                          {svc.eyebrow}
                        </span>
                        <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>

                      <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-[#E6E9E3]">
                        <img
                          src={svc.image}
                          alt={svc.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>

                      <h3 className="font-editorial text-2xl font-semibold leading-tight mb-2">
                        {svc.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-[13px] leading-relaxed mb-4 ${
                          isDarkCard ? 'text-[#A8ACB4]' : 'text-[#5B5E66]'
                        }`}
                      >
                        {svc.summary}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-1.5 pt-3 border-t border-current/10">
                      {svc.highlights.map((tag) => (
                        <li
                          key={tag}
                          className={`text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full ${
                            isDarkCard
                              ? 'bg-[#F2F4F1]/10 text-[#F2F4F1]'
                              : 'bg-[#F2F4F1] text-[#1C1D20]'
                          }`}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </PixelCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DARK MODE WIPE — Bridal Atelier with WebGL2 Silk & HoldButton */}
      <DarkModeWipe activeDark={atelierDark} className="py-24 sm:py-32">
        {atelierDark && (
          <div className="absolute inset-0 z-[1] pointer-events-auto opacity-85">
            <Silk
              color="#1C1D20"
              sheenColor="#FFC928"
              speed={3.6}
              scale={1.15}
              depth={0.68}
              sheen={0.55}
              glow={0.32}
              noiseIntensity={1.1}
              fade={0.25}
              mouseInteraction
              clickRipple
            />
          </div>
        )}

        <div className="studio-container relative z-10">
          {/* Interactive Dark Mode Wipe Contrast Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-current/15">
            <span className="eyebrow-label inline-flex items-center gap-2 text-[#FFC928]">
              <Sparkles className="w-3.5 h-3.5" />
              02 / Bridal &amp; Occasion Atelier
            </span>

            <button
              type="button"
              onClick={() => setAtelierDark((d) => !d)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                atelierDark
                  ? 'border-[#F2F4F1]/25 bg-[#1C1D20]/70 text-[#F2F4F1] hover:border-[#FFC928]'
                  : 'border-[#1C1D20]/20 bg-white text-[#1C1D20] hover:bg-[#1C1D20] hover:text-[#F2F4F1]'
              }`}
            >
              {atelierDark ? <Sun className="w-3.5 h-3.5 text-[#FFC928]" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{atelierDark ? 'Preview Daylight Contrast' : 'Restore Silk Dark Wipe'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <h2 className="mb-6">
                <FoldText
                  text={'Bridal &\nOccasion Glam'}
                  foldStyle="paper"
                  splitBy="word"
                  hinge="bottom"
                  trigger="scroll"
                  stagger={0.07}
                  fontSize="clamp(2.5rem, 5.2vw, 4.4rem)"
                  fontWeight={700}
                  className="font-editorial leading-[0.98]"
                />
              </h2>

              <p
                className={`text-base sm:text-lg leading-relaxed max-w-xl mb-8 ${
                  atelierDark ? 'text-[#D6D8DC]' : 'text-[#5B5E66]'
                }`}
              >
                From sunlit pahadi weddings and Haldi mornings to candlelit engagements on The
                Ridge, our bridal suite crafts luminous, skin-first makeup and traditional draping
                built to stay breathable all day.
              </p>

              <ul
                className={`grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-10 ${
                  atelierDark ? 'text-[#F2F4F1]/90' : 'text-[#1C1D20]'
                }`}
              >
                {[
                  'Pre-Bridal Skin & Glow Preparation',
                  'Custom HD & Airbrush-Finish Complexion',
                  'Engagement, Cocktail & Party Looks',
                  'Saree, Lehenga & Dupatta Draping',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-1 w-4 h-4 rounded-full bg-[#FFC928] text-[#1C1D20] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4">
                <HoldButton
                  holdTime={1300}
                  backgroundColor={atelierDark ? '#F2F4F1' : '#1C1D20'}
                  fillColor="#FFC928"
                  textColor={atelierDark ? '#1C1D20' : '#F2F4F1'}
                  fillTextColor="#1C1D20"
                  size="lg"
                  radius={999}
                  doneLabel="Opening WhatsApp..."
                  onHold={() => {
                    window.open(getWhatsAppUrl('a Bridal & Occasion Makeup Trial'), '_blank', 'noopener,noreferrer');
                  }}
                  onTap={() => navigate('/contact?service=Bridal%20Makeup#enquiry')}
                >
                  Hold for Bridal Trial (or Tap)
                </HoldButton>

                <Link
                  to="/services#bridal"
                  className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] px-4 py-3 rounded-full border transition-colors ${
                    atelierDark
                      ? 'border-[#F2F4F1]/25 text-[#F2F4F1] hover:border-[#FFC928] hover:text-[#FFC928]'
                      : 'border-[#1C1D20]/25 text-[#1C1D20] hover:bg-[#1C1D20] hover:text-[#F2F4F1]'
                  }`}
                >
                  View Bridal Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DiagonalClipReveal className="rounded-[24px] overflow-hidden shadow-2xl">
                <div className="relative aspect-[4/5] max-h-[560px] w-full">
                  <img
                    src="/images/bridal-party-glam.jpg"
                    alt="Signature party and bridal makeup look by The Studio by Saakshi Shimla"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#1C1D20]/90 via-[#1C1D20]/45 to-transparent text-[#F2F4F1]">
                    <span className="eyebrow-label text-[10px] text-[#FFC928]">
                      WedMeGood Portfolio &amp; Studio Trials
                    </span>
                    <p className="font-editorial text-2xl mt-1">
                      Luminous Twilight &amp; Bridal Glam
                    </p>
                  </div>
                </div>
              </DiagonalClipReveal>
            </div>
          </div>
        </div>
      </DarkModeWipe>

      {/* 4. ASYMMETRIC ABOUT SPLIT & 4-UP BENDING PORTFOLIO STRIP (Hiroshi Rhythm) */}
      <section className="py-20 sm:py-28 bg-[#F2F4F1] text-[#1C1D20]">
        <div className="studio-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 sm:mb-20">
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <p className="eyebrow-label text-[#5B5E66] mb-3">03 / The Mall Road Sanctuary</p>
                <h2 className="font-editorial text-5xl sm:text-6xl font-semibold tracking-tight leading-[0.95]">
                  About
                  <span className="block font-sans text-3xl sm:text-4xl font-bold uppercase tracking-[0.06em] mt-2">
                    The Studio
                  </span>
                </h2>

                <p className="mt-8 text-sm sm:text-base text-[#5B5E66] leading-relaxed">
                  Positioned along Shimla’s iconic promenade at 76, Mall Road, Middle Bazar—just
                  steps from Shiv Mandir—The Studio by Saakshi unites refined unisex hairstyling,
                  dimensional colour, calming skin care, nail artistry, and bespoke bridal makeup
                  under one sunlit roof.
                </p>
              </div>

              <div className="mt-10 pt-4 border-t border-[#1C1D20] flex items-center justify-between">
                <span className="font-mono-tech text-xs text-[#5B5E66]">
                  {STUDIO_INFO.hoursShort}
                </span>
                <MagnetElement strength={0.22}>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1C1D20] hover:text-[#5B5E66]"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </MagnetElement>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BendingImage
                src="/images/about-bw-portrait.jpg"
                alt="Editorial monochrome portrait showcasing hair movement at The Studio by Saakshi"
                aspectClass="aspect-[4/3]"
                clipMode="inset"
                bendIntensity={5}
              />
            </div>
          </div>

          {/* 4-Column Bento Lookbook Strip */}
          <FadeSweepSection className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_ITEMS.slice(0, 4).map((item) => (
              <Link key={item.id} to="/gallery" className="fade-sweep-item group block">
                <BendingImage
                  src={item.image}
                  alt={item.title}
                  aspectClass="aspect-[4/3]"
                  clipMode="none"
                  bendIntensity={7}
                />
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1C1D20] group-hover:underline">
                    {item.title}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#5B5E66]" />
                </div>
              </Link>
            ))}
          </FadeSweepSection>
        </div>
      </section>

      {/* 5. DRAG LIFT INTERACTIVE DECK & VERIFIED STUDIO PULSE ODOMETER */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] text-[#1C1D20] border-t border-[#1C1D20]/10">
        <div className="studio-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="eyebrow-label text-[#5B5E66] mb-3">04 / Studio Rhythm &amp; Lookbook</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05] mb-6">
                Open Every Day on
                <br />
                <ScribbleReveal color="#FFC928">Middle Bazar, Mall Road</ScribbleReveal>
              </h2>
              <p className="text-sm sm:text-base text-[#5B5E66] leading-relaxed mb-10 max-w-xl">
                Whether preparing for a Shimla wedding celebration or stepping in from The Ridge for
                a fresh cut, soothing facial, or spa pedicure, reach us directly by phone, WhatsApp,
                or walk in during daily studio hours.
              </p>

              {/* Verified Studio Metrics using NumberOdometer */}
              <div className="grid grid-cols-2 gap-6 sm:gap-8 py-6 border-y border-[#1C1D20]/12 mb-10">
                {STUDIO_PULSE_METRICS.map((m) => (
                  <div key={m.label}>
                    <div className="text-3xl sm:text-4xl font-semibold text-[#1C1D20]">
                      <NumberOdometer value={m.value} suffix={m.suffix} />
                    </div>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1C1D20]">
                      {m.label}
                    </p>
                    <p className="text-xs text-[#5B5E66] mt-0.5">{m.sub}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <MagnetElement strength={0.2}>
                  <Link
                    to="/contact#enquiry"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1C1D20] text-[#F2F4F1] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#FFC928] hover:text-[#1C1D20] transition-colors"
                  >
                    Book an Appointment <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </MagnetElement>
                <a
                  href={getWhatsAppUrl('booking a visit')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C1D20]/20 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#1C1D20] hover:border-[#1C1D20] transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-center">
              <DragLiftDeck
                items={[
                  GALLERY_ITEMS[0],
                  GALLERY_ITEMS[1],
                  GALLERY_ITEMS[3],
                  GALLERY_ITEMS[5],
                  GALLERY_ITEMS[7],
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
