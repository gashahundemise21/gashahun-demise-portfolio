// Portfolio content. Every statement here traces to a source listed in AUDIT.md:
// the owner's resume, the Enset manuscript draft, project documentation, or public repositories.
// Presentation lives in app/ and components/; edit this file to update the site.

export type Link = { label: string; href: string };

export const profile = {
  name: 'Gashahun Demise',
  headline: 'AI Engineer · Computer Vision Researcher · Software Developer',
  location: 'Addis Ababa, Ethiopia',
  timeZone: 'Africa/Addis_Ababa',
  email: 'gashahundemise21@gmail.com',
  github: 'https://github.com/gashahundemise21',
  linkedin: 'https://www.linkedin.com/in/gashahun-demise/',
  // Set to a path under public/ (for example '/resume/gashahun-demise-resume.pdf') once an
  // approved, current resume is placed there. While null, the site offers the resume on request.
  resume: null as string | null,
};

export const hero = {
  eyebrow: 'AI engineer · Computer vision researcher',
  // Rendered with the middle phrase highlighted.
  statement: ['Computer vision models, the', 'evaluations', 'that prove them, and the software that ships them.'] as const,
  sub: 'Researcher at the Ethiopian Artificial Intelligence Institute. On contract, I build RL environments and graders for frontier-model training.',
};

// ---------------------------------------------------------------------------------------------
// Track record. Project figures are the owner's own reported numbers (resume); the case studies
// repeat them with that caveat.

// `fill` draws the meter under a percentage (0–1); counts have none.
export const signal: { prefix?: string; value: string; label: string; source: string; fill?: number }[] = [
  { value: '50%', label: 'less manual order-taking', source: 'Hope Lounge', fill: 0.5 },
  { value: '85%+', label: 'more efficient monitoring and reporting', source: 'Hope Lounge', fill: 0.85 },
  { prefix: 'up to', value: '30%', label: 'faster API responses', source: 'Evaluation dashboard', fill: 0.3 },
  { value: '2', label: 'frontier-AI training and evaluation contracts', source: 'Tensium · AfterQuery' },
];

// ---------------------------------------------------------------------------------------------
// What I build. The tags are a short pick; the full list is `skills` below.

export const capabilities = [
  {
    title: 'Computer vision',
    text: 'Classification, detection and segmentation models, tuned and quantized to run on a phone.',
    tags: ['TensorFlow', 'Keras', 'OpenCV', 'TF Lite', 'Grad-CAM'],
  },
  {
    title: 'AI evaluation',
    text: 'RL environments, deterministic graders and benchmarks that measure what they claim and resist reward hacking.',
    tags: ['RL environments', 'Graders', 'Rubrics', 'Adversarial eval'],
  },
  {
    title: 'Data quality',
    text: 'Labelling rules, annotation QA, leak-free splits and duplicate audits before any model is trained.',
    tags: ['YOLO · COCO · VOC', 'Stratified k-fold', 'Perceptual hashing', 'Pandas'],
  },
  {
    title: 'Product engineering',
    text: 'React front ends on Django and FastAPI back ends, containerised and tested in CI.',
    tags: ['React', 'Next.js', 'Django REST', 'FastAPI', 'PostgreSQL', 'Docker'],
  },
];

// The scrolling tool strip under the hero: a short pick from `skills`.
export const toolStrip = ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'TensorFlow Lite', 'scikit-learn', 'Grad-CAM', 'RL environments', 'Deterministic graders', 'Docker', 'FastAPI', 'Django REST', 'React', 'Next.js', 'TypeScript', 'PostgreSQL', 'PyTest', 'CI/CD'];

export const process = [
  { step: 'Define', text: 'Agree what “working” means: the metric, the failure cases, the data it has to handle.' },
  { step: 'Data', text: 'Labelling rules, QA and leak-free splits before the first training run.' },
  { step: 'Build', text: 'Models and apps with tests, reproducible containers and written experiment records.' },
  { step: 'Prove', text: 'Per-class metrics, error analysis and negative controls. Then ship it.' },
];

// ---------------------------------------------------------------------------------------------
// Research. The study is unpublished, so the site shows only its title and a short teaser.
// Do not add results, data details or methods here until the paper is public.

