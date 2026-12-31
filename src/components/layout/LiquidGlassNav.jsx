import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { BrandWordmark } from '../BrandMark';
import MagnetElement from '../motion/MagnetElement';
import { NAV_LINKS, STUDIO_INFO, getWhatsAppUrl } from '../../data/salonData';

export default function LiquidGlassNav({ darkAtmosphere = false, onOpenDrawerChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    onOpenDrawerChange?.(mobileOpen);
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onOpenDrawerChange]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
        <div className="studio-container pt-3 sm:pt-4">
          <nav
            aria-label="Primary Navigation"
            className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-4 rounded-full px-3 sm:px-6 py-2 transition-all duration-300 ${
              darkAtmosphere ? 'liquid-glass-dark text-[#F2F4F1]' : 'liquid-glass text-[#1C1D20]'
            } ${scrolled ? 'shadow-lg' : ''}`}
          >
            <Link
              to="/"
              aria-label="The Studio by Saakshi Home"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] rounded-full pr-1 min-w-0"
            >
              <BrandWordmark theme={darkAtmosphere ? 'light' : 'dark'} compact={scrolled} />
            </Link>

            <ul className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors whitespace-nowrap ${
                        isActive
                          ? darkAtmosphere
                            ? 'bg-[#F2F4F1]/14 text-[#FFC928]'
                            : 'bg-[#1C1D20] text-[#F2F4F1]'
                          : darkAtmosphere
                          ? 'text-[#F2F4F1]/85 hover:text-[#FFC928] hover:bg-[#F2F4F1]/8'
                          : 'text-[#1C1D20]/80 hover:text-[#1C1D20] hover:bg-[#1C1D20]/6'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href={STUDIO_INFO.primaryPhoneHref}
                aria-label={`Call ${STUDIO_INFO.primaryPhone}`}
                className={`hidden md:inline-flex items-center gap-1.5 text-[11px] font-mono-tech font-medium px-3 py-2 rounded-full transition-colors ${
                  darkAtmosphere
                    ? 'text-[#F2F4F1]/80 hover:text-[#FFC928]'
                    : 'text-[#1C1D20]/75 hover:text-[#1C1D20]'
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{STUDIO_INFO.primaryPhone}</span>
              </a>

              <MagnetElement strength={0.22} className={mobileOpen ? 'hidden lg:inline-block' : ''}>
                <Link
                  to="/contact#enquiry"
                  className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#FFC928] text-[#1C1D20] px-3 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] hover:bg-[#ffd552] transition-colors shadow-sm whitespace-nowrap"
                >
                  <span className="sm:hidden">Book</span>
                  <span className="hidden sm:inline">Book Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </MagnetElement>

              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className={`lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  darkAtmosphere
                    ? 'bg-[#F2F4F1]/10 text-[#F2F4F1] hover:bg-[#F2F4F1]/20'
                    : 'bg-[#1C1D20]/8 text-[#1C1D20] hover:bg-[#1C1D20]/15'
                }`}
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 lg:hidden bg-[#1C1D20]/96 backdrop-blur-xl text-[#F2F4F1] flex flex-col justify-between px-6 pt-28 pb-8 overflow-y-auto"
        >
          <ul className="space-y-2">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-baseline justify-between py-3.5 border-b border-[#F2F4F1]/12 transition-colors ${
                      isActive ? 'text-[#FFC928]' : 'text-[#F2F4F1] hover:text-[#FFC928]'
                    }`
                  }
                >
                  <span className="font-editorial text-3xl font-medium">{item.label}</span>
                  <span className="font-mono-tech text-xs opacity-60">0{idx + 1}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="pt-8 space-y-4">
            <div>
              <p className="eyebrow-label text-[#FFC928] mb-1.5">Mall Road Studio</p>
              <p className="text-sm text-[#A8ACB4] leading-relaxed">
                {STUDIO_INFO.fullAddress}
                <br />
                Landmark: {STUDIO_INFO.landmark}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={STUDIO_INFO.primaryPhoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#F2F4F1]/25 px-4 py-2.5 text-xs font-mono-tech text-[#F2F4F1]"
              >
                <Phone className="w-3.5 h-3.5 text-[#FFC928]" />
                {STUDIO_INFO.primaryPhone}
              </a>
              <a
                href={getWhatsAppUrl('an appointment')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] text-[#1C1D20] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em]"
              >
                WhatsApp Studio <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
