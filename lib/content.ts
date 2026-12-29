// Portfolio content. Every statement here traces to a source listed in AUDIT.md:
// the owner's resume, the Enset manuscript draft, project documentation, or public repositories.
// Presentation lives in app/ and components/; edit this file to update the site.

export type Link = { label: string; href: string };

export const profile = {
  name: 'Gashahun Demise',
  headline: 'AI Engineer · Computer Vision Researcher · Software Developer',
  location: 'Addis Ababa, Ethiopia',
  email: 'gashahundemise21@gmail.com',
  github: 'https://github.com/gashahundemise21',
  linkedin: 'https://www.linkedin.com/in/gashahun-demise/',
  // Set to a path under public/ (for example '/resume/gashahun-demise-resume.pdf') once an
  // approved, current resume is placed there. While null, the site offers the resume on request.
  resume: null as string | null,
  // A square photo under public/, shown in a circle in the hero and on the social card; null hides it.
  photo: '/gashahun-demise.jpg' as string | null,
};

export const hero = {
  eyebrow: 'AI engineer · Computer vision researcher',
  statement: 'Computer vision models, the evaluations that prove them, and the software that ships them.',
  sub: 'Researcher at the Ethiopian Artificial Intelligence Institute. On contract, I build RL environments and graders for frontier-model training.',
};

// ---------------------------------------------------------------------------------------------
// Track record. Project figures are the owner's own reported numbers (resume); the case studies
// repeat them with that caveat.

export const signal: { prefix?: string; value: string; label: string; source: string }[] = [
  { value: '50%', label: 'less manual order-taking', source: 'Hope Lounge' },
  { value: '85%+', label: 'more efficient monitoring and reporting', source: 'Hope Lounge' },
  { prefix: 'up to', value: '30%', label: 'faster API responses', source: 'Evaluation dashboard' },
  { value: '2', label: 'frontier-AI training and evaluation contracts', source: 'Tensium · AfterQuery' },
];

// ---------------------------------------------------------------------------------------------
// What I build. The tags are a short pick; the full list is `skills` below.

