export const LINKEDIN_URL = 'https://www.linkedin.com/in/saleemakhtar-it/'

export const RESUME_HREF = `${import.meta.env.BASE_URL}Saleem-Akhtar-Mohammed-Resume.pdf`

export const pillars = [
  { id: 'strategy', label: 'Strategy', detail: 'Plans, scope, and resources set before delivery starts.' },
  { id: 'execution', label: 'Execution', detail: 'On-time technology delivery across engineering and business teams.' },
  { id: 'governance', label: 'Governance', detail: 'ESC alignment, RAID logs, and change control.' },
  { id: 'value', label: 'Value outcomes', detail: 'Work tied to business goals, with blockers cleared early.' },
] as const

export const disciplines = [
  'Program management',
  'ITSM',
  'Agile',
  'Cloud',
  'AI',
  'Enterprise delivery',
] as const

export const summary = [
  'Results-driven IT Program Manager with 14+ years leading enterprise technology delivery, ITSM, and cross-functional programs for financial services and global consulting clients. Known for executive-ready governance (RAID, ESC), agile adoption, and AI-assisted planning that improves speed without sacrificing control.',
  'Currently delivering technology programs for Freddie Mac through Hexaware. Previously IT Services Lead at Deloitte.',
]

export const strengths = [
  { name: 'Program strategy and execution', note: 'Plans, resource allocation, and on-time delivery for complex technology initiatives.' },
  { name: 'Executive governance', note: 'ESC and SVP alignment, RAID logs, risk mitigation, and change control.' },
  { name: 'ITSM', note: 'ITIL Expert practices. ServiceNow incident, problem, and change at global scale.' },
  { name: 'Agile leadership', note: 'Certified ScrumMaster and Certified Scrum Product Owner. Coaching toward continuous delivery.' },
  { name: 'AI-augmented PMO', note: 'Jira Rovo, Copilot, and Teams AI used to speed planning, synthesis, and reporting, with human validation.' },
]

export type Role = {
  org: string
  title: string
  when: string
  start: string
  place: string
  points: string[]
}

export const roles: Role[] = [
  {
    org: 'Hexaware',
    title: 'IT Program Manager',
    when: 'February 2024 – Present',
    start: '2024',
    place: 'Freddie Mac account',
    points: [
      'Own end-to-end program plans covering technical scope, resources, and timelines for on-time technology delivery.',
      'Facilitate Executive Steering Committee sessions with SVPs; drive priority alignment, decisions, and risk escalation.',
      'Build and maintain RAID logs and contingency plans; remove blockers before they threaten program momentum.',
      'Partner with engineering, product, and business stakeholders to lock scope, objectives, and outcomes to business goals.',
      'Use enterprise-authorized AI to accelerate planning and executive reporting, with human validation and data-sensitivity controls.',
      'Champion agile methods and reuse-first practices that raise delivery quality and team learning velocity.',
    ],
  },
  {
    org: 'Deloitte',
    title: 'IT Services Lead',
    when: 'May 2016 – July 2023',
    start: '2016',
    place: 'Client account',
    points: [
      'Led ITIL-based service management for a key client account, consistently exceeding SLAs.',
      'Managed global ServiceNow operations; trained teams on Incident, Problem, and Change with strong change-control discipline.',
      'Standardized ITSM processes in bid management and modernized dashboards for stakeholder visibility.',
    ],
  },
  {
    org: 'Technosoft Global Services',
    title: 'Operation Lead / Delivery',
    when: 'September 2015 – April 2016',
    start: '2015',
    place: 'Global support',
    points: [
      'Drove root-cause analysis across 8,000+ production facilities supporting multi-country clients.',
      'Built KPI and SLA performance dashboards; acted as the single point of contact between clients and technical teams.',
      'Automated analytical reporting with advanced Excel; administered schedules for a 24×7 global support team.',
    ],
  },
  {
    org: 'Mphasis',
    title: 'Lead Infrastructure Engineer',
    when: 'January 2012 – January 2015',
    start: '2012',
    place: 'Global infrastructure',
    points: [
      'Owned Incident, Problem, and Change tickets; served as Change Advisory Board approver.',
      'Led the HPSM–ServiceNow integration across global sites; coordinated vendor and systems-integrator requirements.',
      'Defined service standards and an escalation matrix, improving SLA performance and departmental P&L.',
    ],
  },
]

