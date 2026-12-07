export interface NavItem {
  label: string;
  href: string;
  categoryKey?: string;
}

export interface SalonListing {
  id: string;
  rank: number;
  name: string;
  category: 'Ladies Salon' | 'Mens Salon';
  location: string;
  locations: string[];
  timings: string;
  contact: string;
  website?: string;
  services: string;
  image: string;
  detailsUrl: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const BRAND_INFO = {
  name: 'Click Beauty',
  welcome: 'Welcome to Clickbahrain.com - Hair, Beauty & Spa...',
  tagline: "Bahrain's FIRST Hair, Beauty & Spa Portal !!",
  guideIntro:
    'This bahrain beauty guide will help you choose a salon for all your beauty needs, you can search for a salon by name or location and will list you all the details of a particular salon.',
};

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: 'https://clickbahrain.com/beauty/bahrain-salons', categoryKey: 'Any' },
  { label: 'LADIES SALON', href: 'https://clickbahrain.com/beauty/bahrain-salons/ladies_salon', categoryKey: 'Ladies Salon' },
  { label: 'MENS SALON', href: 'https://clickbahrain.com/beauty/bahrain-salons/mens_salon', categoryKey: 'Mens Salon' },
  { label: 'SPAS', href: 'https://clickbahrain.com/beauty/bahrain-salons/spas', categoryKey: 'Spa' },
  { label: 'HAIR REMOVAL', href: 'https://clickbahrain.com/beauty/bahrain-salons/hair_removal', categoryKey: 'Hair Removal' },
  { label: 'WEDDING SPECIALTIS', href: 'https://clickbahrain.com/beauty/bahrain-salons/wedding_specialits', categoryKey: 'Wedding Specialists' },
  { label: 'DERMOTOLIGISTS', href: 'https://clickbahrain.com/beauty/bahrain-salons/dermotoligists', categoryKey: 'Dermatologists' },
  { label: 'COSMETIC SURGERY', href: 'https://clickbahrain.com/beauty/bahrain-salons/cosmetic_surgery', categoryKey: 'Cosmetic Surgery' },
  { label: 'BEAUTY STORES', href: 'https://clickbahrain.com/beauty/bahrain-salons/beauty_stores', categoryKey: 'Beauty Store' },
  { label: 'ACCESSORIES STORES', href: 'https://clickbahrain.com/beauty/bahrain-salons/accessories_stores', categoryKey: 'Accessories store' },
  { label: 'COMPETITORS', href: '#recommended-ladies' },
  { label: 'CONTACT US', href: '#click-beauty-footer' },
];

export const SALON_TYPES: string[] = [
  'Any',
  'Ladies Salon',
  'Mens Salon',
  'Wedding Specialists',
  'Hair Removal',
  'Spa',
  'Nail Salon',
  'Beauty Store',
  'Accessories store',
  'Dermatologists',
  'Cosmetic Surgery',
  'Massage',
  'Moroccan Bath',
];

export const SALON_LOCATIONS: string[] = [
  'Anywhere',
  'AAli',
  'Adliya',
  'Al Hidd',
  'Amwaj Islands',
  'Awali',
  'Barbar',
  'Budaiya',
  'Diraz',
  'Durrat Al Bahrain',
  'Exhibition',
  'Gudaibiya',
  'Hamala',
  'Hamad Town',
  'Hammed Town',
  'Hawar Island',
  'Hoora ',
  'Isa Town',
  'Janabiya',
  'Jasra',
  'Juffair',
  'Jidhafs',
  'Mahooz',
  'Manama',
  'Muharraq',
  'Riffa',
  'Saar',
  'Salmaniya',
  'Sanad',
  'Seef',
  'Sitra',
  'Um Al Hassam',
  'Zallaq',
  'Zinj',
];

