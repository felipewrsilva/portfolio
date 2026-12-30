export const profile = {
  name: 'Felipe Silva',
  title: 'Senior Software Engineer',
  focus: ['Root cause', 'Automation', 'Architecture', 'AI'] as const,
  resumeFocus: 'C# | .NET | React | SQL | Azure | AWS',
  tagline:
    'I find the real problem, fix it at the root, and automate the routine when the return is worth it.',
  currentWork: 'Pharmacy and hospital data ingestion',
  company: 'IQVIA',
  location: 'Spain',
  siteUrl: 'https://felipewrsilva.dev',
  seoTitle:
    'Felipe Silva | Senior Software Engineer | Spain',
  seoDescription:
    'Senior software engineer in Spain. I solve production problems at the root, automate routines with a clear return, and design systems sized to the need.',
  contactBrief:
    'Send the role, the problem, and the timezone. I reply within one business day.',
  phone: '+34 657 99 00 70',
  phoneHref: 'tel:+34657990070',
  email: 'contact@felipewrsilva.dev',
  emailHref: 'mailto:contact@felipewrsilva.dev',
  linkedin: 'https://linkedin.com/in/felipewrsilva',
  github: 'https://github.com/felipewrsilva',
  resumePdf: '/felipe-silva-resume.pdf',
}

export const summary = [
  'Senior Software Engineer in Spain with 10+ years building production systems. At IQVIA I work on pharmacy and hospital data ingestion under very large volume, and on legacy systems when a replacement is the right move. Earlier roles covered payments, enterprise security, and SaaS.',
]

export const about = {
  lead: 'Senior Software Engineer in Spain, currently at IQVIA. I work on pharmacy and hospital data ingestion, and on legacy systems when they need a replacement sized to the need.',
  body: 'I like work that is clear, viable, and a little more elegant than it needs to be. I use AI in the daily craft, and I keep specializing so the next hard problem meets a sharper engineer.',
} as const

export const practice = [
  {
    title: 'Start at the root',
    body: 'A symptom is a clue. I stay with the incident until the real cause is named, then I fix that.',
  },
  {
    title: 'Automate when it pays',
    body: 'If a task repeats, I look for the cheapest reliable way to stop repeating it. Return first. Automation is a tool.',
  },
  {
    title: 'Size the solution',
    body: 'I design for the need in front of me. Clean enough to last. Small enough to ship.',
  },
  {
    title: 'Stay ready',
    body: 'Day-to-day effort is the baseline. I also keep learning, including how to work well with AI, so later work stays within reach.',
  },
] as const

export const proofs = [
  {
    client: 'IQVIA',
    title: 'Large files that used to fail now finish',
    body: 'A pharmacy and hospital ingestion path kept collapsing under load. I stabilized it without rewriting the platform around it.',
    result: 'Largest-file runtime fell from 3+ hours or failure to under 20 minutes.',
  },
  {
    client: 'IQVIA',
    title: 'A heavy routine became a live path',
    body: 'Extract work depended on a manual production routine. I replaced that routine with a path that runs in production.',
    result: 'Routine production support time fell by 75%.',
  },
  {
    client: 'Afya',
    title: 'Checkout held under burst traffic',
    body: 'Payments and revenue sync had to stay consistent when order volume spiked. I owned that path through a zero-downtime cutover.',
    result: 'Conversions rose 12%. Checkout throughput rose more than 80%.',
  },
] as const

export const skills = {
  Languages: ['C#', 'TypeScript', 'SQL'],
  Backend: ['.NET', 'ASP.NET Core', 'REST APIs'],
  Frontend: ['React'],
  'Cloud and data': ['SQL Server', 'PostgreSQL', 'Azure', 'AWS'],
  Delivery: ['Docker', 'Kubernetes', 'CI/CD'],
} as const

export const resumeSkills = skills
export const technologies = skills

export type ExperienceRole = {
  company: string
  role: string
  period: string
  industry: string
  audience: string
  overview: string
  siteLine: string
  bullets: string[]
}

