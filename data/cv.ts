export const profile = {
  name: 'Felipe Silva',
  title: 'Senior Software Engineer (.NET / Full-Stack)',
  focus: ['C#', '.NET', 'React', 'Azure', 'AWS'] as const,
  resumeFocus:
    'C# | .NET 8 | ASP.NET Core | React | Azure | SQL Server | PostgreSQL | Kubernetes',
  tagline:
    'I build and operate .NET, React, Azure, and AWS systems that carry real production load. At IQVIA that includes .NET 8 REST APIs, microservices, SQL Server, MongoDB, PostgreSQL, and React operator UIs. Kubernetes is part of the IQVIA and Afya work.',
  company: 'IQVIA',
  location: 'Spain',
  siteUrl: 'https://felipewrsilva.dev',
  seoTitle:
    'Felipe Silva | Senior Software Engineer (.NET / Full-Stack) | Spain, Remote',
  seoDescription:
    'Senior .NET and full-stack engineer in Spain with 10+ years in C# and REST APIs. SQL Server at Fidelis and IQVIA. ASP.NET Core, React, Azure, AWS, PostgreSQL, Kubernetes, MongoDB, CI/CD, healthcare data, security, and SaaS. Covers EU hours with US Eastern overlap.',
  contactBrief:
    'Send the role, stack, and timezone you need covered. I reply within one business day.',
  phone: '+34 657 99 00 70',
  phoneHref: 'tel:+34657990070',
  email: 'contact@felipewrsilva.dev',
  emailHref: 'mailto:contact@felipewrsilva.dev',
  linkedin: 'https://linkedin.com/in/felipewrsilva',
  github: 'https://github.com/felipewrsilva',
  resumePdf: '/felipe-silva-resume.pdf',
  onePagerPdf: '/felipe-silva-one-pager.pdf',
}

export const summary = [
  'Senior .NET and full-stack engineer in Spain with 10+ years in C# and REST APIs. SQL Server at Fidelis and IQVIA. At IQVIA I ship .NET 8 APIs, microservices, and React UIs with ASP.NET Core, AWS, Azure, MongoDB, RabbitMQ, Wolverine, PostgreSQL, and Kubernetes. Earlier roles used Kafka, Azure Service Bus, MassTransit, Redis, and MySQL. Delivery includes CI/CD, NUnit, xUnit, Playwright at IQVIA, DDD, and legacy modernization.',
]

export const resumeSkills = {
  Languages: ['C#', 'SQL', 'T-SQL', 'TypeScript', 'JavaScript', 'Go'],
  Backend: [
    '.NET',
    '.NET Core',
    '.NET 8',
    'ASP.NET Core',
    'ASP.NET Core Web API',
    'Web API',
    'REST APIs',
    'Entity Framework Core',
    'EF Core',
    'ASP.NET Core Identity',
    'ASP.NET Identity',
    'DDD',
    'CQRS',
    'Clean Architecture',
    'Microservices',
    'Docker',
    'Node.js',
  ],
  Frontend: ['React', 'Next.js', 'Angular', 'TypeScript', 'Razor Pages', 'jQuery'],
  'Cloud & data': [
    'SQL Server',
    'PostgreSQL',
    'MySQL',
    'Azure',
    'Azure SQL',
    'AWS',
    'MongoDB',
    'Redis',
    'RabbitMQ',
    'Azure Service Bus',
    'MassTransit',
    'Wolverine',
    'Kafka',
    'Kubernetes',
  ],
  Delivery: [
    'GitLab CI/CD',
    'Azure DevOps',
    'NUnit',
    'xUnit',
    'Playwright',
    'Code review',
    'Mentoring',
    'Legacy modernization',
    'AI-assisted development',
  ],
} as const

export const industries = [
  'Healthcare',
  'Education',
  'SaaS',
  'Enterprise security',
]

export type CaseStudy = {
  id: string
  client: string
  industry: string
  title: string
  problem: string
  constraint: string
  approach: string
  tradeOff: string
  result: string
  outcomes: readonly string[]
}