export const RECOMMENDED_LADIES_SALONS: SalonListing[] = [
  {
    id: '2255',
    rank: 1,
    name: 'Elie & Jean - Hairdressing',
    category: 'Ladies Salon',
    location: 'Manama, Seef District',
    locations: ['Manama', 'Seef'],
    timings: 'Contact the Salon',
    contact: 'Regency - 17 215 445. Ritz - 17 580 798',
    website: 'ejhair.com',
    services:
      'Hair Services...Cut, Up Style, Highlight Foil, Restyle Color, Straightening, Blow dry, Perm, Oil Steam. Manicure, Henna, Pedicure, Eye Brow.',
    image: '/assets/clickbahrain/salon_2255.gif',
    detailsUrl: 'https://clickbahrain.com/beauty/bahrain-salons/ladies_salon/2255',
  },
  {
    id: '2273',
    rank: 2,
    name: 'La Mode',
    category: 'Ladies Salon',
    location: 'Adliya',
    locations: ['Adliya'],
    timings: 'Sat - Thur 09.00 - 12.30 / 15.00 - 19.30 / Fri - 10.00 - 18.00',
    contact: '1771 5086',
    services:
      'Blow Dry, Hair Cut, Colour, Low Lights, HighLights, Up Style, Relax, Perm, Yuko Straightening, Joico Treatment, Brides (Outdoor Services, Manicure, Pedicure, Waxing (Full), Eye Brows, Make up, Facial.',
    image: '/assets/clickbahrain/salon_2273.gif',
    detailsUrl: 'https://clickbahrain.com/beauty/bahrain-salons/ladies_salon/2273',
  },
  {
    id: '2289',
    rank: 3,
    name: 'Profile Salon',
    category: 'Ladies Salon',
    location: 'Adliya',
    locations: ['Adliya'],
    timings: 'Contact the Salon',
    contact: '1771 3155',
    website: 'profilebeautysalon.com',
    services:
      'Established in 1973, the Profile Beauty Salon is one of the first and most renowned salons of Bahrain. Our speciality is facial treatments. Permanent and semi-permanent hair removal. Body treatments. Slimming treatments. Hair treatments.',
    image: '/assets/clickbahrain/salon_2289.gif',
    detailsUrl: 'https://clickbahrain.com/beauty/bahrain-salons/ladies_salon/2289',
  },
  {
    id: '2246',
    rank: 4,
    name: 'Body Line',
    category: 'Ladies Salon',
    location: 'Saar',
    locations: ['Saar'],
    timings: 'Sat - Thurs 07.30 - 21.00 / Fri 10.00 - 18.00',
    contact: '1779 3932',
    website: 'bodylinespa.com',
    services: 'Hair Styling, Nail Treatments, Wedding Pre-Pampering, Make-up, Facials, Waxing/Threading',
    image: '/assets/clickbahrain/salon_2246.gif',
    detailsUrl: 'https://clickbahrain.com/beauty/bahrain-salons/ladies_salon/2246',
  },
  {
    id: '2301',
    rank: 5,
    name: 'The Pineapple Spa',
    category: 'Ladies Salon',
    location: 'Adliya',
    locations: ['Adliya'],
    timings: 'Sat - Thurs 07.00 - 21.00 / Fri 09.00 - 17.00',
    contact: '1771 2000',
    services:
      'Elemis Aroma Spa Treatments & Aromapure Facials, Pur Indulgence, Aromapure body treatment Therapy, Nail Care, Essential Beauty, Hair Cut, Color, Blow Dry',
    image: '/assets/clickbahrain/salon_2301.gif',
    detailsUrl: 'https://clickbahrain.com/beauty/bahrain-salons/ladies_salon/2301',
  },
];

