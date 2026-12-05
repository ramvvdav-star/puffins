export interface TestimonialItem {
  id: string;
  parentName: string;
  relation: string;
  quote: string;
  dateAdded: string;
}

export interface SocialLink {
  platform: 'Instagram' | 'Facebook' | 'YouTube';
  url: string;
}

export const schoolInfo = {
  name: 'Puffins Play School',
  shortName: 'Puffins',
  institutionType: 'Preschool / Play School',
  locality: 'Kotla Vihar, New Delhi',
  address: {
    line1: 'Plot 1/2, Nangloi–Najafgarh Road',
    line2: 'Kotla Vihar Phase 4, Tilangpur Kotla',
    city: 'New Delhi',
    postalCode: '110043',
    country: 'India',
    full: 'Plot 1/2, Nangloi–Najafgarh Road, Kotla Vihar Phase 4, Tilangpur Kotla, New Delhi – 110043',
  },
  phone: {
    display: '+91 99901 01016',
    href: 'tel:+919990101016',
    whatsappNumber: '919990101016',
  },
  whatsapp: {
    prefillMessage:
      'Hello Puffins Play School, I would like to know more about admissions and available programs.',
    getUrl: (customMessage?: string) => {
      const text = encodeURIComponent(
        customMessage ||
          'Hello Puffins Play School, I would like to know more about admissions and available programs.'
      );
      return `https://wa.me/919990101016?text=${text}`;
    },
  },
  maps: {
    searchQuery:
      'Puffins Play School, Plot 1/2, Nangloi-Najafgarh Road, Kotla Vihar Phase 4, Tilangpur Kotla, New Delhi 110043',
    embedUrl:
      'https://maps.google.com/maps?q=Plot%201%2F2%2C%20Nangloi%20Najafgarh%20Road%2C%20Kotla%20Vihar%20Phase%204%2C%20Tilangpur%20Kotla%2C%20New%20Delhi%20110043&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Plot+1%2F2+Nangloi+Najafgarh+Road+Kotla+Vihar+Phase+4+Tilangpur+Kotla+New+Delhi+110043',
  },
  announcement: {
    enabled: true,
    text: 'Little Steps, Big Dreams! Welcome to Puffins Play School.',
    ctaLabel: 'Enquire for Admission',
    ctaHref: '/admissions',
  },
  openingHours: {
    confirmed: false,
    note: 'School hours and visiting timings are available on enquiry and awaiting final confirmation on this page.',
    schedulePlaceholder: 'Monday – Saturday (Timings to be confirmed by school)',
  },
  // Add official URLs here when supplied by the school; empty array keeps placeholders clear.
  socialLinks: [] as SocialLink[],
  // Add real parent-approved testimonials here when supplied.
  testimonials: [] as TestimonialItem[],
  editorialDrafts: {
    visionNote: 'Editable draft for school approval',
    vision:
      'To nurture a joyful, welcoming community in Kotla Vihar where every young child feels safe to wonder, explore, express themselves, and build a lifelong love for learning.',
    mission:
      'To create thoughtful, play-centred early childhood experiences that honour each child’s pace, encourage curiosity and kindness, and partner warmly with families.',
  },
};