export const experience: ExperienceRole[] = [
  {
    company: 'IQVIA',
    role: profile.title,
    period: 'November 2019 - Present',
    industry: 'Healthcare data',
    audience: 'Pharmaceutical and healthcare data customers',
    overview:
      'Senior engineer for pharmacy and hospital data ingestion. Legacy systems, replacement design, APIs, and operator tools.',
    siteLine:
      'Pharmacy and hospital data ingestion under very large volume. Legacy systems and replacement work when the current design no longer fits.',
    bullets: [
      'Own pharmacy and hospital data ingestion that has to keep running under very large volume.',
      'Cut largest-file runtime from 3+ hours or failure to under 20 minutes on a high-volume ingestion path.',
      'Work across legacy systems and shape replacement systems when the current design no longer fits the need.',
      'Shipped a live extract path that replaced a manual production routine. Cut routine support time by 75%.',
      'Built and maintained APIs and operator UIs, and improved older screens.',
      'Act as a technical reference for peers on production RCA and delivery standards.',
    ],
  },
  {
    company: 'Fidelis Security',
    role: 'Software Engineer',
    period: 'April 2018 - October 2019',
    industry: 'Enterprise security',
    audience: 'Enterprise customers on multiple operating systems',
    overview:
      'Backend engineer on a cross-platform enterprise security product.',
    siteLine:
      'Enterprise security product. Backend migration, partner APIs, and MFA.',
    bullets: [
      'Led the backend OS migration so the product ran in customer environments that previously blocked upgrades.',
      'Built partner APIs and moved async work behind clearer service boundaries, cutting recurring integration defects.',
      'Implemented MFA and applied secure development practices.',
    ],
  },
  {
    company: 'Afya',
    role: 'Software Engineer',
    period: 'May 2017 - March 2018',
    industry: 'Healthcare education',
    audience: 'Healthcare education checkout, payments, and revenue integrations',
    overview:
      'Full-stack engineer on checkout, payments, and revenue integrations.',
    siteLine:
      'Checkout, payments, and revenue integrations for healthcare education.',
    bullets: [
      'Owned checkout and post-purchase revenue, including payments, contracts, and production support.',
      'Led unified and bundle commerce so mixed one-shot and recurring orders stayed consistent across payment and finance systems.',
      'Operated high-volume order and installment sync, with retry and requeue under burst traffic.',
      'Cut coupon sync failure peaks and kept the recurring-payment backlog at zero.',
      'Raised conversions by 12% and checkout throughput by more than 80% after a zero-downtime cutover.',
    ],
  },
  {
    company: 'Levilo',
    role: 'Junior Software Engineer',
    period: 'February 2016 - April 2017',
    industry: 'SaaS',
    audience: 'Desktop-to-SaaS migration clients',
    overview:
      'Full-stack engineer who kept the original desktop product and migrated it to SaaS.',
    siteLine:
      'Desktop product moved to SaaS, with cloud operations for client work.',
    bullets: [
      'Kept the original desktop product and re-architected it as SaaS.',
      'Operated cloud infrastructure for client operations.',
    ],
  },
  {
    company: 'Senac',
    role: 'Software Engineer Intern',
    period: 'January 2015 - January 2016',
    industry: 'Education',
    audience: 'Students paying invoices and tuition',
    overview:
      'Intern on education payment tools and self-service invoice flows.',
    siteLine:
      'Student payments and self-service invoices for education.',
    bullets: [
      'Launched student payments and replaced manual invoice support with self-service.',
    ],
  },
]

export const education = [
  {
    institution: 'University of Sao Paulo, USP',
    degree: "Bachelor's degree in Information Systems",
    period: 'January 2019 - December 2022',
  },
]

export const certifications = [
  {
    name: 'EF SET English Certificate, C2 Proficient',
    issuer: 'EF SET',
    date: 'December 2025',
  },
] as const

export const languages = [
  { name: 'English', level: 'C2' },
  { name: 'Portuguese', level: 'Native' },
  { name: 'Spanish', level: 'Conversational' },
] as const

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'How I work', href: '#practice' },
  { label: 'Work', href: '#featured' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]
