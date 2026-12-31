import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { BrandWordmark } from '../BrandMark';
import MagnetElement from '../motion/MagnetElement';
import { STUDIO_INFO, getWhatsAppUrl } from '../../data/salonData';

export default function Footer() {
  return (
    <footer className="bg-[#FFFFFF] text-[#1C1D20] border-t border-[#1C1D20]/10 pt-20 pb-12">
      <div className="studio-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-[#1C1D20]/10">
          {/* Col 1: Brand & Core Pillars */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-8">
            <div>
              <Link to="/" className="inline-block">
                <BrandWordmark theme="dark" />
              </Link>
              <p className="mt-4 text-sm text-[#5B5E66] leading-relaxed max-w-[260px]">
                Unisex beauty, precision hairstyling, bridal artistry, facial care &amp; nail
                studio in the heart of Shimla.
              </p>
            </div>

            <ul className="space-y-2.5 text-[11px] font-bold uppercase tracking-[0.16em]">
              <li>
                <Link to="/services#hair" className="hover:text-[#FFC928] transition-colors">
                  Hair &amp; Colour
                </Link>
              </li>
              <li>
                <Link to="/services#bridal" className="hover:text-[#FFC928] transition-colors">
                  Bridal &amp; Party Makeup
                </Link>
              </li>
              <li>
                <Link to="/services#skincare" className="hover:text-[#FFC928] transition-colors">
                  Facial &amp; Skincare
                </Link>
              </li>
              <li>
                <Link to="/services#nails" className="hover:text-[#FFC928] transition-colors">
                  Nails &amp; Grooming
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Get In Touch */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-label text-[#1C1D20] mb-5">Get In Touch</h3>
            <div className="space-y-2 font-mono-tech text-sm">
              <a
                href={STUDIO_INFO.primaryPhoneHref}
                className="inline-flex items-center gap-2 underline underline-offset-4 decoration-[#1C1D20]/30 hover:decoration-[#FFC928]"
              >
                <Phone className="w-3.5 h-3.5" />
                {STUDIO_INFO.primaryPhone}
              </a>
              <br />
              <a
                href={STUDIO_INFO.secondaryPhoneHref}
                className="inline-flex items-center gap-2 text-[#5B5E66] hover:text-[#1C1D20]"
              >
                Landline {STUDIO_INFO.secondaryPhone}
              </a>
            </div>

            <p className="mt-5 text-xs text-[#5B5E66] leading-relaxed">
              *Please share your name, desired service (hair, bridal, facial, or nails), and
              preferred date when messaging or calling.
            </p>
            <p className="mt-3 text-xs text-[#5B5E66] leading-relaxed">
              Instant consultations &amp; pre-bridal slot checks are available directly via
              WhatsApp.
            </p>

            <div className="mt-5">
              <a
                href={getWhatsAppUrl('a salon appointment')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1C1D20] border-b border-[#1C1D20] pb-0.5 hover:border-[#FFC928]"
              >
                Message on WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Col 3: Address & Landmark */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-label text-[#1C1D20] mb-5">Address</h3>
            <address className="not-italic text-sm text-[#1C1D20] leading-relaxed">
              76, Mall Road, Middle Bazar
              <br />
              Gunj Bazar, Shimla
              <br />
              Himachal Pradesh – 171001
            </address>

            <p className="mt-5 text-xs text-[#5B5E66] leading-relaxed">
              <strong className="text-[#1C1D20] font-semibold">Landmark:</strong> Shiv Mandir,
              Middle Bazar. Easily reachable on foot along Mall Road &amp; Middle Bazar promenade.
            </p>

            <a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1D20] hover:text-[#5B5E66]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#FFC928]" />
              <span>View on Google Maps</span>
            </a>
          </div>

          {/* Col 4: Opening Hours & Directory Presence */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-8">
            <div>
              <h3 className="eyebrow-label text-[#1C1D20] mb-5">Opening Hours</h3>
              <p className="text-sm font-medium text-[#1C1D20]">Monday – Sunday</p>
              <p className="font-mono-tech text-sm text-[#5B5E66] mt-1">10:30 AM – 8:00 PM</p>
              <p className="mt-4 text-xs text-[#5B5E66] leading-relaxed">
                Open every day including weekends. Prior booking advised for bridal &amp; occasion
                makeup.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MagnetElement strength={0.3}>
                <a
                  href={STUDIO_INFO.profiles.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-[#1C1D20]/15 flex items-center justify-center text-[#1C1D20] hover:bg-[#1C1D20] hover:text-[#FFC928] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </MagnetElement>
              <a
                href={STUDIO_INFO.profiles.google.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full bg-[#F2F4F1] text-[#1C1D20] hover:bg-[#FFC928] transition-colors"
              >
                Google
              </a>
              <a
                href={STUDIO_INFO.profiles.justdial.searchHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full bg-[#F2F4F1] text-[#1C1D20] hover:bg-[#FFC928] transition-colors"
              >
                Justdial
              </a>
              <a
                href={STUDIO_INFO.profiles.wedmegood.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full bg-[#F2F4F1] text-[#1C1D20] hover:bg-[#FFC928] transition-colors"
              >
                WedMeGood
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5B5E66]">
          <p>&copy; {new Date().getFullYear()} The Studio by Saakshi, Shimla. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/about" className="hover:text-[#1C1D20]">
              About
            </Link>
            <Link to="/services" className="hover:text-[#1C1D20]">
              Services
            </Link>
            <Link to="/gallery" className="hover:text-[#1C1D20]">
              Gallery &amp; FAQs
            </Link>
            <Link to="/contact" className="hover:text-[#1C1D20]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
