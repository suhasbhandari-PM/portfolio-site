// Work experience and education, from the master resume (Professional Experience and Education sections).
// Logos: The Printers Mysore (printersmysore.com), Deccan Herald and Prajavani (official brand files used in the
// user's own microsites), Narayana (narayanagroup.com), BYJU'S (byjus.com), University of Jena (Wikimedia),
// RV College of Engineering (its Wikipedia article; rvce.edu.in blocks automated requests).

export interface Logo { src: string; alt: string; dark?: boolean }
// caption: one line on what happened there, built only from facts in the master resume.
export interface Entry { caption?: string; title: string; org: string; place: string; dates: string; note: string; logos: Logo[] }

export const jobs: Entry[] = [
  {
    caption: 'Built the AI tools two newsrooms use daily, and took subscription revenue to 2.35×.',
    title: 'Product Manager',
    org: 'The Printers Mysore (Deccan Herald and Prajavani)',
    place: 'Bengaluru',
    dates: 'Dec 2024 to now',
    note: 'Product team of 8 across two news brands with about 12M monthly users. I manage an APM and an Assistant Manager for UI/UX design.',
    logos: [
      { src: 'logos/tpml.svg', alt: 'The Printers Mysore', dark: true },
      { src: 'logos/dh.svg', alt: 'Deccan Herald' },
      { src: 'logos/pv.svg', alt: 'Prajavani' },
    ],
  },
  {
    caption: 'Took a UPSC site from zero to launch, then grew its search traffic 300%.',
    title: 'Associate Product Manager',
    org: 'Greater Than Educational Technologies (Narayana Group edtech)',
    place: 'Bengaluru',
    dates: 'Nov 2022 to Nov 2024',
    note: 'Defined the paid UPSC app, and used Mixpanel and user interviews to find where learners dropped off.',
    logos: [{ src: 'logos/narayana.svg', alt: 'Narayana Educational Institutions' }],
  },
  {
    caption: 'Rose from associate to director, building learning products for 7 lakh+ students.',
    title: 'Director',
    org: "BYJU'S (Think & Learn)",
    place: 'Bengaluru',
    dates: 'Apr 2017 to Oct 2022',
    note: 'An in-app science lab where students ran experiments reached 5 to 6 lakh students; interactive modules saw 80% completion.',
    logos: [{ src: 'logos/byjus.svg', alt: "BYJU'S" }],
  },
];

export const degrees: Entry[] = [
  {
    title: 'M.Sc. Microbiology',
    org: 'Friedrich Schiller University Jena',
    place: 'Germany',
    dates: '2014 to 2017',
    note: '',
    logos: [{ src: 'logos/jena.svg', alt: 'Friedrich Schiller University Jena' }],
  },
  {
    title: 'B.E. Biotechnology',
    org: 'RV College of Engineering',
    place: 'Bengaluru',
    dates: '2009 to 2013',
    note: '',
    logos: [{ src: 'logos/rvce.png', alt: 'RV College of Engineering' }],
  },
];
