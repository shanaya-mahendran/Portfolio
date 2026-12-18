// Single source of truth for the certificate folder and the /certificates page.
// The folder loads this file with a <script> tag. The Next.js page reads the
// same file at build time (node:vm). Edit only this file.
//
// Fields:
//   src        full-size image (WebP, about 1600px on the long side)
//   title      certificate title
//   issuer     who issued it
//   date       when it was issued (Month Year)
//   category   topic string, required (used by the wall filter)
//   verifyUrl  optional link to the issuer's verification page
//
// Wall thumbnails (~600px) are generated from src by scripts/make-thumbs.mjs.
// Entries are sorted from newest to oldest.

globalThis.CERTIFICATES = [
  {
    src: 'assets/certs/cert-01-omlas-fellowship-2026.webp',
    title: 'One Million Leaders Asia Fellowship 2026',
    issuer: 'OMLAS & NELIS',
    date: 'October 2026',
    category: 'Leadership'
  },
  {
    src: 'assets/certs/cert-02-ai-innovation-hackathon-2026.webp',
    title: 'AI Innovation Hackathon 2026 — Certificate of Participation',
    issuer: 'Women in AI Research, Innovation & Entrepreneurship',
    date: 'October 2026',
    category: 'AI'
  },
  {
    src: 'assets/certs/cert-03-biocode-variant-effect.webp',
    title: 'ML for Variant Effect Prediction — Certificate of Completion',
    issuer: 'BioCode Innovators',
    date: 'October 2026',
    category: 'AI'
  },
  {
    src: 'assets/certs/cert-04-biocode-research-methodology.webp',
    title: 'Research Methodology Fellowship — Certificate of Participation',
    issuer: 'BioCode Innovators',
    date: 'October 2026',
    category: 'Research'
  },
  {
    src: 'assets/certs/cert-05-devtown-appreciation-oct-2026.webp',
    title: 'Certificate of Appreciation',
    issuer: 'DevTown',
    date: 'October 2026',
    category: 'Leadership',
    verifyUrl: 'https://cert.devtown.in/verify/ZjnDMd'
  },
  {
    src: 'assets/certs/cert-06-gem-research-symposium-2026.webp',
    title: 'Certificate of Contribution — Sustainable GEM Research Symposium 2026',
    issuer: 'Generation ALPHA',
    date: 'October 2026',
    category: 'Leadership'
  },
  {
    src: 'assets/certs/cert-07-codeverse-git-101.webp',
    title: 'Codeverse Week 3: Git 101 — Hands-On Git & GitHub Workshop',
    issuer: 'Universiti Tun Hussein Onn Malaysia',
    date: 'September 2026',
    category: 'Programming'
  },
  {
    src: 'assets/certs/cert-08-ieee-global-career-fair-2026.webp',
    title: 'IEEE Global Career Fair 2026 — Certificate of Participation',
    issuer: 'IEEE',
    date: 'September 2026',
    category: 'Career'
  },
  {
    src: 'assets/certs/cert-09-gem-trail-letter-of-appreciation.webp',
    title: 'Letter of Appreciation — Sustainable GEM Research Symposium 2026',
    issuer: 'Gem Trail Lab',
    date: 'September 2026',
    category: 'Leadership'
  },
  {
    src: 'assets/certs/cert-10-beyond-the-pages-2.webp',
    title: 'Beyond the Pages 2.0 — Certificate of Participation',
    issuer: 'IEEE Robotics & Automation Society, University of Moratuwa',
    date: 'September 2026',
    category: 'Career'
  },
  {
    src: 'assets/certs/cert-11-ssoc-season-5.webp',
    title: 'Certificate of Contribution — Social Summer of Code Season 5',
    issuer: 'Social Summer of Code',
    date: 'August 2026',
    category: 'Programming'
  },
  {
    src: 'assets/certs/cert-12-wsa-internship-mern.webp',
    title: 'Certificate of Internship — Full Stack Web Development in MERN',
    issuer: 'WSA (Web Stack Academy)',
    date: 'April 2026',
    category: 'Web design'
  },
  {
    src: 'assets/certs/cert-13-wscube-digital-marketing-ai.webp',
    title: 'How to Start a Career in Digital Marketing with AI in 2026',
    issuer: 'WsCube Tech',
    date: 'March 2026',
    category: 'Career'
  },
  {
    src: 'assets/certs/cert-14-wscube-ai-marketing.webp',
    title: 'Dominate the Market with Advanced AI Marketing Skills',
    issuer: 'WsCube Tech',
    date: 'March 2026',
    category: 'Career'
  },
  {
    src: 'assets/certs/cert-15-wscube-ai-first-developer.webp',
    title: 'Masterclass: Want To Become AI-First Developer in 2026?',
    issuer: 'WsCube Tech',
    date: 'March 2026',
    category: 'AI'
  },
  {
    src: 'assets/certs/cert-16-cisco-network-technician.webp',
    title: 'Network Technician Career Path Exam',
    issuer: 'Cisco Networking Academy (MOBA CyberSafety Academy)',
    date: 'March 2026',
    category: 'Cybersecurity'
  },
  {
    src: 'assets/certs/cert-17-devtown-story-dynamic-programming-msit.webp',
    title: 'Story to Dynamic Programming',
    issuer: 'DevTown & Microsoft Student Chapter MSIT',
    date: 'March 2026',
    category: 'Programming',
    verifyUrl: 'https://cert.devtown.in/verify/1VJvnJ'
  },
  {
    src: 'assets/certs/cert-18-devtown-story-dynamic-programming-gdg.webp',
    title: 'Story to Dynamic Programming',
    issuer: 'DevTown & Google Developer Groups On Campus VIT-AP',
    date: 'March 2026',
    category: 'Programming',
    verifyUrl: 'https://cert.devtown.in/verify/26QkoX'
  },
  {
    src: 'assets/certs/cert-19-devtown-story-dynamic-programming-msme.webp',
    title: 'Story to Dynamic Programming',
    issuer: 'DevTown & MSME StartUp India',
    date: 'March 2026',
    category: 'Programming',
    verifyUrl: 'https://cert.devtown.in/verify/Z1gfF8E'
  },
  {
    src: 'assets/certs/cert-20-devtown-genai-chatbot-gdg.webp',
    title: 'Generative AI Chatbot',
    issuer: 'DevTown & Google Developer Groups On Campus VIT-AP',
    date: 'March 2026',
    category: 'AI',
    verifyUrl: 'https://cert.devtown.in/verify/1q37Ct'
  },
  {
    src: 'assets/certs/cert-21-devtown-genai-chatbot-msit.webp',
    title: 'Generative AI Chatbot',
    issuer: 'DevTown & Microsoft Student Chapter MSIT',
    date: 'March 2026',
    category: 'AI',
    verifyUrl: 'https://cert.devtown.in/verify/28qoXc'
  },
  {
    src: 'assets/certs/cert-22-devtown-genai-chatbot-msme.webp',
    title: 'Generative AI Chatbot',
    issuer: 'DevTown & MSME StartUp India',
    date: 'March 2026',
    category: 'AI',
    verifyUrl: 'https://cert.devtown.in/verify/Xpuvi'
  },
  {
    src: 'assets/certs/cert-23-wscube-full-stack-career.webp',
    title: 'Masterclass: High-Growth Tech Career As A Full Stack Developer',
    issuer: 'WsCube Tech',
    date: 'February 2026',
    category: 'Web design'
  },
  {
    src: 'assets/certs/cert-24-wscube-cybersecurity-expert.webp',
    title: 'Masterclass: Become A Cybersecurity Expert in 2026',
    issuer: 'WsCube Tech',
    date: 'February 2026',
    category: 'Cybersecurity'
  },
  {
    src: 'assets/certs/cert-25-devtown-red-team-vs-blue-team.webp',
    title: 'Red Team vs Blue Team',
    issuer: 'DevTown & MSME StartUp India',
    date: 'February 2026',
    category: 'Cybersecurity',
    verifyUrl: 'https://cert.devtown.in/verify/ZyTCCz'
  },
  {
    src: 'assets/certs/cert-26-devtown-appreciation-feb-2026.webp',
    title: 'Certificate of Appreciation',
    issuer: 'DevTown',
    date: 'February 2026',
    category: 'Leadership',
    verifyUrl: 'https://cert.devtown.in/verify/Z28ubjE'
  },
  {
    src: 'assets/certs/cert-27-wscube-data-analytics-career.webp',
    title: 'Roadmap to a Data Analytics Career in 2026',
    issuer: 'WsCube Tech',
    date: 'February 2026',
    category: 'Data'
  },
  {
    src: 'assets/certs/cert-28-umd-ai-career-empowerment.webp',
    title: 'AI and Career Empowerment',
    issuer: 'University of Maryland Robert H. Smith School of Business',
    date: 'January 2026',
    category: 'AI'
  },
  {
    src: 'assets/certs/cert-29-forage-aws-solutions-architecture.webp',
    title: 'AWS Solutions Architecture Job Simulation',
    issuer: 'Forage',
    date: 'January 2026',
    category: 'Programming'
  },
  {
    src: 'assets/certs/cert-30-forage-deloitte-technology.webp',
    title: 'Deloitte Technology Job Simulation',
    issuer: 'Forage',
    date: 'January 2026',
    category: 'Programming'
  }
];