export const enset = {
  title: 'Senescence-Aware Enset Disease Classification Using Deep Learning Models',
  short: 'Senescence-aware enset disease classification',
  status: 'Unpublished · coming soon',
  kind: 'Research · paper in preparation',
  role: 'Corresponding author',
  period: '2025 – present',
  question: 'Is that yellow leaf sick, or just old?',
  teaser: 'A lightweight model that tells bacterial wilt from natural leaf ageing in enset, a staple crop in Ethiopia.',
};

// ---------------------------------------------------------------------------------------------
// Software projects.

export type CaseSection = { heading: string; body: string[] };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  period?: string;
  role: string;
  credit: string; // short role for cards
  summary: string;
  stack: string[];
  diagram: { lanes: string[]; nodes: string[][] };
  sections: CaseSection[]; // Problem → Approach → Build → Results → Lesson
  outcome: string;
  links: Link[];
  evidence: string;
  featured: boolean; // shown in the home page grid
};

export const projects: Project[] = [
  {
    slug: 'hope-lounge',
    name: 'Hope Lounge',
    kind: 'Client platform · QR ordering',
    period: 'Dec 2025 – Apr 2026',
    role: 'Team lead and frontend developer, with one collaborator',
    credit: 'Team lead · frontend',
    summary: 'Scan, order, pay. A three-language QR menu and café dashboard.',
    stack: ['React', 'Vite', 'Django REST Framework', 'PostgreSQL', 'Keycloak (OIDC)', 'Chapa payments', 'Cloudinary', 'i18next', 'Docker'],
    diagram: {
      lanes: ['Guests & staff', 'React SPA', 'Django REST API', 'Services'],
      nodes: [
        ['QR at table', 'Admin dashboard'],
        ['Menu & cart', 'i18n · EN / AM / OM', 'Order status'],
        ['Menu', 'Orders + audit log', 'Carambole queue', 'Inventory'],
        ['PostgreSQL', 'Keycloak', 'Chapa', 'Cloudinary'],
      ],
    },
    sections: [
      { heading: 'Problem', body: ['Orders were taken by hand, and nobody shared one view of the order, the kitchen and the bill.'] },
      { heading: 'Approach', body: ['A QR code on every table and one API, so kitchen, floor and admin all see the same order.'] },
      { heading: 'Build', body: ['React and Vite on a Django REST back end with PostgreSQL. Keycloak for staff logins, Chapa for payments, Cloudinary for images, Docker to ship. Menus in English, Amharic and Afaan Oromoo; every order change is logged.'] },
      { heading: 'Results', body: ['Delivered to the client: about 50% less manual order-taking and over 85% more efficient monitoring and reporting (self-reported figures).'] },
      { heading: 'Lesson', body: ['Restaurant software is about state. Get the order lifecycle right first.'] },
    ],
    outcome: 'Delivered. The code is private and the hosted site is offline.',
    links: [],
    evidence: 'Resume and project documentation.',
    featured: true,
  },
  {
    slug: 'evaluation-dashboard',
    name: 'Evaluation & Monitoring Dashboard',
    kind: 'Tooling · evaluation',
    period: 'Jun 2025 – present',
    role: 'Developer',
    credit: 'Developer',
    summary: 'Evaluation runs, data processing and performance charts in one place.',
    stack: ['React', 'FastAPI', 'REST APIs', 'PyTest', 'CI/CD'],
    diagram: {
      lanes: ['Dashboard', 'API', 'Quality'],
      nodes: [
        ['Evaluation runs', 'Performance charts'],
        ['FastAPI REST endpoints', 'Tuned database queries'],
        ['PyTest suite', 'CI/CD pipeline'],
      ],
    },
    sections: [
      { heading: 'Problem', body: ['Evaluation, data processing and reporting needed to run without repetitive manual steps.'] },
      { heading: 'Build', body: ['An interactive React dashboard on a FastAPI REST back end, with tuned database queries and PyTest suites in a CI/CD pipeline.'] },
      { heading: 'Results', body: ['API responses up to 30% faster after the query work (self-reported), and fewer regressions once tests ran in CI.'] },
    ],
    outcome: 'Ongoing. The code is not public.',
    links: [],
    evidence: 'Resume.',
    featured: true,
  },
  {
    slug: 'internship-hub',
    name: 'Student Internship Monitoring System',
    kind: 'University platform · multi-role',
    period: 'Oct 2024 – Jun 2025',
    role: 'System design lead and frontend developer, with one collaborator',
    credit: 'Design lead · frontend',
    summary: 'One place for students, advisors and supervisors to track every internship.',
    stack: ['Python', 'Django', 'Django Channels', 'React', 'SQL databases'],
    diagram: {
      lanes: ['Roles', 'Workflows', 'Django'],
      nodes: [
        ['Student', 'Advisor', 'Supervisor', 'Department head', 'Company admin'],
        ['Placement', 'Daily logs', 'Evaluation', 'Grading'],
        ['Views + permissions', 'Channels (chat)', 'Reports'],
      ],
    },
    sections: [
      { heading: 'Problem', body: ['Progress lived in paper logbooks and email. Advisors and supervisors were working blind.'] },
      { heading: 'Approach', body: ['A workspace per role, all tied to one placement record.'] },
      { heading: 'Build', body: ['Django with role-based views, Channels for live chat and a SQL database. Placements, daily logs, evaluations and grading, plus an FAQ chatbot and a ratings-based matcher.'] },
      { heading: 'Results', body: ['A working public prototype; eight regression tests pass in the maintained copy. The chatbot cut manual support requests by an estimated 50% (self-reported).'] },
      { heading: 'Lesson', body: ['Multi-role apps break at the permission edges. Test those first.'] },
    ],
    outcome: 'Public code. The AI features are not in the public repository.',
    links: [{ label: 'Repository', href: 'https://github.com/gashahun21/Internship-Management-System' }],
    evidence: 'Resume and the public repository.',
    featured: true,
  },
  {
    slug: 'saasforge',
    name: 'SaaSForge',
    kind: 'Reference build · multi-tenant API',
    role: 'Repository owner',
    credit: 'Open source',
    summary: 'Many companies, one backend, and tests that keep their data apart.',
    stack: ['FastAPI', 'SQLAlchemy (async)', 'PostgreSQL', 'Redis', 'Next.js', 'Docker', 'GitHub Actions'],
    diagram: {
      lanes: ['Client', 'API', 'Data'],
      nodes: [['Next.js app', 'API key clients'], ['JWT / API key', 'Org resolution', 'Role checks'], ['PostgreSQL (org-scoped rows)', 'Redis']],
    },
    sections: [
      { heading: 'Problem', body: ['Every request must reach the right organisation, and only that one.'] },
      { heading: 'Build', body: ['FastAPI on async SQLAlchemy and PostgreSQL. Each request resolves its organisation, then checks membership and role.'] },
      { heading: 'Results', body: ['API tests, cross-tenant tests and CI included. No production use is claimed.'] },
    ],
    outcome: 'Public reference build.',
    links: [
      { label: 'Repository', href: 'https://github.com/gashahundemise21/saasforge' },
      { label: 'Architecture notes', href: 'https://github.com/gashahundemise21/saasforge/blob/HEAD/docs/architecture.md' },
    ],
    evidence: 'Public repository.',
    featured: true,
  },
  {
    slug: 'taskflow',
    name: 'TaskFlow',
    kind: 'Frontend · typed components',
    role: 'Repository owner',
    credit: 'Open source',
    summary: 'A typed Kanban board with search, filters and component tests.',
    stack: ['React', 'TypeScript', 'Vite', 'Vitest'],
    diagram: { lanes: ['Board'], nodes: [['To do', 'In progress', 'Done']] },
    sections: [
      { heading: 'Problem', body: ['Task tracking without the weight of a full project tool.'] },
      { heading: 'Build', body: ['Typed React components and Vitest tests for cards, search and filters.'] },
    ],
    outcome: 'Public code. No hosted demo.',
    links: [{ label: 'Repository', href: 'https://github.com/gashahundemise21/task-board-app' }],
    evidence: 'Public repository.',
    featured: true,
  },
  {
    slug: 'data-validation-toolkit',
    name: 'Python Data Validation Toolkit',
    kind: 'Tooling · data quality',
    role: 'Developer',
    credit: 'Developer',
    summary: 'Scripts that catch bad data early and compare configurations.',
    stack: ['Python', 'Pandas', 'NumPy'],
    diagram: {
      lanes: ['Input', 'Checks', 'Output'],
      nodes: [['Large datasets', 'System configurations'], ['Validation rules', 'Inconsistency checks', 'Benchmark runs'], ['Flagged records', 'Performance comparisons']],
    },
    sections: [
      { heading: 'Problem', body: ['Large datasets hide inconsistencies, and repeated processing steps eat time.'] },
      { heading: 'Build', body: ['Python automation with Pandas and NumPy that validates datasets, flags inconsistencies and streamlines repetitive processing.'] },
      { heading: 'Results', body: ['Benchmarking scripts compare performance across configurations, so optimisation choices rest on data.'] },
    ],
    outcome: 'The code is not public.',
    links: [],
    evidence: 'Resume.',
    featured: false,
  },
];

