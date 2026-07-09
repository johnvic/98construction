/**
 * Company profile — contact fields are realistic placeholders
 * pending confirmation from 98 Construction.
 */
export const company = {
  name: '98 Construction',
  tagline: 'Design & Engineering Services',
  legalName: '98 Construction',
  foundedYear: 2018,
  about: {
    label: 'Who We Are',
    headline: 'Engineering Excellence in Every Structure',
    body: `98 Construction is a design and engineering firm built on technical rigor and hands-on construction expertise. We partner with clients who expect more than blueprints — they expect structures that perform, comply, and endure. Our team brings together architectural vision, structural engineering, and field-proven execution under one roof, reducing risk and keeping projects on track from first sketch to final inspection.`,
  },
  hero: {
    headline: 'Built With Precision. Delivered With Confidence.',
    subheadline:
      '98 Construction provides integrated design and engineering services — from concept to completion — for projects that demand structural integrity and lasting value.',
    primaryCta: 'View Our Projects',
    secondaryCta: 'Get In Touch',
  },
  whyUs: {
    label: 'Why 98 Construction',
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
    // Realistic placeholders — replace with verified details
    phone: '+63 917 123 4598',
    phoneHref: 'tel:+639171234598',
    email: 'hello@98construction.ph',
    emailHref: 'mailto:hello@98construction.ph',
    address: 'Metro Manila, Philippines',
    website: 'https://98construction.ph',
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
  copyright: '© 2026 98 Construction. All rights reserved.',
} as const
