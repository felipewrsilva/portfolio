export const profile = {
  name: 'Felipe Silva',
  title: 'Senior Software Engineer (.NET / Full-Stack)',
  focus: ['C#', '.NET', 'React', 'AWS', 'SQL Server'] as const,
  resumeFocus:
    'C# | .NET | ASP.NET Core | REST APIs | React | AWS | SQL Server | MongoDB | TypeScript | Docker | CI/CD',
  tagline:
    'I build and operate .NET, React, and AWS systems that carry real production load. At IQVIA that includes REST APIs, microservices, SQL Server, MongoDB, and React operator UIs. At Afya the work was checkout and revenue integrations on Next.js and AWS.',
  company: 'IQVIA',
  location: 'Madrid, Spain',
  siteUrl: 'https://felipewrsilva.dev',
  seoTitle:
    'Felipe Silva | Senior Software Engineer (.NET) | Madrid, Remote EU/US',
  seoDescription:
    'Senior .NET engineer in Madrid with 10+ years in C#, ASP.NET Core, SQL Server, and REST APIs. React, AWS, MongoDB, CI/CD, healthcare data, security, and SaaS. Covers EU hours with US Eastern overlap.',
  contactBrief:
    'Send the role, stack, and timezone you need covered. I reply within one business day.',
  phone: '+34 657 99 00 70',
  phoneHref: 'tel:+34657990070',
  email: 'contact@felipewrsilva.dev',
  emailHref: 'mailto:contact@felipewrsilva.dev',
  linkedin: 'https://linkedin.com/in/felipewrsilva',
  github: 'https://github.com/felipewrsilva',
  resumePdf: '/felipe-silva-resume.pdf',
}

export const summary = [
  'Senior .NET engineer in Madrid with 10+ years in C#, ASP.NET Core, SQL Server, and REST APIs. At IQVIA I design and ship .NET APIs, microservices, and React and Next.js operator UIs, with AWS, MongoDB, SQL Server, and event-driven RabbitMQ flows. I own production delivery end to end: Azure, CI/CD, code review, incident work, and mentoring. Earlier, at Afya, I worked on checkout, payments, and Salesforce/RM integrations in React, Next.js, and TypeScript. Day-to-day delivery includes AI coding assistants on .NET work.',
]

export const resumeSkills = {
  Languages: ['C#', 'SQL', 'T-SQL', 'TypeScript', 'JavaScript'],
  Backend: [
    '.NET',
    'ASP.NET Core',
    'Web API',
    'REST APIs',
    'EF Core',
    'Identity',
    'CQRS',
    'Clean Architecture',
    'Microservices',
    'Docker',
    'Node.js',
  ],
  Frontend: ['React', 'Next.js', 'TypeScript', 'Razor Pages', 'jQuery'],
  'Cloud & data': [
    'SQL Server',
    'Azure (App Service, Functions, Blob, SQL)',
    'AWS (Lambda, SQS, SNS, S3, ECS, Fargate, EC2, RDS)',
    'MongoDB',
    'RabbitMQ',
  ],
  Delivery: [
    'GitLab CI/CD',
    'Azure DevOps',
    'Code review',
    'Mentoring',
    'AI-assisted development',
  ],
} as const

export const industries = [
  'Healthcare',
  'Education',
  'SaaS',
  'Enterprise security',
]