// ---------------------------------------------------------------------------------------------

// Current roles first, then past roles by recency.
export const experience = [
  {
    org: 'Tensium',
    role: 'AI/ML Engineer, RL Environments',
    mode: 'Remote · Contract',
    period: '2026 – now',
    current: true,
    summary: 'Long-horizon coding RL environments for training and evaluating frontier models, with deterministic graders and negative controls that block reward hacking.',
    tools: ['Python', 'Docker', 'RL environments', 'Graders'],
  },
  {
    org: 'Ethiopian AI Institute',
    role: 'Computer Vision Researcher',
    mode: 'Addis Ababa',
    period: 'Jul 2025 – now',
    current: true,
    summary: 'Vision models for plant disease and crop and animal growth, plus the labelling rules, annotation QA and dataset checks behind them.',
    tools: ['TensorFlow', 'OpenCV', 'YOLO · COCO · VOC', 'Annotation QA'],
  },
  {
    org: 'AfterQuery',
    role: 'AI Research & Evaluation Specialist',
    mode: 'Remote · Contract',
    period: '2026',
    current: false,
    summary: 'Benchmarks, rubrics and adversarial evaluations that test AI agents on retrieval, multimodal reasoning and web research.',
    tools: ['Benchmarks', 'Rubrics', 'Adversarial eval', 'Automated judges'],
  },
  {
    org: 'AASTU ICT Center',
    role: 'Data Communication & Security Intern',
    mode: 'Internship',
    period: '2024 – 2025',
    current: false,
    summary: 'Monitored and troubleshot the university network and documented its security procedures.',
    tools: ['Networking', 'Linux', 'Documentation'],
  },
];