export const cases: readonly CaseStudy[] = [
  {
    id: 'iqvia-ingestion',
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
  },
  {
    id: 'iqvia-extract',
    client: 'IQVIA',
    industry: 'Healthcare technology',
    title: 'Live healthcare extract path in Go, Azure Functions, and Databricks',
    problem:
      'A live healthcare extract path depended on SSIS and a manual CSV path. Routine production support stayed heavy on that route.',
    constraint:
      'The replacement had to become the live extract path used in production, not a side experiment.',
    approach:
      'I shipped a live extract path in Go, Azure Functions, Blob Storage, and Databricks.',
    tradeOff:
      'The new path replaced SSIS and the manual CSV path as the routine route.',
    result:
      'Routine production support time fell by 75%.',
    outcomes: [
      'Shipped a live extract path in Go, Azure Functions, Blob Storage, and Databricks',
      'Replaced SSIS and a manual CSV path',
      'Cut routine production support time by 75%',
    ],
  },
  {
    id: 'afya-checkout',
    client: 'Afya',
    industry: 'Healthcare education',
    title: 'Checkout, payments, and revenue integrations under burst traffic',
    problem:
      'Checkout, payments, and revenue integrations had to keep contract and installment payloads consistent across mixed one-shot and recurring orders, including under burst traffic.',
    constraint:
      'The work covered checkout, Payment Layer, Salesforce, and TOTVS RM, with lock-aware retry and requeue on the sync paths.',
    approach:
      'I owned checkout and post-purchase revenue in TypeScript, React, Node.js serverless, MongoDB, and AWS, and led unified and bundle commerce across those integrations.',
    tradeOff:
      'The change modernized the AWS path and used a zero-downtime cutover rather than a stop-the-world replacement.',
    result:
      'Conversions rose by 12% and checkout throughput rose by more than 80%. Salesforce coupon sync DLQ peaks fell from about 15k messages to the low hundreds, and the recurring-payment SQS DLQ stayed at zero backlog.',
    outcomes: [
      'Operated about 200k+ monthly order and contract sync events to Salesforce and Payment Layer, plus about 60k to 90k RM installment syncs',
      'Cut Salesforce coupon sync DLQ peaks from about 15k messages to the low hundreds',
      'Kept the recurring-payment SQS DLQ at zero backlog',
      'Raised conversions by 12% and checkout throughput by more than 80%',
    ],
  },
]

export const featuredCase = cases[0]

export const onePager = {
  headline: 'Senior .NET engineer for production backends under load',
  positioning:
    'I build and operate C#, .NET, SQL Server, AWS, and React systems. The public proof is healthcare data at IQVIA and checkout and payments at Afya. I work remotely from Spain on B2B contracts outside the Spain market.',
  proofs: [
    'IQVIA: largest-file runtime on a .NET and SQL Server ingestion path fell from 3+ hours or failure to under 20 minutes.',
    'IQVIA: a live Go, Azure Functions, Blob Storage, and Databricks extract path replaced SSIS and a manual CSV path, and cut routine production support time by 75%.',
    'Afya: checkout modernization raised conversions by 12% and checkout throughput by more than 80%, with a zero-downtime cutover.',
  ],
  stack:
    'C#, .NET 8, ASP.NET Core, SQL Server, PostgreSQL, React, AWS, Azure, and RabbitMQ. Kubernetes is part of the IQVIA and Afya work.',
  availability:
    'Remote from Spain. B2B. EU hours, with US Eastern overlap. English C2. Spanish conversational.',
} as const