export const featuredCase = {
  client: 'IQVIA',
  industry: 'Healthcare technology',
  title: 'High-volume healthcare file ingestion on .NET and SQL\u00A0Server',
  problem:
    'A high-volume C#, .NET, Entity Framework Core, and SQL\u00A0Server ingestion path failed under load. SQL deadlocks and timeouts were common. The largest files took three hours or more, or never finished.',
  constraint:
    'Throughput had to rise without rewriting the surrounding platform or breaking downstream consumers that already depended on the same tables and contracts.',
  approach:
    'I stabilized the live C#, .NET, Entity Framework Core, and SQL\u00A0Server file path so concurrent large-file loads no longer collapsed into deadlocks, timeouts, and multi-hour or failed runs.',
  tradeOff:
    'The fix stayed inside the existing ingestion estate rather than replacing it with a new pipeline and a full cutover.',
  result:
    'Largest-file runtime dropped from three-plus hours or failure to under 20 minutes. The path now ingests dozens of very large files per hour under production volume.',
  outcomes: [
    'Stabilized a production .NET and SQL\u00A0Server ingestion path under deadlock and timeout pressure',
    'Cut largest-file runtime from 3+ hours or failure to under 20 minutes',
    'Kept dozens of very large files per hour moving through the same estate',
    'Avoided a platform rewrite while restoring reliable throughput',
  ],
}

export const technologies = {
  Languages: ['C#', 'SQL', 'T-SQL', 'TypeScript', 'JavaScript', 'Go'],
  Backend: [
    '.NET',
    'ASP.NET Core',
    'ASP.NET Core Web API',
    'REST APIs',
    'Entity Framework Core',
    'Razor Pages',
    'ASP.NET Core Identity',
    'CQRS',
    'Clean Architecture',
    'Microservices',
    'Docker',
    'Node.js',
    'GitLab CI/CD',
    'Azure DevOps',
  ],
  Frontend: ['TypeScript', 'React', 'Next.js', 'JavaScript', 'jQuery'],
  'Cloud & data': [
    'SQL Server',
    'Azure',
    'Azure SQL',
    'Azure App Service',
    'Azure Functions',
    'Azure Blob Storage',
    'Databricks',
    'MongoDB',
    'RabbitMQ',
    'AWS',
    'AWS Lambda',
    'AWS SNS',
    'AWS SQS',
    'AWS S3',
    'AWS ECS',
    'AWS Fargate',
    'AWS EC2',
    'AWS API Gateway',
    'AWS CloudWatch',
    'AWS RDS',
  ],
} as const

export type ExperienceRole = {
  company: string
  role: string
  period: string
  industry: string
  audience: string
  overview: string
  bullets: string[]
}