export const education = [
  { title: 'B.Sc., Electrical and Computer Engineering', org: 'Addis Ababa Science and Technology University', period: '2021 – 2025', note: 'GPA 3.45 / 4.00' },
  { title: 'Deep Learning for Computer Vision', org: 'WorldQuant University', period: 'Feb 2025', note: 'Certificate' },
  { title: 'Full-Stack Development', org: 'WabiSkills (Yomtech Global)', period: 'Sep 2026', note: 'Certificate' },
];

export const availability = [
  ['Open to', 'ML, computer vision, AI evaluation and research roles'],
  ['Engagements', 'Roles · Contracts · Research collaboration'],
  ['Hours', 'EAT (UTC+3), flexible overlap'],
  ['Languages', 'English · Amharic · Afaan Oromoo'],
  ['Based in', 'Addis Ababa, Ethiopia'],
] as const;

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C / C++', 'SQL', 'JavaScript', 'TypeScript'] },
  { group: 'Machine learning', items: ['TensorFlow', 'Keras', 'scikit-learn', 'Transfer learning', 'Fine-tuning', 'Bayesian tuning', 'Regularisation'] },
  { group: 'Computer vision', items: ['OpenCV', 'Classification', 'Detection', 'Segmentation', 'Grad-CAM', 'TensorFlow Lite', 'Quantization'] },
  { group: 'AI evaluation & data', items: ['RL environments', 'Deterministic graders', 'Benchmarks & rubrics', 'Adversarial evaluation', 'Leakage audits', 'Stratified k-fold', 'Perceptual hashing', 'Annotation QA', 'NumPy · Pandas'] },
  { group: 'Apps & APIs', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Django', 'Django REST Framework', 'FastAPI', 'Node.js · Express', 'REST APIs'] },
  { group: 'Infrastructure & testing', items: ['PostgreSQL', 'MySQL', 'Docker', 'Linux', 'Git / GitHub', 'CI/CD', 'PyTest', 'Jest', 'Postman'] },
];