export const RECOMMENDED_MENS_SALONS: SalonListing[] = [
  {
    id: '2247',
    rank: 1,
    name: 'Cartel Mens Salon',
    category: 'Mens Salon',
    location: 'Manama',
    locations: ['Manama'],
    timings: '10.00 - 20.00',
    contact: '1753 0876 / 36630876',
    services: 'Hair Cut, Shave, Blow Dry, Threading, Hair Color, Face Clean, Hot Oil',
    image: '/assets/clickbahrain/salon_2247.gif',
    detailsUrl: 'https://clickbahrain.com/beauty/bahrain-salons/men_salon/2247',
  },
  {
    id: '2256',
    rank: 2,
    name: 'Elie & Jean - Hairdressing',
    category: 'Mens Salon',
    location: 'Manama, Seef District, Muharraq',
    locations: ['Manama', 'Seef', 'Muharraq'],
    timings: 'Contact the Salon',
    contact: 'Regency - 17 227 300. Ritz - 17 580 885 . MovenPic',
    website: 'ejhair.com',
    services:
      'Hair Services...Cut, Up Style, Highlight Foil, Restyle Color, Straightening, Blow dry, Perm, Oil Steam. Beauty Services... Bride, Manicure, Henna, Pedicure, Make Up, Eye Brow.',
    image: '/assets/clickbahrain/salon_2256.gif',
    detailsUrl: 'https://clickbahrain.com/beauty/bahrain-salons/men_salon/2256',
  },
  {
    id: '2297',
    rank: 3,
    name: 'Stephen Grant Hair Studio',
    category: 'Mens Salon',
    location: 'Manama',
    locations: ['Manama'],
    timings: 'Contact the Salon',
    contact: '39218575',
    services:
      'Precision Cutting, Foil Colouring, Formal Styling, Straightening, Perming, Manicure, Pedicure, Clarins Facial, Waxing, Full Body Massage, Intensive Hot Oil',
    image: '/assets/clickbahrain/salon_2297.gif',
    detailsUrl: 'https://clickbahrain.com/beauty/bahrain-salons/men_salon/2297',
  },
  {
    id: '2284',
    rank: 4,
    name: 'Palms Beauty Salon & Barber Shop',
    category: 'Mens Salon',
    location: 'Manama',
    locations: ['Manama'],
    timings: 'Call for Timimgs',
    contact: '1753 1414',
    services:
      'Hair Treatment, Coloring, Foil Highlights, Perming, Waxing, make up, Massage, Bleaching, facials, Pedicures, Manicures',
    image: '/assets/clickbahrain/salon_2284.gif',
    detailsUrl: 'https://clickbahrain.com/beauty/bahrain-salons/men_salon/2284',
  },
];

export const CLICK_BEAUTY_FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'SALONS & SPAS',
    links: [
      { label: 'Home', href: 'https://clickbahrain.com/beauty/bahrain-salons' },
      { label: 'Ladies Salon', href: 'https://clickbahrain.com/beauty/bahrain-salons/ladies_salon' },
      { label: 'Mens Salon', href: 'https://clickbahrain.com/beauty/bahrain-salons/mens_salon' },
      { label: 'Spas', href: 'https://clickbahrain.com/beauty/bahrain-salons/spas' },
      { label: 'Hair Removal', href: 'https://clickbahrain.com/beauty/bahrain-salons/hair_removal' },
    ],
  },
  {
    title: 'SPECIALTIES',
    links: [
      {
        label: 'Wedding Specialits',
        href: 'https://clickbahrain.com/beauty/bahrain-salons/wedding_specialits',
      },
      {
        label: 'Dermotoligists',
        href: 'https://clickbahrain.com/beauty/bahrain-salons/dermotoligists',
      },
      {
        label: 'Cosmetic Surgery',
        href: 'https://clickbahrain.com/beauty/bahrain-salons/cosmetic_surgery',
      },
      { label: 'Beauty Stores', href: 'https://clickbahrain.com/beauty/bahrain-salons/beauty_stores' },
      {
        label: 'Accessories Stores',
        href: 'https://clickbahrain.com/beauty/bahrain-salons/accessories_stores',
      },
    ],
  },
  {
    title: 'RECOMMENDED LADIES',
    links: RECOMMENDED_LADIES_SALONS.map((s) => ({
      label: s.name,
      href: s.detailsUrl,
    })),
  },
  {
    title: 'RECOMMENDED MENS',
    links: RECOMMENDED_MENS_SALONS.map((s) => ({
      label: s.name,
      href: s.detailsUrl,
    })),
  },
  {
    title: 'PORTAL',
    links: [
      { label: 'Quick Search', href: '#quick-search' },
      { label: 'Recommended Ladies Salon', href: '#recommended-ladies' },
      { label: 'Recommended Mens Salon', href: '#recommended-mens' },
      { label: 'Competitors', href: '#recommended-ladies' },
      { label: 'Contact Us', href: 'https://clickbahrain.com/contact-us' },
    ],
  },
];