export const capabilities = [
  {
    title: 'Computer vision',
    text: 'Classification, detection and segmentation models, tuned and quantized to run on a phone.',
    tags: ['TensorFlow', 'Keras', 'PyTorch', 'OpenCV', 'TF Lite', 'ONNX', 'Grad-CAM'],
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

export type Credit = { text: string; href: string };
export type Media = {
  card: string; // 16:10 image for the home page
  alt: string;
  caption: string;
  credit?: Credit; // required by the dataset licences
  // What the case study shows instead of the card image.
  detail?: { image?: string; video?: string; width: number; height: number; alt: string; caption: string };
};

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
  featured: boolean; // shown on the home page
  media?: Media; // real output or a real screen; projects without one are listed as text
};

export const projects: Project[] = [
  {
    slug: 'mot-tracker',
    name: 'Real-Time Multi-Object Tracker',
    kind: 'Computer vision · tracking',
    period: 'Dec 2026',
    role: 'Developer',
    credit: 'Open source',
    summary: 'Follows people and vehicles through video at 53 FPS on a laptop, level with BoT-SORT on MOT17.',
    stack: ['Python', 'YOLO11', 'NumPy', 'SciPy', 'OpenCV', 'TrackEval', 'PyTest', 'GitHub Actions'],
    media: {
      card: '/work/mot-tracker.webp',
      alt: 'Street scene from above. Each pedestrian has a numbered box and a trail, with a red counting line and a shaded zone.',
      caption: 'Tracker output on a public benchmark video. The overlay shows the speed of this run.',
      credit: { text: 'Adapted from MOT17-04, CC BY-NC-SA 3.0', href: 'https://motchallenge.net/data/MOT17/' },
      detail: {
        video: '/work/mot-tracker.mp4', width: 720, height: 404,
        alt: 'Short clip of pedestrians followed through a busy street, each keeping the same number.',
        caption: 'Tracker output: identities, trails, a counting line and a zone. The overlay shows the speed of this run; 53 FPS is the benchmark median with the smallest detector.',
      },
    },
    diagram: {
      lanes: ['Detect', 'Track', 'Analyse'],
      nodes: [
        ['Video or webcam', 'YOLO11 boxes'],
        ['Kalman filter', 'Camera-motion compensation', 'Hungarian matching', 'Second match for weak boxes'],
        ['Line counts', 'Zone occupancy', 'Ground speed'],
      ],
    },
    sections: [
      { heading: 'Problem', body: ['A detector treats every frame as new. People swap identities when they cross or hide behind each other, and the counts go wrong.'] },
      { heading: 'Approach', body: ['Write the tracker from scratch, then score it with the official MOTChallenge code against BoT-SORT and ByteTrack on the same detections.'] },
      { heading: 'Build', body: ['YOLO11 finds the boxes. A Kalman filter, Hungarian matching, a second pass for weak detections and camera-motion compensation keep the identities, in NumPy, SciPy and OpenCV. Line counts, zone occupancy and ground speed sit on top.'] },
      { heading: 'Results', body: [
        'HOTA of 50.1 on MOT17, against 50.3 for BoT-SORT and 49.1 for ByteTrack. Tracking takes 5.1 ms per frame, against 8.9 ms for BoT-SORT.',
        'With the smallest detector it runs at 53 FPS on an Apple M1 laptop with 1080p video, excluding decoding and drawing.',
        'Scored on the second half of the MOT17 training videos, so not comparable with the public leaderboard. Accuracy is measured for pedestrians only.',
      ] },
      { heading: 'Lesson', body: ['Detection is the bottleneck. Changing the detector moved HOTA by 9 points; changing the tracker moved it by 1.'] },
    ],
    outcome: 'Public code, with raw results and a demo clip.',
    links: [
      { label: 'Repository', href: 'https://github.com/gashahundemise21/RealTime-MultiObject-Tracker-YOLOv11' },
      { label: 'Design notes', href: 'https://github.com/gashahundemise21/RealTime-MultiObject-Tracker-YOLOv11/blob/HEAD/docs/DESIGN.md' },
    ],
    evidence: 'Public repository and its results files.',
    featured: true,
  },
  {
    slug: 'edge-anomaly-inspector',
    name: 'Edge Anomaly Vision Inspector',
    kind: 'Computer vision · defect detection',
    period: 'Dec 2026',
    role: 'Developer',
    credit: 'Open source',
    summary: 'Finds manufacturing defects after seeing only good parts. 0.977 image AUROC on MVTec AD, from a file under 9 MB.',
    stack: ['Python', 'PyTorch', 'ONNX Runtime', 'OpenCV', 'NumPy', 'Gradio', 'PyTest', 'GitHub Actions'],
    media: {
      card: '/work/edge-anomaly-inspector.webp',
      alt: 'Photos of a broken bottle, a cut hazelnut and a transistor with a bent lead, above heatmaps that outline each defect.',
      caption: 'Product photos above, model heatmaps below.',
      credit: { text: 'Adapted from MVTec AD, CC BY-NC-SA 4.0', href: 'https://www.mvtec.com/company/research/datasets/mvtec-ad' },
      detail: {
        image: '/work/edge-anomaly-results.webp', width: 1848, height: 814,
        alt: 'Seven products in three rows: the photo, the true defect and the model heatmap. The heatmap for the scratched screw is faint.',
        caption: 'Photo, true defect and model output for seven products.',
      },
    },
    diagram: {
      lanes: ['Learn', 'Compress', 'Inspect'],
      nodes: [
        ['Good parts only', 'Frozen ResNet features', 'Memory bank (1% coreset)'],
        ['Single ONNX graph', 'INT8 convolutions'],
        ['Defect score', 'Heatmap', 'Automatic threshold'],
      ],
    },
    sections: [
      { heading: 'Problem', body: ['Factories have thousands of photos of good parts and very few of defects, and the next defect may look like nothing seen before.'] },
      { heading: 'Approach', body: ['Learn what normal looks like, then flag anything far from it. Training needs no defect images.'] },
      { heading: 'Build', body: ['PatchCore, written from scratch in PyTorch and simplified so the whole model, nearest-neighbour search included, exports as one ONNX file. A device needs only NumPy, OpenCV and ONNX Runtime.'] },
      { heading: 'Results', body: [
        'Mean image AUROC of 0.977 over the 15 MVTec AD categories, unchanged after INT8 quantization.',
        'Every INT8 model is under 9 MB. On an Apple M1 CPU with 4 threads it takes 10–14 ms per image, timed on two products.',
        'The automatic threshold catches about 86% of defects with about 6% false alarms on average, but misses about 40% of defective pills and screws. It has not been timed on a Raspberry Pi or Jetson.',
      ] },
      { heading: 'Lesson', body: ['AUROC ignores the threshold. Report recall and false alarms next to it.'] },
    ],
    outcome: 'Public code, with raw results and a local web demo.',
    links: [
      { label: 'Repository', href: 'https://github.com/gashahundemise21/Edge-Anomaly-Vision-Inspector' },
      { label: 'Design notes', href: 'https://github.com/gashahundemise21/Edge-Anomaly-Vision-Inspector/blob/HEAD/docs/DESIGN.md' },
    ],
    evidence: 'Public repository and its results files.',
    featured: true,
  },
  {
    slug: 'hope-lounge',
    name: 'Hope Lounge',
    kind: 'Client platform · QR ordering',
    period: 'Dec 2025 – Apr 2026',
    role: 'Team lead and frontend developer, with one collaborator',
    credit: 'Team lead · frontend',
    summary: 'Scan, order, pay. A three-language QR menu and café dashboard, with public code and a live guest demo.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Django REST Framework', 'PostgreSQL', 'Chapa payments', 'Cloudinary', 'Kafka', 'Keycloak (OIDC)', 'i18next', 'Docker'],
    media: {
      card: '/work/hope-lounge.webp',
      alt: 'Hope Lounge ordering page with menu categories, a language switch and drinks priced in birr.',
      caption: 'The public guest demo.',
    },
    diagram: {
      lanes: ['Guests & staff', 'React SPA', 'Django REST API', 'Services'],
      nodes: [
        ['QR at table', 'Admin dashboard'],
        ['Menu & cart', 'i18n · EN / AM / OM', 'Order status'],
        ['Menu', 'Orders', 'Carambole queue', 'Staff roles'],
        ['PostgreSQL', 'Chapa', 'Cloudinary', 'Kafka', 'Keycloak'],
      ],
    },
    sections: [
      { heading: 'Problem', body: ['Orders were taken by hand, and nobody shared one view of the order, the kitchen and the bill.'] },
      { heading: 'Approach', body: ['A QR code on every table and one API, so kitchen, floor and admin all see the same order.'] },
      { heading: 'Build', body: ['React and Vite on a Django REST back end with PostgreSQL. Menus in English, Amharic and Afaan Oromoo, a live order board for staff, and a booking queue for the carambole tables. Prices are computed on the server and payments are checked with Chapa. Chapa, Cloudinary, Kafka and Keycloak switch on only when configured.'] },
      { heading: 'Results', body: ['Delivered to the client: about 50% less manual order-taking and over 85% more efficient monitoring and reporting (self-reported figures).'] },
      { heading: 'Lesson', body: ['Restaurant software is about state. Get the order lifecycle right first.'] },
    ],
    outcome: 'Delivered. The code is public and a guest demo is live; the staff dashboard needs a login. The first visit can take up to a minute while the server wakes.',
    links: [
      { label: 'Live demo', href: 'https://hope-lounge.vercel.app' },
      { label: 'Repository', href: 'https://github.com/gashahundemise21/hope-lounge' },
    ],
    evidence: 'Resume, project documentation and the public repository.',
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
  {
    slug: 'password-generator',
    name: 'Secure Password Generator',
    kind: 'Frontend · browser security',
    role: 'Developer',
    credit: 'Open source',
    summary: 'Strong passwords made in the browser and never sent anywhere.',
    stack: ['React', 'Vite', 'Web Crypto API', 'Vitest'],
    diagram: {
      lanes: ['Options', 'Generator', 'Interface'],
      nodes: [['Length', 'Character types', 'Skip look-alikes'], ['Web Crypto API', 'Unbiased sampling', 'Fisher–Yates shuffle'], ['Strength meter', 'One-click copy', 'Session history']],
    },
    sections: [
      { heading: 'Problem', body: ['A password generator is only useful if its randomness is sound and nothing leaves the page.'] },
      { heading: 'Build', body: ['Random numbers come from the Web Crypto API. Values that would cause modulo bias are drawn again, and the result is shuffled with the same source. History lives in memory and disappears with the tab.'] },
      { heading: 'Results', body: ['Vitest tests cover the generator, the strength meter and the interface. The meter looks only at length and character types, so it is a guide.'] },
    ],
    outcome: 'Public code. No hosted demo.',
    links: [{ label: 'Repository', href: 'https://github.com/gashahundemise21/secure-password-generator-app' }],
    evidence: 'Public repository.',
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
  { title: 'B.Sc., Electrical and Computer Engineering', org: 'Addis Ababa Science and Technology University', period: '2021 – 2025', note: 'Degree' },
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
  { group: 'Machine learning', items: ['TensorFlow', 'Keras', 'PyTorch', 'scikit-learn', 'Transfer learning', 'Fine-tuning', 'Bayesian tuning', 'Regularisation'] },
  { group: 'Computer vision', items: ['OpenCV', 'Classification', 'Detection', 'Segmentation', 'Object tracking', 'Anomaly detection', 'Grad-CAM', 'TensorFlow Lite', 'ONNX Runtime', 'Quantization'] },
  { group: 'AI evaluation & data', items: ['RL environments', 'Deterministic graders', 'Benchmarks & rubrics', 'Adversarial evaluation', 'Leakage audits', 'Stratified k-fold', 'Perceptual hashing', 'Annotation QA', 'NumPy · Pandas'] },
  { group: 'Apps & APIs', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Django', 'Django REST Framework', 'FastAPI', 'Node.js · Express', 'REST APIs'] },
  { group: 'Infrastructure & testing', items: ['PostgreSQL', 'MySQL', 'Docker', 'Linux', 'Git / GitHub', 'CI/CD', 'PyTest', 'Jest', 'Vitest', 'Postman'] },
];
