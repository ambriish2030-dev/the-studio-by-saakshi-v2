export const STUDIO_INFO = {
  name: 'The Studio by Saakshi',
  shortName: 'The Studio',
  subName: 'by Saakshi',
  category: 'Unisex Beauty Salon',
  addressLine1: '76, Mall Road, Middle Bazar',
  addressLine2: 'Gunj Bazar, Shimla, Himachal Pradesh – 171001',
  fullAddress: '76, Mall Road, Middle Bazar, Gunj Bazar, Shimla, Himachal Pradesh – 171001',
  landmark: 'Shiv Mandir, Middle Bazar',
  primaryPhone: '+91 98052 11122',
  primaryPhoneHref: 'tel:+919805211122',
  secondaryPhone: '0177-2810222',
  secondaryPhoneHref: 'tel:01772810222',
  whatsappNumber: '919805211122',
  hours: 'Monday – Sunday: 10:30 AM – 8:00 PM',
  hoursShort: 'Mon–Sun: 10:30 AM – 8:00 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Studio+by+Saakshi+76+Mall+Road+Middle+Bazar+Shimla+171001',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Middle+Bazar,+Mall+Road,+Shimla,+Himachal+Pradesh+171001&output=embed',
  profiles: {
    google: {
      label: 'Google Business Profile',
      status: 'Listed on Google Maps',
      href: 'https://www.google.com/maps/search/?api=1&query=The+Studio+by+Saakshi+76+Mall+Road+Middle+Bazar+Shimla+171001',
    },
    justdial: {
      label: 'Justdial',
      status: 'Verified Local Listing',
      href: 'https://www.justdial.com/Shimla/The-Studio-By-Saakshi/nct-11386320',
      searchHref: 'https://www.google.com/search?q=The+Studio+by+Saakshi+Shimla+Justdial',
    },
    wedmegood: {
      label: 'WedMeGood',
      status: 'Bridal Portfolio Available',
      href: 'https://www.google.com/search?q=The+Studio+by+Saakshi+Shimla+WedMeGood',
    },
    instagram: {
      label: 'Instagram',
      handle: '@thestudiobysaakshi',
      href: 'https://www.instagram.com/thestudiobysaakshi/',
    },
  },
};

export function getWhatsAppUrl(topic = 'General Appointment Enquiry') {
  const text = `Hello The Studio by Saakshi, I would like to enquire about ${topic} at your 76 Mall Road, Shimla studio.`;
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery & FAQs', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_PILLARS = [
  { label: 'Haircuts & Colour', to: '/services#hair' },
  { label: 'Bridal & Party Makeup', to: '/services#bridal' },
  { label: 'Facial & Skincare', to: '/services#skincare' },
  { label: 'Nail Art & Grooming', to: '/services#nails' },
];

export const FEATURED_SERVICES = [
  {
    id: 'hair',
    eyebrow: '01 / Hair Architecture',
    title: 'Haircuts, Styling & Colour',
    summary:
      'Tailored cuts, luminous dimensional colour, and restorative treatments engineered for mountain climate resilience.',
    highlights: ['Precision Cuts', 'Balayage & Gloss', 'Keratin & Hair Spa'],
    image: '/images/hair-colour-balayage.jpg',
    to: '/services#hair',
    theme: 'light',
  },
  {
    id: 'bridal',
    eyebrow: '02 / Occasion Artistry',
    title: 'Bridal & Party Makeup',
    summary:
      'Skin-first editorial bridal glam, engagement styling, and pre-bridal preparation built for daylight and evening flash.',
    highlights: ['Bridal Atelier', 'Engagement Glam', 'Draping & Hair'],
    image: '/images/bridal-party-glam.jpg',
    to: '/services#bridal',
    theme: 'dark',
  },
  {
    id: 'skincare',
    eyebrow: '03 / Dermal Rituals',
    title: 'Facial & Skincare Care',
    summary:
      'Restorative hydration facials, gentle lymphatic sculpting, and barrier-repair rituals calibrated for Shimla weather.',
    highlights: ['Hydra & Glow Facials', 'Gua Sha Rituals', 'De-Tan & Brightening'],
    image: '/images/skincare-facial.jpg',
    to: '/services#skincare',
    theme: 'light',
  },
  {
    id: 'nails',
    eyebrow: '04 / Finishing & Unisex',
    title: 'Nails, Mani-Pedi & Grooming',
    summary:
      'Bespoke gel nail art, luxury manicure-pedicure care, and refined men’s haircuts, beard design, and grooming.',
    highlights: ['Bespoke Nail Art', 'Spa Mani & Pedi', 'Men’s Grooming'],
    image: '/images/nail-art.jpg',
    to: '/services#nails',
    theme: 'light',
  },
];