export const tools = [
  'ServiceNow',
  'Jira',
  'Azure DevOps',
  'Power BI',
  'MS Project',
  'SharePoint',
  'SAP',
  'Active Directory',
  'Citrix',
  'RSA',
  'Mainframes',
  'MS Office',
]

export const skills: { group: string; name: string; note: string }[] = [
  { group: 'Delivery', name: 'Program and portfolio management', note: 'End-to-end plans, resources, and timelines for technology programs.' },
  { group: 'Delivery', name: 'Stakeholder management', note: 'Engineering, product, business, and executive steering alignment.' },
  { group: 'Agile', name: 'Agile / Scrum', note: 'CSM and CSPO. Coaching teams toward continuous delivery.' },
  { group: 'Agile', name: 'SAFe practices', note: 'Scaling practices used in delivery. Not listed as a certification.' },
  { group: 'Service', name: 'ITSM', note: 'ITIL Expert. ServiceNow incident, problem, and change.' },
  { group: 'Domain', name: 'Banking and financial services', note: 'Current delivery is the Freddie Mac account at Hexaware.' },
  { group: 'Platforms', name: 'Jira / Confluence', note: 'Planning and team documentation, including Jira Rovo.' },
  { group: 'Platforms', name: 'SAP', note: 'Enterprise application landscape alongside program delivery.' },
  { group: 'Platforms', name: 'ETL / data', note: 'Operational reporting, dashboards, and data used in delivery.' },
  { group: 'AI', name: 'AI tools', note: 'Jira Rovo, Copilot, and Teams AI, with human validation before anything is used.' },
]

export const agileCerts = [
  { name: 'Certified ScrumMaster (CSM)', issuer: 'Scrum Alliance', detail: 'Listed on the current resume.' },
  { name: 'Certified Scrum Product Owner (CSPO)', issuer: 'Scrum Alliance', detail: 'Listed on the current resume.' },
]

export const otherCerts = [
  {
    name: 'ITIL v3 Expert',
    issuer: 'ITIL',
    detail: 'MALC, Service Strategy, Design, Transition, Operation, and Continual Service Improvement.',
  },
  {
    name: 'Microsoft Certified: Azure Administrator Associate',
    issuer: 'Microsoft',
    detail: 'AZ-103.',
  },
]

export const education = [
  {
    school: 'Osmania University',
    credential: 'Master of Computer Applications (MCA)',
    focus: 'Computers',
    featured: true,
  },
  {
    school: 'Osmania University',
    credential: 'Master of Business Administration (MBA)',
    focus: 'Business administration',
    featured: false,
  },
]

export const openTo = {
  titles: [
    'Program Manager',
    'Technical Program Manager',
    'Technology Delivery Manager',
    'IT Program Manager',
    'Digital Transformation Program Manager',
  ],
  locations: ['Dallas–Fort Worth (onsite or hybrid)', 'Remote, United States'],
  types: ['Full-time', 'Immediately available', 'Contract-to-hire'],
  note: 'Authorized to work in the U.S. Visa sponsorship required.',
}

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Saleem Akhtar Mohammed',
  jobTitle: 'IT Program Manager',
  url: LINKEDIN_URL,
  sameAs: [LINKEDIN_URL],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Frisco',
    addressRegion: 'TX',
    addressCountry: 'US',
  },
  alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Osmania University' }],
  worksFor: { '@type': 'Organization', name: 'Hexaware' },
}
