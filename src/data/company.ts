/** Company profile and site copy for 9/8 Construction. */
export const company = {
  name: '9/8 Construction',
  tagline: 'Design & Engineering Services',
  legalName: '9/8 Construction',
  foundedYear: 2018,
  about: {
    label: 'Who We Are',
    headline: 'Engineering Excellence in Every Structure',
    body: `9/8 Construction is a design and engineering firm built on technical rigor and hands-on construction expertise. We partner with clients who expect more than blueprints — they expect structures that perform, comply, and endure. Our team brings together architectural vision, structural engineering, and field-proven execution under one roof, reducing risk and keeping projects on track from first sketch to final inspection.`,
  },
  hero: {
    headline: 'Built With Precision. Delivered With Confidence.',
    subheadline:
      '9/8 Construction provides integrated design and engineering services — from concept to completion — for projects that demand structural integrity and lasting value.',
    primaryCta: 'View Our Projects',
    secondaryCta: 'Get In Touch',
  },
  whyUs: {
    label: 'Why 9/8 Construction',
    headline: 'The Partner You Can Build On',
    pillars: [
      {
        id: 'integrated',
        title: 'Integrated Expertise',
        description: 'Design and engineering under one team. No handoff gaps.',
        icon: 'Users' as const,
      },
      {
        id: 'ontime',
        title: 'On-Time Delivery',
        description: 'Clear milestones and honest timelines — no surprises.',
        icon: 'Clock' as const,
      },
      {
        id: 'code',
        title: 'Built to Code',
        description: 'Every plan meets regulatory standards before ground is broken.',
        icon: 'Shield' as const,
      },
      {
        id: 'quality',
        title: 'Field-Proven Quality',
        description: "We don't just design — we build what we engineer.",
        icon: 'Star' as const,
      },
    ],
  },
  contact: {
    label: 'Contact Us',
    headline: "Let's Build Something Solid",
    body: 'Ready to discuss your project? Reach us directly — no forms, no waiting.',
    phone: '+63 9177 733 849',
    phoneHref: 'tel:+639177733849',
    email: 'hello@98construction.com',
    emailHref: 'mailto:hello@98construction.com',
    address: 'Purok 7 Santa Filomena, Alegria, Cebu 6030',
    showSocial: false,
    social: {
      facebook: 'https://facebook.com/98construction',
      instagram: 'https://instagram.com/98construction',
      linkedin: 'https://linkedin.com/company/98construction',
    },
  },
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  copyright: '© 2026 9/8 Construction. All rights reserved.',
} as const