export const SERVICE_CATEGORIES = [
  {
    id: 'hair',
    badge: 'Unisex Hair Studio',
    title: 'Haircuts & Hairstyling',
    subtitle: 'Architectural cuts & effortless movement for women and men',
    image: '/images/hair-women-waves.jpg',
    items: [
      {
        name: 'Signature Precision Haircut',
        detail:
          'Consultative shape mapping for women and men, tailored to bone structure, natural texture, and daily styling ease.',
      },
      {
        name: 'Editorial Blowout & Wave Styling',
        detail:
          'Voluminous round-brush blowouts, sleek glass-hair finishes, or soft curls finished with lightweight heat protection.',
      },
      {
        name: 'Occasion Updos & Traditional Styling',
        detail:
          'Structured low chignons, floral-pinned bridal braids, and contemporary cocktail hair sculpted for all-day hold.',
      },
      {
        name: 'Fringe Refinement & Restyle',
        detail:
          'Face-framing curtain layers, subtle bob tapering, and seasonal texture reshaping for effortless regrowth.',
      },
    ],
  },
  {
    id: 'colour',
    badge: 'Dimensional Colour & Repair',
    title: 'Hair Colouring & Treatments',
    subtitle: 'Luminous tone work paired with bond-protecting rituals',
    image: '/images/hair-colour-balayage.jpg',
    items: [
      {
        name: 'Bespoke Balayage & Highlights',
        detail:
          'Hand-painted caramel, mocha, and sun-lit ribbons calibrated for seamless grow-out and natural depth.',
      },
      {
        name: 'Global Colour & Root Touch-Up',
        detail:
          'Rich ammonia-gentle coverage and tonal glazing that amplifies mirror shine without brassiness.',
      },
      {
        name: 'Keratin & Smoothing Therapy',
        detail:
          'Humidity-defying protein smoothing that tames frizz while keeping natural volume and supple bounce.',
      },
      {
        name: 'Nourishing Hair Spa & Scalp Ritual',
        detail:
          'Deep moisture infusion and warm botanical massage to restore hydration after dry winter or hill travel.',
      },
    ],
  },
  {
    id: 'bridal',
    badge: 'Private Bridal & Occasion Suite',
    title: 'Bridal, Engagement & Party Makeup',
    subtitle: 'Breathable, photo-true radiance crafted for every ceremony',
    image: '/images/bridal-party-glam.jpg',
    featuredDark: true,
    items: [
      {
        name: 'Signature Bridal Makeup Experience',
        detail:
          'Full skin prep, long-wear HD or airbrush-finish complexion artistry, customized eye work, hair styling, and saree/dupatta draping.',
      },
      {
        name: 'Engagement & Roka Glam',
        detail:
          'Luminous twilight radiance with sculpted highlights, satin lips, and effortless hair tailored to outfit jewellery.',
      },
      {
        name: 'Mehendi, Haldi & Party Makeup',
        detail:
          'Fresh sun-lit skin, dewy cheek tints, soft kohl definition, and festive hairstyles built for comfort and movement.',
      },
      {
        name: 'Pre-Bridal Grooming Trials & Consults',
        detail:
          'One-on-one shade testing, skincare timing plans, and look curation at our Middle Bazar studio prior to the wedding week.',
      },
    ],
  },
  {
    id: 'skincare',
    badge: 'Dermal Care & Relaxation',
    title: 'Facial & Skincare Treatments',
    subtitle: 'Calm restorative treatments inside our quiet spa lounge',
    image: '/images/skincare-facial.jpg',
    items: [
      {
        name: 'Signature Glow & Hydration Facial',
        detail:
          'Multi-step gentle exfoliation, serum infusion, and cooling lymphatic massage tailored to dry or sensitive skin.',
      },
      {
        name: 'Clean-Up & Pore Refining Ritual',
        detail:
          'Clarifying steam, gentle extraction, and calming botanical mask to refresh congested skin without irritation.',
      },
      {
        name: 'Pre-Event Radiance & De-Tan Care',
        detail:
          'Brightening enzyme polish and soothing barrier hydration designed ahead of weddings, shoots, or mountain sun exposure.',
      },
      {
        name: 'Threading, Waxing & Brow Shaping',
        detail:
          'Gentle precision brow sculpting and hygienic soothing wax services for smooth, comfortable skin.',
      },
    ],
  },
  {
    id: 'nails',
    badge: 'Nail Atelier & Hands/Feet',
    title: 'Nail Art, Manicure & Pedicure',
    subtitle: 'Detailed brushwork, sculpted extensions & restorative care',
    image: '/images/nail-art.jpg',
    items: [
      {
        name: 'Custom Gel Nail Extensions & Art',
        detail:
          'Almond, coffin, or natural-squoval extensions finished with micro-French tips, foil accents, or bridal motifs.',
      },
      {
        name: 'Gel Polish & Overlay Strengthening',
        detail:
          'Chip-resistant builder-gel overlays and glossy neutral or jewel-toned shades cured for clean multi-week wear.',
      },
      {
        name: 'Luxury Spa Manicure',
        detail:
          'Precision cuticle grooming, gentle sugar exfoliation, warm lotion massage, and restorative nail buff or polish.',
      },
      {
        name: 'Restorative Spa Pedicure',
        detail:
          'Soothing warm soak, heel refinement, relaxing foot and calf massage, and clean polish for Mall Road walkers.',
      },
    ],
  },
  {
    id: 'grooming',
    badge: 'Men’s & Unisex Finishing',
    title: 'Beauty & Men’s Grooming Services',
    subtitle: 'Clean lines, sharp fades & relaxed everyday polish',
    image: '/images/grooming-men.jpg',
    items: [
      {
        name: 'Men’s Precision Cut & Taper Fade',
        detail:
          'Scissor-over-comb shaping, clean skin or natural tapers, and styling tailored to natural crown growth.',
      },
      {
        name: 'Beard Sculpting & Hot-Towel Finish',
        detail:
          'Crisp cheek and neckline detailing paired with softening beard conditioning and soothing aftercare.',
      },
      {
        name: 'Groom’s Event Refresh Package',
        detail:
          'Coordinated haircut, beard refinement, brightening clean-up facial, and matte camera-ready skin prep.',
      },
      {
        name: 'Express Wash & Style Refresh',
        detail:
          'Quick invigorating cleanse and tailored finishing before meetings, dinners on The Ridge, or celebrations.',
      },
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'saakshi',
    archetype: 'The Creative Visionary',
    name: 'Saakshi',
    role: 'Founder & Creative Director',
    bio: 'Leads overall studio direction, bespoke bridal transformations, and personalized beauty consultations at our Mall Road sanctuary.',
    specialties: ['Bridal Artistry', 'Consultation Lead', 'Editorial Glam', 'Studio Direction'],
    image: '/images/team-saakshi.jpg',
  },
  {
    id: 'hair-lead',
    archetype: 'The Precision Architect',
    name: 'Hair Design Lead',
    role: 'Senior Stylist & Colourist',
    bio: 'Specializes in fluid layered cuts, dimensional balayage toning, and smooth humidity-resilient styling for women and men.',
    specialties: ['Precision Cuts', 'Dimensional Balayage', 'Keratin Smooth', 'Blowout Craft'],
    image: '/images/hair-women-waves.jpg',
  },
  {
    id: 'grooming-lead',
    archetype: 'The Modern Barber',
    name: 'Grooming Specialist',
    role: 'Men’s Cut & Texture Stylist',
    bio: 'Combines classic scissor-over-comb craft with clean contemporary fades, beard geometry, and camera-ready groom preparation.',
    specialties: ['Taper & Fade Cuts', 'Beard Sculpting', 'Texture Styling', 'Groom Prep'],
    image: '/images/team-grooming.jpg',
  },
  {
    id: 'skin-nail-lead',
    archetype: 'The Ritual Craftsman',
    name: 'Skin & Nail Specialist',
    role: 'Esthetician & Nail Artist',
    bio: 'Curates restorative facial rituals, gentle pre-event skin preparation, and minimalist or bridal sculpted gel nail artistry.',
    specialties: ['Glow Facials', 'Bridal Nail Art', 'Spa Mani-Pedi', 'Skin Barrier Care'],
    image: '/images/hair-unisex-texture.jpg',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g-1',
    title: 'Main Styling Floor — Daylight Stations',
    category: 'Salon Interiors',
    caption: 'Arched Deep Graphite mirrors and sunlit travertine counters overlooking deodar pines on Mall Road.',
    image: '/images/interior-main.jpg',
    aspect: 'landscape',
  },
  {
    id: 'g-2',
    title: 'Signature Engagement & Twilight Glam',
    category: 'Bridal & Makeup',
    caption: 'Luminous bronze-gold eye definition, breathable skin finish, and soft sculpted waves.',
    image: '/images/bridal-party-glam.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g-3',
    title: 'Soft Caramel Balayage & Gloss Finish',
    category: 'Hair & Colour',
    caption: 'Hand-placed ribbons adding depth, warm movement, and reflective shine.',
    image: '/images/hair-colour-balayage.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g-4',
    title: 'Gilded Micro-French & Pearl Gel Set',
    category: 'Nail Art',
    caption: 'Milky almond overlays delicately tipped in 24k gold sheen for bridal and everyday wear.',
    image: '/images/nail-art.jpg',
    aspect: 'landscape',
  },
  {
    id: 'g-5',
    title: 'Private Facial & Hair-Spa Sanctuary',
    category: 'Skincare & Spa',
    caption: 'Quiet apothecary shelving and warm ambient sconce light for undisturbed skin recovery.',
    image: '/images/interior-lounge.jpg',
    aspect: 'landscape',
  },
  {
    id: 'g-6',
    title: 'Men’s Scissor-Taper & Beard Architecture',
    category: 'Men’s Grooming',
    caption: 'Clean graduation paired with sharp jawline and beard balance.',
    image: '/images/grooming-men.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g-7',
    title: 'Rose-Quartz Lymphatic Glow Ritual',
    category: 'Skincare & Spa',
    caption: 'Cooling facial sculpting and hydrating serum care tailored to alpine dryness.',
    image: '/images/skincare-facial.jpg',
    aspect: 'landscape',
  },
  {
    id: 'g-8',
    title: 'Mall Road Storefront, Middle Bazar',
    category: 'Exterior & Studio',
    caption: 'Nestled at 76, Mall Road near Shiv Mandir — heritage Shimla architecture meeting contemporary calm.',
    image: '/images/storefront-shimla.jpg',
    aspect: 'landscape',
  },
  {
    id: 'g-9',
    title: 'Editorial Feathered Layers & Movement',
    category: 'Hair & Colour',
    caption: 'Monochrome study capturing lightweight volume and natural hair flow.',
    image: '/images/about-bw-portrait.jpg',
    aspect: 'landscape',
  },
];

export const FAQS = [
  {
    q: 'Where exactly is The Studio by Saakshi located on Mall Road?',
    a: 'We are located at 76, Mall Road, Middle Bazar, Gunj Bazar, Shimla, Himachal Pradesh – 171001, right near the Shiv Mandir landmark in Middle Bazar.',
  },
  {
    q: 'What are your salon opening hours?',
    a: 'We are open all seven days of the week—Monday through Sunday—from 10:30 AM to 8:00 PM. Prior appointments are recommended for bridal trials and weekend slots.',
  },
  {
    q: 'Do you offer both women’s and men’s salon services?',
    a: 'Yes. The Studio by Saakshi is a complete unisex beauty salon offering women’s and men’s haircuts, colouring, hair spa rituals, facials, nail art, manicures, pedicures, and grooming.',
  },
  {
    q: 'How far in advance should bridal or engagement makeup be booked?',
    a: 'For Shimla peak wedding seasons, we suggest reaching out via +91 98052 11122 or WhatsApp as soon as your ceremony dates are set so we can reserve your date and schedule a studio consultation.',
  },
  {
    q: 'Can visitors and tourists in Shimla walk in for express hair or nail services?',
    a: 'Yes, walk-in guests are welcome whenever chairs are available between 10:30 AM and 8:00 PM. Calling +91 98052 11122 or 0177-2810222 ahead helps guarantee zero wait time.',
  },
  {
    q: 'How can I request service pricing or a customized bridal package?',
    a: 'Because hair length, skin needs, and wedding schedules vary for every client, please call +91 98052 11122, message us on WhatsApp, or submit the Contact enquiry form for transparent tailored quotes.',
  },
];

export const STUDIO_PULSE_METRICS = [
  {
    value: 76,
    suffix: '',
    label: 'Mall Road Address',
    sub: 'Middle Bazar · Near Shiv Mandir',
  },
  {
    value: 7,
    suffix: ' Days',
    label: 'Weekly Availability',
    sub: 'Monday through Sunday',
  },
  {
    value: 10,
    suffix: ':30 AM',
    label: 'Studio Doors Open',
    sub: 'Until 8:00 PM Daily',
  },
  {
    value: 6,
    suffix: ' Pillars',
    label: 'Unisex Disciplines',
    sub: 'Hair · Bridal · Skin · Nails · Grooming · Spa',
  },
];
