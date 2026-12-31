import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import FoldText from '../components/reactbits/FoldText';
import PixelCard from '../components/reactbits/PixelCard';
import BendingImage from '../components/motion/BendingImage';
import ScribbleReveal from '../components/motion/ScribbleReveal';
import MagnetElement from '../components/motion/MagnetElement';
import { FadeSweepSection, DiagonalClipReveal } from '../components/motion/ScrollRevealGroup';
import { STUDIO_INFO, TEAM_MEMBERS, getWhatsAppUrl } from '../data/salonData';

export default function AboutPage() {
  return (
    <div className="bg-[#F2F4F1] text-[#1C1D20] pt-28 sm:pt-36">
      {/* Intro Split */}
      <section className="pb-16 sm:pb-24">
        <div className="studio-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="eyebrow-label text-[#5B5E66] mb-3">01 / Our Story &amp; Sanctuary</p>
              <h1 className="mb-6">
                <FoldText
                  text={'Beauty Crafted\nin the Heart\nof Shimla'}
                  foldStyle="paper"
                  splitBy="word"
                  hinge="top"
                  trigger="mount"
                  stagger={0.055}
                  fontSize="clamp(2.5rem, 5.2vw, 4.5rem)"
                  fontWeight={700}
                  className="font-editorial leading-[0.98]"
                />
              </h1>

              <p className="text-base sm:text-lg text-[#1C1D20]/85 leading-relaxed mb-5">
                Welcome to <strong>The Studio by Saakshi</strong>—a refined unisex beauty salon and
                bridal makeup sanctuary situated at{' '}
                <ScribbleReveal color="#FFC928">76, Mall Road, Middle Bazar</ScribbleReveal>.
              </p>
              <p className="text-sm sm:text-base text-[#5B5E66] leading-relaxed mb-8">
                Designed around calm mountain daylight and meticulous personal attention, the
                studio welcomes local Shimla residents, brides preparing for mountain ceremonies,
                gentlemen seeking clean modern grooming, and travellers wishing to refresh between
                promenade walks near Shiv Mandir.
              </p>

              <div className="flex flex-wrap gap-3">
                <MagnetElement strength={0.2}>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1C1D20] text-[#F2F4F1] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#FFC928] hover:text-[#1C1D20] transition-colors"
                  >
                    Explore Services <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </MagnetElement>
                <a
                  href={getWhatsAppUrl('a studio consultation')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C1D20]/20 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] hover:border-[#1C1D20] transition-colors"
                >
                  Book via WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DiagonalClipReveal className="rounded-[24px] overflow-hidden shadow-xl">
                <img
                  src="/images/interior-main.jpg"
                  alt="Sunlit styling mirrors and chairs inside The Studio by Saakshi, Mall Road Shimla"
                  className="w-full aspect-[4/3] object-cover"
                />
              </DiagonalClipReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section — Inspired by Hiroshi Vertical Circular Portrait Cards */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-y border-[#1C1D20]/10">
        <div className="studio-container">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <p className="eyebrow-label text-[#5B5E66] mb-3">
              02 / Creative Direction &amp; Specialists
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight">
              Meet Our Studio Team
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5B5E66] leading-relaxed">
              Every appointment starts with an unhurried consultation—matching hair geometry, skin
              tone, and occasion styling to how you naturally live and celebrate.
            </p>
          </div>

          <FadeSweepSection className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <PixelCard
                key={member.id}
                theme="light"
                colors={['#1C1D20', '#5B5E66', '#FFC928']}
                glowColor="#FFC928"
                shape="circle"
                gap={8}
                pixelSize={2}
                speed={22}
                opacity={0.22}
                fade={0.7}
                introDelay={idx * 80}
                radius={24}
                className="pixel-card--fluid fade-sweep-item"
              >
                <article className="flex flex-col justify-between h-full w-full p-6 text-center">
                  <div>
                    {/* Circular Portrait Frame */}
                    <div className="relative mx-auto w-40 h-40 rounded-full overflow-hidden border-2 border-[#1C1D20]/10 bg-[#F2F4F1] mb-5">
                      <img
                        src={member.image}
                        alt={`${member.name} — ${member.role}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <p className="font-editorial italic text-base text-[#5B5E66]">
                      {member.archetype}
                    </p>
                    <h3 className="mt-1 text-base font-bold uppercase tracking-[0.12em] text-[#1C1D20]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-[#5B5E66] mt-0.5">{member.role}</p>

                    <p className="mt-4 text-xs sm:text-[13px] text-[#5B5E66] leading-relaxed text-left">
                      {member.bio}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-left text-xs text-[#1C1D20]/85 border-t border-[#1C1D20]/10 pt-4">
                      {member.specialties.map((spec) => (
                        <li key={spec} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FFC928] shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-3">
                    <Link
                      to={`/contact?service=${encodeURIComponent(member.specialties[0])}#enquiry`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1D20] text-[#F2F4F1] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] hover:bg-[#FFC928] hover:text-[#1C1D20] transition-colors"
                    >
                      Book Consultation
                    </Link>
                  </div>
                </article>
              </PixelCard>
            ))}
          </FadeSweepSection>
        </div>
      </section>

      {/* Space, Lounge & Mall Road Storefront */}
      <section className="py-20 sm:py-28 bg-[#F2F4F1]">
        <div className="studio-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <BendingImage
                src="/images/storefront-shimla.jpg"
                alt="Boutique storefront of The Studio by Saakshi on Mall Road, Shimla"
                aspectClass="aspect-[4/3]"
                clipMode="inset"
                bendIntensity={5}
              />
              <p className="text-xs font-mono-tech text-[#5B5E66]">
                EXTERIOR · 76, MALL ROAD, MIDDLE BAZAR, SHIMLA
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <BendingImage
                src="/images/interior-lounge.jpg"
                alt="Private skincare and spa lounge inside The Studio by Saakshi"
                aspectClass="aspect-[4/3]"
                clipMode="inset"
                bendIntensity={5}
              />
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#1C1D20]/10 mt-6">
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold mb-3">
                  Easy Access Near Shiv Mandir
                </h3>
                <p className="text-sm text-[#5B5E66] leading-relaxed mb-5">
                  Whether strolling along Mall Road or climbing up from Lower &amp; Middle Bazar,
                  look for our studio steps away from the well-known <strong>Shiv Mandir</strong>{' '}
                  landmark in Middle Bazar, Gunj Bazar.
                </p>
                <div className="flex flex-wrap gap-4 text-xs font-semibold">
                  <a
                    href={STUDIO_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#1C1D20] hover:text-[#5B5E66]"
                  >
                    <MapPin className="w-4 h-4 text-[#FFC928]" /> Open Directions
                  </a>
                  <a
                    href={STUDIO_INFO.primaryPhoneHref}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[#1C1D20] hover:text-[#5B5E66]"
                  >
                    <Phone className="w-3.5 h-3.5" /> {STUDIO_INFO.primaryPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
