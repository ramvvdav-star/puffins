export interface AdmissionStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const proposedAdmissionProcess: AdmissionStep[] = [
  {
    step: '01',
    title: 'Submit an Enquiry',
    description:
      'Share your contact details, your child’s date of birth, and the preferred program using the online enquiry form.',
  },
  {
    step: '02',
    title: 'Connect with the School',
    description:
      'Our team reviews your enquiry and connects with you by phone or WhatsApp to answer initial questions.',
  },
  {
    step: '03',
    title: 'Schedule a School Visit',
    description:
      'Visit Puffins Play School in Kotla Vihar Phase 4 with your child to see the environment and meet the team.',
  },
  {
    step: '04',
    title: 'Understand the Program',
    description:
      'Discuss suitable age placement, daily routine, timings, and how we help little ones settle comfortably.',
  },
  {
    step: '05',
    title: 'Complete Admission Formalities',
    description:
      'Once you and the school confirm program availability and seat allotment, complete the registration steps.',
  },
];

export const admissionsFaqs: FaqItem[] = [
  {
    id: 'faq-programs',
    question: 'What programs are available?',
    answer:
      'Puffins Play School outlines Playgroup, Pre-Nursery, Nursery, Kindergarten, and Daycare as proposed program categories. Please connect with the school office at +91 99901 01016 to confirm current batch availability for the upcoming term.',
  },
  {
    id: 'faq-age',
    question: 'What is the suitable age for admission?',
    answer:
      'Suggested age brackets are listed alongside each program as a general guide and are awaiting final school confirmation. During your enquiry or visit, the school team will guide you on the most suitable group for your child’s date of birth.',
  },
  {
    id: 'faq-visit',
    question: 'How can I visit the school?',
    answer:
      'You can request a preferred visit date through the Admission Enquiry form on this page, call +91 99901 01016, or message us on WhatsApp so we can welcome your family at Plot 1/2, Nangloi–Najafgarh Road, Kotla Vihar Phase 4.',
  },
  {
    id: 'faq-documents',
    question: 'What documents are required?',
    answer:
      'The exact checklist of admission documents (such as birth certificate copy, photographs, or address proof) is shared directly by the school office at the time of registration confirmation.',
  },
  {
    id: 'faq-fees',
    question: 'How can parents enquire about fees?',
    answer:
      'Fee structures are not published online and are shared transparently in person or over an official enquiry call after confirming the program and session details.',
  },
  {
    id: 'faq-daycare',
    question: 'Is daycare available?',
    answer:
      'Daycare is listed as a proposed care option. Please call or send an enquiry to confirm current daycare timings, availability, and age suitability.',
  },
  {
    id: 'faq-contact',
    question: 'How can I contact the school?',
    answer:
      'You can reach Puffins Play School directly on +91 99901 01016, start a WhatsApp chat from any page, or submit the online admission or contact form.',
  },
];
