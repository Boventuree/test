// ==========================================================================
// CLINIC CONTENT — edit everything in this one file.
// Photos: replace any `image` URL with your own photo URL (e.g. an uploaded
// image from public folder: "/photos/hero.jpg"). Placeholders are stock
// dental photos chosen to look realistic until replaced.
// ==========================================================================

export const clinic = {
  name: "Dr. Naveen's Dental Centre",
  leadDentist: 'Dr. Naveen Kodoth',
  address:
    '2nd Floor, Crown Plaza Building, near DCC Office, Talap, Kannur, Kerala 670002',
  phoneDisplay: '0497 276 6721',
  phoneHref: 'tel:+914972766721',
  hours: 'Mon–Sat, closes 7 PM',
  rating: '4.7',
  reviewCount: 21,
  mapQuery: "Dr. Naveen's Dental Centre Talap Kannur",
  tagline: 'Gentle, modern dental care in Kannur',
};

// Images used across the site — swap these URLs for your own photos.
export const images = {
  hero: 'https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&w=1600',
  about:
    'https://images.pexels.com/photos/6629415/pexels-photo-6629415.jpeg?auto=compress&cs=tinysrgb&w=1200',
  comfort:
    'https://images.pexels.com/photos/5355702/pexels-photo-5355702.jpeg?auto=compress&cs=tinysrgb&w=1200',
  hygiene:
    'https://images.pexels.com/photos/6627671/pexels-photo-6627671.jpeg?auto=compress&cs=tinysrgb&w=1200',
  leadDentist: '/image copy 2.png',
};

export type IconName =
  | 'stethoscope'
  | 'sparkles'
  | 'shield'
  | 'activity'
  | 'smile'
  | 'scan'
  | 'syringe'
  | 'crown'
  | 'sun'
  | 'wrench'
  | 'baby'
  | 'cpu'
  | 'zap'
  | 'gum'
  | 'gem';

export const services: {
  name: string;
  description: string;
  icon: IconName;
  featured?: boolean;
}[] = [
  {
    name: 'General Check-up',
    description:
      'A complete examination of your teeth and gums, with honest advice on keeping your mouth healthy.',
    icon: 'stethoscope',
    featured: true,
  },
  {
    name: 'Teeth Cleaning',
    description:
      'Gentle professional cleaning to remove plaque and stains, leaving your teeth fresh and polished.',
    icon: 'sparkles',
    featured: true,
  },
  {
    name: 'Cavity Filling & Restorative Dentistry',
    description:
      'Tooth-coloured fillings and restorations that repair decayed or damaged teeth naturally and comfortably.',
    icon: 'shield',
    featured: true,
  },
  {
    name: 'Root Canal Treatment',
    description:
      'Careful, pain-focused treatment to save an infected tooth and relieve pain quickly.',
    icon: 'activity',
    featured: true,
  },
  {
    name: 'Braces (Orthodontic Treatment)',
    description:
      'Traditional braces that steadily straighten crowded or crooked teeth for all ages.',
    icon: 'smile',
    featured: true,
  },
  {
    name: 'Clear Aligners',
    description:
      'Nearly invisible removable trays that straighten teeth discreetly, without metal brackets.',
    icon: 'scan',
    featured: true,
  },
  {
    name: 'Periodontal Treatment (Gum Treatment)',
    description:
      'Care for healthy gums, including treatment for gum disease and bleeding gums.',
    icon: 'gum',
  },
  {
    name: 'Smile Designing',
    description:
      'Customised treatment to improve the look of your teeth and smile.',
    icon: 'gem',
  },
  {
    name: 'Dental Implants',
    description:
      'A permanent, natural-looking replacement for a missing tooth that feels like your own.',
    icon: 'syringe',
  },
  {
    name: 'Crowns & Bridges',
    description:
      'Strong, custom-made caps and bridges that restore damaged teeth and fill gaps.',
    icon: 'crown',
  },
  {
    name: 'Teeth Whitening',
    description:
      'Safe whitening treatment that gently lifts stains for a brighter, confident smile.',
    icon: 'sun',
  },
  {
    name: 'Tooth Extraction',
    description:
      'Simple and surgical extractions performed gently, with clear aftercare instructions.',
    icon: 'wrench',
  },
  {
    name: 'Pediatric Dentistry',
    description:
      'Gentle, child-friendly care that helps kids feel safe and build healthy habits early.',
    icon: 'baby',
  },
  {
    name: 'Digital Scanning',
    description:
      'Modern digital imaging for precise diagnosis and a more comfortable experience.',
    icon: 'cpu',
  },
  {
    name: 'Laser Dentistry',
    description:
      'Laser technology for gentle, precise treatment with less discomfort and faster healing.',
    icon: 'zap',
  },
];

export type TeamMember = {
  name: string;
  role: string;
  qualification: string;
  speciality?: string;
  image?: string; // undefined → silhouette placeholder
};