export const experience: ExperienceRole[] = [
  {
    company: 'IQVIA',
    role: 'Senior Software Engineer',
    period: 'November 2019 - Present',
    industry: 'Healthcare technology',
    audience: 'Pharmaceutical and healthcare data customers',
    overview:
      'Full-stack and backend engineer for high-volume healthcare data. Stack: C#, .NET, ASP.NET Core Web API, React, Next.js, TypeScript, Razor Pages, Entity Framework Core, ASP.NET Core Identity, SQL Server, T-SQL, MongoDB, RabbitMQ, microservices, Clean Architecture, CQRS, REST APIs, Azure App Service, Azure Functions, AWS (Lambda, SQS, SNS, S3, ECS, Fargate, EC2, API Gateway, CloudWatch, RDS), Docker, GitLab CI/CD, and Azure DevOps.',
    bullets: [
      'Cut largest-file runtime from 3+ hours or failure to under 20 minutes on a C#, .NET, EF Core, and SQL Server ingestion path under deadlock and timeout pressure.',
      'Built ASP.NET Core REST APIs and production operator UIs in React and Next.js with TypeScript for the last 5 years. Modernized older operator screens and improved UI flow and performance. Also shipped Razor Pages tooling with Identity, CQRS, jQuery, and AdminLTE.',
      'Worked on microservices and distributed APIs, and took part in designing and splitting those services.',
      'Used AWS Lambda, SQS, SNS, S3, ECS, Fargate, EC2, API Gateway, CloudWatch, and RDS with the .NET platform.',
      'Used MongoDB in production for the last 5 years: collection modeling, indexes, and query performance.',
      'Used RabbitMQ and event-driven flows with retries and dead-letter queues.',
      'Shipped a live extract path in Go, Azure Functions, Blob Storage, and Databricks that replaced SSIS and a manual CSV path. Cut routine production support time by 75%.',
      'Ran GitLab CI/CD and Azure DevOps for app and SQL Server schema delivery, with code review on the same path as application changes.',
      'Mentored peers on production RCA and delivery standards while owning live ingestion and extract paths under volume.',
    ],
  },
  {
    company: 'Fidelis Security',
    role: 'Senior Software Engineer',
    period: 'April 2018 - October 2019',
    industry: 'Enterprise security',
    audience: 'Enterprise customers on multiple operating systems',
    overview:
      'Backend engineer on a cross-platform enterprise security product. Partner REST APIs and event-driven AWS services with Lambda, SNS, and SQS across service boundaries.',
    bullets: [
      'Led the backend OS migration so the product ran in customer environments that previously blocked upgrades.',
      'Built partner REST APIs and moved async work to AWS Lambda, SNS, and SQS service boundaries, cutting recurring integration defects.',
      'Implemented or integrated MFA on the enterprise security product.',
    ],
  },
  {
    company: 'Afya',
    role: 'Senior Software Engineer',
    period: 'May 2017 - March 2018',
    industry: 'Healthcare education',
    audience: 'Healthcare education checkout, payments, and revenue integrations',
    overview:
      'Full-stack engineer on checkout, payments, and revenue integrations. Stack: TypeScript, Next.js, React, Node.js, MongoDB, REST APIs, AWS Lambda, SQS, Salesforce, Payment Layer, and TOTVS RM.',
    bullets: [
      'Owned checkout and post-purchase revenue (discounts, coupons, payment rules) in TypeScript, Next.js, React, Node.js serverless, MongoDB, and AWS, including payments, contracts, and production support.',
      'Led unified and bundle commerce across checkout, Payment Layer, Salesforce, and TOTVS RM so mixed one-shot plus recurring orders kept consistent contract and installment payloads.',
      'Operated ~200k+ monthly order and contract sync events to Salesforce and Payment Layer, plus ~60k-90k RM installment syncs, with lock-aware retry and requeue.',
      'Cut Salesforce coupon sync DLQ peaks from ~15k messages to the low hundreds under burst traffic, and kept the recurring-payment SQS DLQ at zero backlog.',
      'Raised conversions by 12% and checkout throughput by more than 80% after an AWS modernization and zero-downtime cutover.',
    ],
  },
  {
    company: 'Levilo',
    role: 'Software Engineer',
    period: 'February 2016 - April 2017',
    industry: 'SaaS',
    audience: 'Desktop-to-SaaS migration clients',
    overview:
      'Full-stack engineer who migrated a desktop product to a SaaS web platform. Stack: ASP.NET, Razor Pages, jQuery, and AdminLTE.',
    bullets: [
      'Re-architected a desktop product as SaaS on ASP.NET Razor Pages, jQuery, and AdminLTE. Monthly churn fell from 18% to 3%.',
      'Operated cloud infrastructure for more than 5,000 active client operations during the cutover.',
    ],
  },
  {
    company: 'Senac',
    role: 'Software Engineer',
    period: 'January 2015 - January 2016',
    industry: 'Education',
    audience: 'Students paying invoices and tuition',
    overview:
      'Full-stack engineer for education payment tools and self-service invoice flows. Stack: ASP.NET Core and ASP.NET Core Identity.',
    bullets: [
      'Launched student payments with ASP.NET Core Identity and replaced manual invoice support with self-service.',
    ],
  },
]

export const education = [
  {
    institution: 'University of Sao Paulo (USP)',
    degree: "Bachelor's degree in Information Systems",
    period: 'January 2019 - December 2022',
  },
  {
    institution: 'Sorocaba College of Engineering (Facens)',
    degree: 'Computer Engineering',
    period: 'January 2014 - December 2018',
  },
]

export const languages = [
  { name: 'English', level: 'C2' },
  { name: 'Portuguese', level: 'Native' },
  { name: 'Spanish', level: 'Conversational' },
] as const

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#featured' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