export const technologies = {
  Languages: ['C#', 'SQL', 'T-SQL', 'TypeScript', 'JavaScript', 'Go'],
  Backend: [
    '.NET',
    '.NET Core',
    '.NET 8',
    'ASP.NET Core',
    'ASP.NET Core Web API',
    'REST APIs',
    'Entity Framework Core',
    'Razor Pages',
    'ASP.NET Core Identity',
    'DDD',
    'CQRS',
    'Clean Architecture',
    'Microservices',
    'Docker',
    'Kubernetes',
    'Node.js',
    'GitLab CI/CD',
    'Azure DevOps',
    'NUnit',
    'xUnit',
    'Playwright',
  ],
  Frontend: ['TypeScript', 'React', 'Next.js', 'Angular', 'JavaScript', 'jQuery'],
  'Cloud & data': [
    'SQL Server',
    'PostgreSQL',
    'MySQL',
    'Azure',
    'Azure SQL',
    'Azure App Service',
    'Azure Functions',
    'Azure Blob Storage',
    'Azure Service Bus',
    'Databricks',
    'MongoDB',
    'Redis',
    'RabbitMQ',
    'MassTransit',
    'Wolverine',
    'Kafka',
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
      'Full-stack and backend engineer for high-volume healthcare data. Stack across the role: C#, ASP.NET Core Web API, TypeScript, Razor Pages, Entity Framework Core, ASP.NET Core Identity, SQL Server, T-SQL, PostgreSQL, MySQL, Redis, RabbitMQ, Kubernetes, microservices, DDD, Clean Architecture, CQRS, REST APIs, Azure App Service, Azure Functions, AWS (Lambda, SQS, SNS, S3, ECS, Fargate, EC2, API Gateway, CloudWatch, RDS), Docker, GitLab CI/CD, Azure DevOps, NUnit, and xUnit. Later work added React and Next.js operator UIs, MongoDB, Playwright, .NET 8, and Wolverine.',
    bullets: [
      'Cut largest-file runtime from 3+ hours or failure to under 20 minutes on a C#, .NET, Entity Framework Core, and SQL Server ingestion path under deadlock and timeout pressure.',
      'Built ASP.NET Core Web API services and React and Next.js operator UIs with TypeScript for the last 5 years. Modernized older operator screens and improved UI flow and performance. Also shipped Razor Pages tooling with Identity, CQRS, jQuery, and AdminLTE, and maintained Angular screens.',
      'Worked on microservices and distributed APIs, and took part in designing and splitting those services. Ship .NET 8 APIs with PostgreSQL, MySQL, Redis, Kubernetes, and Wolverine.',
      'Used AWS Lambda, SQS, SNS, S3, ECS, Fargate, EC2, API Gateway, CloudWatch, and RDS with the .NET platform.',
      'Used MongoDB in production for the last 5 years: collection modeling, indexes, and query performance.',
      'Used RabbitMQ and event-driven flows with retries and dead-letter queues.',
      'Shipped a live extract path in Go, Azure Functions, Blob Storage, and Databricks that replaced SSIS and a manual CSV path. Cut routine production support time by 75%.',
      'Ran GitLab CI/CD and Azure DevOps, with NUnit and xUnit tests, DDD, and legacy modernization. Later IQVIA work also used Playwright.',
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
      'Backend engineer on a cross-platform enterprise security product. Stack: C#, .NET, ASP.NET, SQL Server, REST APIs, AWS Lambda, SNS, SQS, MFA, DDD, NUnit, and xUnit. Security work followed OWASP practices.',
    bullets: [
      'Led the backend OS migration so the product ran in customer environments that previously blocked upgrades.',
      'Built partner REST APIs in C#, .NET, ASP.NET, and SQL Server, and moved async work to AWS Lambda, SNS, and SQS service boundaries, cutting recurring integration defects.',
      'Implemented or integrated MFA. Applied OWASP security practices, DDD, NUnit, xUnit, and legacy modernization.',
    ],
  },
  {
    company: 'Afya',
    role: 'Senior Software Engineer',
    period: 'May 2017 - March 2018',
    industry: 'Healthcare education',
    audience: 'Healthcare education checkout, payments, and revenue integrations',
    overview:
      'Full-stack engineer on checkout, payments, and revenue integrations. Stack: TypeScript, React, Node.js, MongoDB, PostgreSQL, MySQL, Redis, RabbitMQ, Kafka, Azure Service Bus, MassTransit, Kubernetes, REST APIs, AWS Lambda, SQS, Salesforce, Payment Layer, and TOTVS RM.',
    bullets: [
      'Owned checkout and post-purchase revenue (discounts, coupons, payment rules) in TypeScript, React, Node.js serverless, MongoDB, and AWS, including payments, contracts, and production support.',
      'Led unified and bundle commerce across checkout, Payment Layer, Salesforce, and TOTVS RM so mixed one-shot plus recurring orders kept consistent contract and installment payloads.',
      'Operated ~200k+ monthly order and contract sync events to Salesforce and Payment Layer, plus ~60k-90k RM installment syncs, with lock-aware retry and requeue.',
      'Cut Salesforce coupon sync DLQ peaks from ~15k messages to the low hundreds under burst traffic, and kept the recurring-payment SQS DLQ at zero backlog.',
      'Raised conversions by 12% and checkout throughput by more than 80% after an AWS modernization and zero-downtime cutover.',
      'Used PostgreSQL, MySQL, Redis, RabbitMQ, Kafka, Azure Service Bus, MassTransit, and Kubernetes. Applied DDD, NUnit, xUnit, and legacy modernization.',
    ],
  },
  {
    company: 'Levilo',
    role: 'Software Engineer',
    period: 'February 2016 - April 2017',
    industry: 'SaaS',
    audience: 'Desktop-to-SaaS migration clients',
    overview:
      'Full-stack engineer who kept the original desktop product and migrated it to a SaaS web platform. Stack: ASP.NET MVC, Razor views, jQuery, AdminLTE, PostgreSQL, MySQL, Redis, RabbitMQ, Kafka, Azure Service Bus, and MassTransit.',
    bullets: [
      'Kept the original desktop product and re-architected it as SaaS on ASP.NET MVC, Razor views, jQuery, and AdminLTE. Monthly churn fell from 18% to 3%.',
      'Operated cloud infrastructure for 5,000+ client operations. Used PostgreSQL, MySQL, Redis, RabbitMQ, Kafka, Azure Service Bus, and MassTransit, with DDD, NUnit, xUnit, and legacy modernization.',
    ],
  },
  {
    company: 'Senac',
    role: 'Software Engineer',
    period: 'January 2015 - January 2016',
    industry: 'Education',
    audience: 'Students paying invoices and tuition',
    overview:
      'Full-stack engineer for education payment tools and self-service invoice flows. Stack: ASP.NET on the .NET Framework, ASP.NET Identity, PostgreSQL, MySQL, Redis, RabbitMQ, Kafka, Azure Service Bus, and MassTransit.',
    bullets: [
      'Launched student payments with ASP.NET Identity on the .NET Framework and replaced manual invoice support with self-service. Used PostgreSQL, MySQL, Redis, RabbitMQ, Kafka, Azure Service Bus, MassTransit, DDD, NUnit, xUnit, and legacy modernization.',
    ],
  },
]

export const education = [
  {
    institution: 'University of Sao Paulo (USP)',
    degree: "Bachelor's degree in Information Systems",
    period: 'January 2019 - December 2022',
  },
]

export const certifications = [
  {
    name: 'EF SET English Certificate (C2 Proficient)',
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
  { label: 'Profile', href: '#profile' },
  { label: 'Work', href: '#featured' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