export const team: TeamMember[] = [
  {
    name: 'Dr. Naveen Kodoth',
    role: 'Lead Dentist',
    qualification: 'MDS',
    speciality: 'Orthodontics and Dentofacial Orthopedics',
    image: images.leadDentist, // undefined → silhouette placeholder on the Team page
  },
  { name: 'Dr. Dhanya M', role: 'Dentist', qualification: 'BDS' },
  { name: 'Dr. Chandni Jayakumar', role: 'Dentist', qualification: 'BDS' },
  { name: 'Dr. Anusree M P', role: 'Dentist', qualification: 'BDS' },
  { name: 'Dr. Daveena M', role: 'Dentist', qualification: 'BDS' },
  { name: 'Dr. Aiswarya Santhosh', role: 'Dentist', qualification: 'BDS' },
  { name: 'Dr. Abhirami P P', role: 'Dentist', qualification: 'BDS' },
];

export const whyChooseUs = [
  {
    icon: 'heart' as const,
    title: 'Gentle, patient-first care',
    text: 'We take time to listen, explain and treat at your pace — especially if you feel anxious.',
  },
  {
    icon: 'shieldCheck' as const,
    title: 'Strict hygiene standards',
    text: 'Sterilised instruments and clean, modern treatment rooms for every patient, every visit.',
  },
  {
    icon: 'cpu' as const,
    title: 'Modern technology',
    text: 'Digital X-rays and laser dentistry mean quicker diagnosis and more comfortable treatment.',
  },
  {
    icon: 'mapPin' as const,
    title: 'Easy to reach in Talap',
    text: 'Located near the DCC Office in Talap, Kannur, with clear directions and easy parking nearby.',
  },
];

export const visitSteps = [
  {
    step: '1',
    title: 'Call',
    text: 'Ring the reception to book a time that suits you.',
  },
  {
    step: '2',
    title: 'Consult',
    text: 'Meet the dentist, discuss your concerns and get a clear plan.',
  },
  {
    step: '3',
    title: 'Treat',
    text: 'Receive gentle, modern treatment explained every step of the way.',
  },
  {
    step: '4',
    title: 'Follow up',
    text: 'We check your healing and remind you when your next visit is due.',
  },
];

export const faqs = [
  {
    q: 'How do I book an appointment?',
    a: 'Booking is by phone only. Call the reception on 0497 276 6721 during clinic hours (Mon–Sat, closes 7 PM) and we will find a time that suits you.',
  },
  {
    q: 'Where exactly is the clinic located?',
    a: "We are on the 2nd Floor, Crown Plaza Building, near DCC Office, Talap, Kannur, Kerala 670002. The Contact page has a map and a Get Directions button.",
  },
  {
    q: 'Do you treat children?',
    a: 'Yes. Children are always welcome, and we keep their visits friendly and unhurried so they build good dental habits early.',
  },
  {
    q: 'I feel nervous about the dentist. Can you help?',
    a: 'Absolutely. We are used to caring for anxious patients — we explain everything before we start, work gently and go at your pace.',
  },
  {
    q: 'What should I bring to my first visit?',
    a: 'Just bring yourself and, if you have them, any previous dental X-rays or a list of medicines you take. We will handle the rest.',
  },
  {
    q: 'How often should I have a check-up?',
    a: 'For most people, a check-up and cleaning every six months keeps small problems from becoming big ones. The dentist will suggest the right interval for you.',
  },
];

// Gallery — replace these stock photos with your own clinic photos.
export const gallery = [
  {
    src: 'https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Treatment room with dental chair and equipment',
    label: 'Image placeholder — treatment room',
  },
  {
    src: 'https://images.pexels.com/photos/6473194/pexels-photo-6473194.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Bright dental operatory with green accents',
    label: 'Image placeholder — operatory',
  },
  {
    src: 'https://images.pexels.com/photos/6627671/pexels-photo-6627671.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Sterilised dental instruments on a tray',
    label: 'Image placeholder — sterilisation',
  },
  {
    src: 'https://images.pexels.com/photos/5355702/pexels-photo-5355702.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Patient smiling in the dental chair',
    label: 'Image placeholder — patient care',
  },
  {
    src: 'https://images.pexels.com/photos/6809638/pexels-photo-6809638.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Modern dental equipment close-up',
    label: 'Image placeholder — equipment',
  },
  {
    src: 'https://images.pexels.com/photos/8224633/pexels-photo-8224633.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: "Child receiving a friendly dental check-up",
    label: 'Image placeholder — children’s dentistry',
  },
  {
    src: 'https://images.pexels.com/photos/7788502/pexels-photo-7788502.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Dental clinic reception area',
    label: 'Image placeholder — reception',
  },
  {
    src: 'https://images.pexels.com/photos/6627353/pexels-photo-6627353.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Dentist examining a patient under dental light',
    label: 'Image placeholder — consultation',
  },
];
