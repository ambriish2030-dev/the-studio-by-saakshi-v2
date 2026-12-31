import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import FoldText from '../components/reactbits/FoldText';
import HoldButton from '../components/reactbits/HoldButton';
import BendingImage from '../components/motion/BendingImage';
import MagnetElement from '../components/motion/MagnetElement';
import { STUDIO_INFO, getWhatsAppUrl } from '../data/salonData';

const SERVICE_OPTIONS = [
  'Haircuts & Hairstyling',
  'Hair Colouring & Treatments',
  'Bridal Makeup',
  'Engagement & Party Makeup',
  'Facial & Skincare Treatments',
  'Nail Art, Manicure & Pedicure',
  'Men’s Grooming & Beard Styling',
  'General Salon Consultation',
];

export default function ContactPage() {
  const { search } = useLocation();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: SERVICE_OPTIONS[0],
    preferredDate: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(search);
    const svc = params.get('service');
    if (svc) {
      const match = SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(svc.toLowerCase())
      );
      setForm((prev) => ({ ...prev, service: match || svc }));
    }
  }, [search]);

  const handleSubmit = () => {
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number so our studio desk can reach you.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappSummaryHref = () => {
    const msg = `Hello The Studio by Saakshi, I would like to enquire for ${form.service}. Name: ${
      form.name || 'Guest'
    }, Phone: ${form.phone || 'Provided'}, Preferred Date: ${
      form.preferredDate || 'Flexible'
    }. Notes: ${form.notes || 'None'}`;
    return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="bg-[#F2F4F1] text-[#1C1D20] pt-28 sm:pt-36 pb-20">
      <div className="studio-container">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="eyebrow-label text-[#5B5E66] mb-3">Visit &amp; Appointments</p>
          <h1 className="mb-5">
            <FoldText
              text={'Connect With\nOur Shimla Desk'}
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
            Call us directly, start an instant WhatsApp conversation, or leave an appointment
            enquiry below. Open daily Monday through Sunday,{' '}
            <span className="font-mono-tech text-[#1C1D20]">10:30 AM – 8:00 PM</span>.
          </p>
        </div>

        {/* Contact Info Cards + Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[24px] bg-[#1C1D20] text-[#F2F4F1] p-7 sm:p-8">
              <p className="eyebrow-label text-[#FFC928] mb-5">Direct Numbers &amp; WhatsApp</p>

              <div className="space-y-4">
                <a
                  href={STUDIO_INFO.primaryPhoneHref}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#F2F4F1]/8 hover:bg-[#F2F4F1]/14 transition-colors"
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#A8ACB4] block">
                      Primary Mobile / Call
                    </span>
                    <span className="font-mono-tech text-lg font-medium text-[#F2F4F1]">
                      {STUDIO_INFO.primaryPhone}
                    </span>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#FFC928] text-[#1C1D20] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                </a>

                <a
                  href={STUDIO_INFO.secondaryPhoneHref}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#F2F4F1]/8 hover:bg-[#F2F4F1]/14 transition-colors"
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#A8ACB4] block">
                      Studio Landline
                    </span>
                    <span className="font-mono-tech text-lg font-medium text-[#F2F4F1]">
                      {STUDIO_INFO.secondaryPhone}
                    </span>
                  </div>
                  <span className="w-10 h-10 rounded-full border border-[#F2F4F1]/25 text-[#F2F4F1] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                </a>

                <MagnetElement strength={0.16} className="w-full">
                  <a
                    href={getWhatsAppUrl('booking a salon appointment')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFC928] text-[#1C1D20] font-semibold hover:bg-[#ffd552] transition-colors w-full"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-xs font-bold uppercase tracking-[0.14em]">
                        WhatsApp Appointment Desk
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </MagnetElement>
              </div>
            </div>

            <div className="rounded-[24px] bg-white border border-[#1C1D20]/10 p-7 sm:p-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#FFC928] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-[#1C1D20] mb-1">
                    Studio Address &amp; Landmark
                  </h2>
                  <p className="text-sm text-[#1C1D20] leading-relaxed">
                    76, Mall Road, Middle Bazar, Gunj Bazar,
                    <br />
                    Shimla, Himachal Pradesh – 171001
                  </p>
                  <p className="text-xs text-[#5B5E66] mt-1.5">
                    <strong>Landmark:</strong> Shiv Mandir, Middle Bazar
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#1C1D20]/10">
                <Clock className="w-5 h-5 text-[#FFC928] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-[#1C1D20] mb-1">
                    Operating Hours
                  </h2>
                  <p className="text-sm text-[#1C1D20]">Monday – Sunday</p>
                  <p className="font-mono-tech text-sm text-[#5B5E66]">10:30 AM – 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Appointment / Enquiry Form */}
          <div id="enquiry" className="lg:col-span-7 scroll-mt-28">
            <div className="rounded-[24px] bg-white border border-[#1C1D20]/10 p-7 sm:p-10 h-full">
              {submitted ? (
                <div className="flex flex-col justify-center h-full py-6">
                  <div className="w-12 h-12 rounded-full bg-[#FFC928] text-[#1C1D20] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold mb-3">
                    Enquiry Ready for Studio Confirmation
                  </h2>
                  <p className="text-sm text-[#5B5E66] leading-relaxed mb-6 max-w-lg">
                    Thank you, <strong>{form.name}</strong>. Your request for{' '}
                    <strong>{form.service}</strong> has been prepared. For the fastest slot
                    confirmation, send your request directly to our WhatsApp desk or call{' '}
                    <span className="font-mono-tech text-[#1C1D20]">
                      {STUDIO_INFO.primaryPhone}
                    </span>
                    .
                  </p>

                  <div className="rounded-2xl bg-[#F2F4F1] p-5 text-xs space-y-1.5 font-mono-tech mb-6">
                    <p>NAME: {form.name}</p>
                    <p>PHONE: {form.phone}</p>
                    <p>SERVICE: {form.service}</p>
                    <p>PREFERRED DATE: {form.preferredDate || 'Flexible'}</p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappSummaryHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] text-[#1C1D20] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em]"
                    >
                      Send via WhatsApp <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-[#1C1D20]/20 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] cursor-pointer hover:bg-[#F2F4F1]"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                  }}
                  className="space-y-5"
                >
                  <div>
                    <p className="eyebrow-label text-[#5B5E66] mb-1.5">Appointment Enquiry</p>
                    <h2 className="font-editorial text-3xl font-semibold">
                      Request a Salon or Bridal Slot
                    </h2>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl bg-[#FFC928]/25 border border-[#FFC928] px-4 py-3 text-xs font-medium text-[#1C1D20]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-[0.12em] mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-xl border border-[#1C1D20]/18 bg-[#F2F4F1]/60 px-4 py-3 text-sm focus:outline-none focus:border-[#1C1D20]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-[0.12em] mb-2"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+91 98..."
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-xl border border-[#1C1D20]/18 bg-[#F2F4F1]/60 px-4 py-3 text-sm focus:outline-none focus:border-[#1C1D20]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-bold uppercase tracking-[0.12em] mb-2"
                      >
                        Service Category
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-xl border border-[#1C1D20]/18 bg-[#F2F4F1]/60 px-4 py-3 text-sm focus:outline-none focus:border-[#1C1D20]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="block text-xs font-bold uppercase tracking-[0.12em] mb-2"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        className="w-full rounded-xl border border-[#1C1D20]/18 bg-[#F2F4F1]/60 px-4 py-3 text-sm focus:outline-none focus:border-[#1C1D20]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-xs font-bold uppercase tracking-[0.12em] mb-2"
                    >
                      Treatment Notes / Bridal Event Details
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      placeholder="Share preferred time between 10:30 AM – 8:00 PM, hair/skin goals, or wedding ceremony dates..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full rounded-xl border border-[#1C1D20]/18 bg-[#F2F4F1]/60 px-4 py-3 text-sm focus:outline-none focus:border-[#1C1D20] resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <HoldButton
                      holdTime={1150}
                      backgroundColor="#1C1D20"
                      fillColor="#FFC928"
                      textColor="#F2F4F1"
                      fillTextColor="#1C1D20"
                      size="lg"
                      radius={999}
                      doneLabel="Confirmed!"
                      onHold={handleSubmit}
                      onTap={handleSubmit}
                    >
                      Hold to Confirm Request (or Tap)
                    </HoldButton>
                    <span className="text-xs text-[#5B5E66]">
                      Zero spam — connects directly to our Shimla desk.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Map & Storefront Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-[24px] overflow-hidden border border-[#1C1D20]/12 bg-white min-h-[340px] flex flex-col">
            <iframe
              title="Map showing The Studio by Saakshi near Middle Bazar, Mall Road, Shimla"
              src={STUDIO_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 min-h-[320px] border-0"
            />
            <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 bg-white border-t border-[#1C1D20]/10">
              <span className="text-xs font-medium text-[#5B5E66]">
                76, Mall Road, Middle Bazar, Gunj Bazar, Shimla
              </span>
              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1C1D20] hover:underline"
              >
                Open in Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <BendingImage
              src="/images/storefront-shimla.jpg"
              alt="Exterior view of The Studio by Saakshi along Mall Road, Shimla"
              aspectClass="aspect-[4/3]"
              clipMode="inset"
              bendIntensity={4}
            />
            <div className="rounded-[20px] bg-white border border-[#1C1D20]/10 p-6">
              <p className="eyebrow-label text-[#5B5E66] mb-2">Verified Listings</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={STUDIO_INFO.profiles.google.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#F2F4F1] px-3.5 py-2 text-xs font-semibold hover:bg-[#FFC928] transition-colors"
                >
                  Google Business Profile
                </a>
                <a
                  href={STUDIO_INFO.profiles.justdial.searchHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#F2F4F1] px-3.5 py-2 text-xs font-semibold hover:bg-[#FFC928] transition-colors"
                >
                  Justdial Listing
                </a>
                <a
                  href={STUDIO_INFO.profiles.wedmegood.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#F2F4F1] px-3.5 py-2 text-xs font-semibold hover:bg-[#FFC928] transition-colors"
                >
                  WedMeGood Portfolio
                </a>
                <a
                  href={STUDIO_INFO.profiles.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#F2F4F1] px-3.5 py-2 text-xs font-semibold hover:bg-[#FFC928] transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
