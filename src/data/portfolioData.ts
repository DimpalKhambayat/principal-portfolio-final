export const MEDIA = {
  heroPortrait: '/assets/aistudio/file_00000000d7149211bac9487da629a86d_97fdf225.png',
  campusLibrary: '/src/assets/images/campus_architecture_library_1798268021592.jpg',
  studentsForum: '/src/assets/images/students_collaboration_forum_1798268020138.jpg',
  facultyResearch: '/src/assets/images/faculty_research_innovation_1798268022506.jpg',
  lectureHall: '/src/assets/images/academic_lecture_hall_1798268022300.jpg',
} as const;

export const PROFILE = {
  name: 'Dr. Rhea Kapoor',
  monogram: 'RK',
  designation: 'Principal',
  institution: 'Veyra Institute of Academic Excellence',
  tagline: 'Building Institutions. Empowering People. Inspiring Futures.',
  experience: '15+ years',
  shortIntro:
    'A fictional academic leader dedicated to cultivating student-centred learning, faculty mentorship, and thoughtful institutional stewardship within higher education.',
  illustrativeNotice:
    'This website presents a fictional academic leadership portfolio created for an educational incubation project. All institutional names, credentials, timelines, initiatives, and milestones are illustrative and do not represent real-world records.',
};

export const FOOTER_LINKS = {
  developerName: 'Dimpal Khambayat',
  developerPortfolio: 'https://dimpalkhambayat.github.io/dimpal-portfolio-website/',
  incubationCentre: 'DYPCOEI Incubation Centre',
  incubationWebsite: 'https://dypcoeiincubationcentre.com/',
  copyright: '© 2026 Dr. Rhea Kapoor. All rights reserved.',
  disclaimer:
    'This is a fictional academic leadership portfolio created for an educational incubation project.',
};

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Academic Vision', path: '/vision' },
  { label: 'Leadership', path: '/leadership' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Contact', path: '/contact' },
] as const;

export const HOME_HIGHLIGHTS = [
  {
    figure: '15+ Years',
    label: 'Academic Experience',
    note: 'Illustrative tenure across teaching and institutional leadership',
  },
  {
    figure: '4 Stages',
    label: 'Leadership Journey',
    note: 'Faculty member to Principal (2010–Present, illustrative)',
  },
  {
    figure: '7 Pillars',
    label: 'Educational Vision',
    note: 'Framework guiding curriculum, equity, and future readiness',
  },
  {
    figure: '6 Programmes',
    label: 'Flagship Initiatives',
    note: 'Illustrative focus areas for faculty, students, and research',
  },
];

export const EDUCATION_RECORDS = [
  {
    index: '01',
    degree: 'Ph.D. in Education / Educational Leadership',
    focus: 'Institutional governance, reflective pedagogy, and inclusive leadership frameworks',
    note: 'Illustrative fictional qualification',
  },
  {
    index: '02',
    degree: "Master's Degree in Education",
    focus: 'Curriculum design, educational psychology, and learner assessment practices',
    note: 'Illustrative fictional qualification',
  },
  {
    index: '03',
    degree: 'Academic Development & Leadership Training',
    focus: 'Faculty mentorship workshops, academic quality planning, and digital pedagogy orientation',
    note: 'Illustrative continuing education profile',
  },
];

export const CAREER_TIMELINE = [
  {
    period: '2022 – Present',
    role: 'Principal',
    institution: 'Veyra Institute of Academic Excellence',
    summary:
      'Leading overall academic direction, institutional culture, faculty empowerment, and student-centred strategic planning in this fictional profile.',
    highlights: [
      'Guiding long-term academic vision and inclusive campus policies',
      'Coordinating six illustrative institutional development initiatives',
      'Strengthening collaborative governance across academic departments',
    ],
  },
  {
    period: '2018 – 2022',
    role: 'Vice Principal',
    institution: 'Veyra Institute of Academic Excellence',
    summary:
      'Supported institutional operations, cross-departmental academic review, curriculum renewal, and faculty orientation initiatives.',
    highlights: [
      'Bridged departmental planning with student feedback mechanisms',
      'Co-led blended learning transitions and teaching review workshops',
      'Championed mentorship pathways for early-career educators',
    ],
  },
  {
    period: '2014 – 2018',
    role: 'Senior Academic Coordinator',
    institution: 'Fictional Academic Programme Division',
    summary:
      'Oversaw academic scheduling, syllabus alignment, interdisciplinary student seminars, and formative assessment frameworks.',
    highlights: [
      'Introduced structured outcome-aligned course documentation',
      'Supported peer-review circles for teaching excellence',
      'Coordinated co-curricular academic enrichment forums',
    ],
  },
  {
    period: '2010 – 2014',
    role: 'Assistant Professor',
    institution: 'Fictional Department of Education Studies',
    summary:
      'Built foundational classroom teaching experience, student advising practices, and collaborative inquiry into active learning methods.',
    highlights: [
      'Facilitated seminar-based undergraduate and postgraduate instruction',
      'Mentored student research projects and reflective teaching portfolios',
      'Contributed to departmental reading groups and syllabus updates',
    ],
  },
];

export const PHILOSOPHY_TENETS = [
  {
    number: '01',
    title: 'Listening Before Leading',
    description:
      'Sustainable academic decisions emerge when students, educators, and administrative teams feel genuinely heard in the planning process.',
  },
  {
    number: '02',
    title: 'Clarity With Compassion',
    description:
      'High intellectual expectations thrive best alongside empathetic support systems that recognise diverse starting points and ambitions.',
  },
  {
    number: '03',
    title: 'Stewardship Over Status',
    description:
      'Leadership is a temporary trust devoted to strengthening institutional integrity, ethical culture, and enduring community value.',
  },
  {
    number: '04',
    title: 'Inquiry as a Shared Habit',
    description:
      'Classrooms and offices alike grow stronger when questioning, evidence-informed reflection, and responsible experimentation are welcomed.',
  },
];

export interface VisionPillar {
  number: string;
  title: string;
  kicker: string;
  summary: string;
  practices: string[];
}

export const VISION_PILLARS: VisionPillar[] = [
  {
    number: '01',
    title: 'Student-Centred Education',
    kicker: 'Learner Agency',
    summary:
      'Designing learning pathways that place curiosity, active dialogue, and personal growth at the centre of every academic discipline.',
    practices: [
      'Flexible advising structures focused on individual aspirations',
      'Participatory seminar formats that reward critical questioning',
      'Balanced formative feedback that supports steady mastery',
    ],
  },
  {
    number: '02',
    title: 'Technology-Enabled Learning',
    kicker: 'Thoughtful Digital Integration',
    summary:
      'Using digital platforms and adaptive tools purposefully to deepen human mentorship, widen access, and cultivate responsible digital fluency.',
    practices: [
      'Blended classroom models combining live inquiry with curated resources',
      'Ethical digital literacy integrated across foundational coursework',
      'Accessible online repositories supporting independent study',
    ],
  },
  {
    number: '03',
    title: 'Research and Innovation',
    kicker: 'Culture of Inquiry',
    summary:
      'Nurturing intellectual curiosity from early undergraduate years through collaborative problem-solving, interdisciplinary projects, and ethical scholarship.',
    practices: [
      'Undergraduate inquiry showcases and guided reading circles',
      'Cross-departmental collaboration on socially relevant themes',
      'Structured mentoring on research ethics and clear academic writing',
    ],
  },
  {
    number: '04',
    title: 'Industry-Academia Collaboration',
    kicker: 'Applied Dialogue',
    summary:
      'Building constructive bridges with practitioners, civic institutions, and enterprises so classroom concepts remain grounded in evolving real-world contexts.',
    practices: [
      'Guest colloquia and problem-brief studios with working mentors',
      'Curriculum advisory reviews reflecting emerging professional skills',
      'Guided internships emphasizing reflective professional conduct',
    ],
  },
  {
    number: '05',
    title: 'Skill-Based Education',
    kicker: 'Theory Meets Practice',
    summary:
      'Pairing disciplinary depth with durable capabilities—communication, analytical reasoning, project stewardship, and collaborative execution.',
    practices: [
      'Hands-on studio workshops embedded within core semesters',
      'Portfolio-based assessment highlighting applied competence',
      'Peer facilitation exercises cultivating poise and clarity',
    ],
  },
  {
    number: '06',
    title: 'Inclusive Learning Environment',
    kicker: 'Equity & Belonging',
    summary:
      'Ensuring every learner and colleague encounters dignity, accessibility, and fair opportunity regardless of background or learning pace.',
    practices: [
      'Universal design principles applied to classrooms and materials',
      'Peer mentoring networks supporting first-generation scholars',
      'Respectful campus dialogue grounded in shared institutional values',
    ],
  },
  {
    number: '07',
    title: 'Future-Ready Graduates',
    kicker: 'Lifelong Readiness',
    summary:
      'Preparing thoughtful, adaptable citizens equipped to learn continuously, navigate uncertainty ethically, and contribute meaningfully to society.',
    practices: [
      'Interdisciplinary capstone inquiries addressing civic challenges',
      'Leadership reflection anchored in social responsibility',
      'Habit-building for lifelong reading, inquiry, and self-renewal',
    ],
  },
];

export type LeadershipDomainKey =
  | 'All'
  | 'Academic Leadership'
  | 'Faculty Development'
  | 'Student Empowerment'
  | 'Institutional Development'
  | 'Research Culture'
  | 'Industry Collaboration';

export const LEADERSHIP_DOMAINS: {
  title: Exclude<LeadershipDomainKey, 'All'>;
  description: string;
}[] = [
  {
    title: 'Academic Leadership',
    description:
      'Coordinating coherent curricula, thoughtful assessment standards, and shared academic priorities across departments.',
  },
  {
    title: 'Faculty Development',
    description:
      'Investing in continuous pedagogical reflection, collaborative peer mentoring, and educator well-being.',
  },
  {
    title: 'Student Empowerment',
    description:
      'Creating safe, inspiring avenues for learner voice, ethical leadership, and meaningful campus participation.',
  },
  {
    title: 'Institutional Development',
    description:
      'Shaping transparent processes, sustainable planning habits, and an enduring culture of institutional care.',
  },
  {
    title: 'Research Culture',
    description:
      'Encouraging disciplined curiosity, cross-disciplinary inquiry, and integrity in academic investigation.',
  },
  {
    title: 'Industry Collaboration',
    description:
      'Cultivating purposeful external dialogues that broaden learner exposure and enrich practical instruction.',
  },
];

export interface LeadershipInitiative {
  id: string;
  number: string;
  title: string;
  domain: Exclude<LeadershipDomainKey, 'All'>;
  audience: string;
  summary: string;
  fullBrief: string;
  objectives: string[];
  imageKey: keyof typeof MEDIA;
}

export const LEADERSHIP_INITIATIVES: LeadershipInitiative[] = [
  {
    id: 'future-ready-learning',
    number: '01',
    title: 'Future-Ready Learning Programme',
    domain: 'Academic Leadership',
    audience: 'Curriculum Teams & Learners',
    summary:
      'An illustrative curriculum-renewal framework aligning core academic foundations with digital fluency, critical thinking, and adaptable problem solving.',
    fullBrief:
      'Designed conceptually for this fictional institution, the Future-Ready Learning Programme brings faculty teams together to review course structures regularly, weaving interactive inquiry, ethical technology use, and real-world case analysis alongside foundational theory.',
    objectives: [
      'Promote active, discussion-led seminar teaching across disciplines',
      'Integrate foundational digital literacy and responsible information use',
      'Encourage reflective portfolio assessments over rote recall alone',
    ],
    imageKey: 'campusLibrary',
  },
  {
    id: 'faculty-excellence',
    number: '02',
    title: 'Faculty Excellence Programme',
    domain: 'Faculty Development',
    audience: 'Teaching Faculty & Mentors',
    summary:
      'A structured mentoring and peer-learning initiative supporting educators in reflective teaching, assessment design, and academic leadership growth.',
    fullBrief:
      'In this illustrative model, experienced educators collaborate with newly appointed faculty through open classroom dialogues, seasonal pedagogy roundtables, and shared teaching resource libraries designed to elevate confidence and craft.',
    objectives: [
      'Establish voluntary peer-mentorship pairings for early-career educators',
      'Facilitate semester workshops on inclusive assessment and facilitation',
      'Create collaborative spaces to exchange effective teaching practices',
    ],
    imageKey: 'facultyResearch',
  },
  {
    id: 'student-leadership-forum',
    number: '03',
    title: 'Student Leadership Forum',
    domain: 'Student Empowerment',
    audience: 'Student Representatives & Cohorts',
    summary:
      'A participatory campus platform inviting learners to co-design academic events, peer support circles, and responsible civic engagement projects.',
    fullBrief:
      'Built to nurture voice and accountability, this illustrative forum connects student representatives with academic mentors to plan inter-disciplinary dialogues, community outreach initiatives, and welcoming orientation activities.',
    objectives: [
      'Develop public communication, listening, and collaborative planning skills',
      'Provide structured channels for constructive student feedback',
      'Encourage peer-led academic study groups and community care',
    ],
    imageKey: 'studentsForum',
  },
  {
    id: 'research-innovation-cell',
    number: '04',
    title: 'Research & Innovation Cell',
    domain: 'Research Culture',
    audience: 'Faculty & Student Researchers',
    summary:
      'An interdisciplinary incubator guiding foundational research literacy, collaborative problem exploration, and ethical scholarly presentation.',
    fullBrief:
      'Conceived as a welcoming hub for curious minds, the illustrative Research & Innovation Cell lowers barriers to structured inquiry through guided reading clubs, methodology workshops, and annual campus symposiums showcasing works-in-progress.',
    objectives: [
      'Introduce undergraduate learners to structured inquiry and ethics',
      'Foster interdisciplinary mini-projects connecting complementary fields',
      'Host reflective internal colloquia for constructive peer review',
    ],
    imageKey: 'facultyResearch',
  },
  {
    id: 'inclusive-campus',
    number: '05',
    title: 'Inclusive Campus Initiative',
    domain: 'Institutional Development',
    audience: 'Entire Campus Community',
    summary:
      'A holistic commitment advancing accessibility, belonging, equitable advising, and respectful dialogue across every corner of institutional life.',
    fullBrief:
      'This illustrative institutional framework prioritizes barrier-free academic spaces, accessible reading formats, thoughtful scheduling, and welcoming peer onboarding so every student and staff member can participate with dignity.',
    objectives: [
      'Embed inclusive design awareness across teaching and campus services',
      'Strengthen first-year transition support and mentoring continuity',
      'Encourage respectful civic discourse grounded in mutual empathy',
    ],
    imageKey: 'lectureHall',
  },
  {
    id: 'industry-connect',
    number: '06',
    title: 'Industry Connect Programme',
    domain: 'Industry Collaboration',
    audience: 'Senior Students & Visiting Mentors',
    summary:
      'A purposeful exchange network linking classroom learning with practitioner dialogues, applied studio briefs, and career-readiness reflection.',
    fullBrief:
      'Rather than transactional placement alone, this illustrative programme fosters ongoing dialogue with visiting practitioners, enabling learners to hear diverse career trajectories, test practical questions, and build professional composure.',
    objectives: [
      'Convene guest seminars exploring evolving workplace ethics and craft',
      'Facilitate problem-solving studios inspired by authentic challenges',
      'Guide learners in articulating applied skills clearly and honestly',
    ],
    imageKey: 'heroPortrait',
  },
];

export type MilestoneCategory =
  | 'All'
  | 'Professional Milestones'
  | 'Academic Contributions'
  | 'Leadership Initiatives'
  | 'Institutional Goals'
  | 'Professional Development'
  | 'Recognition & Honours';

export interface MilestoneItem {
  id: string;
  timeframe: string;
  category: Exclude<MilestoneCategory, 'All'>;
  title: string;
  description: string;
  kind: 'Illustrative Milestone' | 'Illustrative Goal' | 'Fictional Profile Note';
}

export const MILESTONE_CATEGORIES: MilestoneCategory[] = [
  'All',
  'Professional Milestones',
  'Academic Contributions',
  'Leadership Initiatives',
  'Institutional Goals',
  'Professional Development',
  'Recognition & Honours',
];

export const ACHIEVEMENTS_AND_MILESTONES: MilestoneItem[] = [
  {
    id: 'ms-1',
    timeframe: '2022 – Present',
    category: 'Professional Milestones',
    title: 'Appointment as Fictional Principal of Veyra Institute',
    description:
      'Illustrative progression into senior institutional stewardship, guiding academic priorities, cross-departmental cohesion, and long-horizon campus culture.',
    kind: 'Illustrative Milestone',
  },
  {
    id: 'ms-2',
    timeframe: '2018 – 2022',
    category: 'Professional Milestones',
    title: 'Serving as Vice Principal & Academic Review Lead',
    description:
      'Illustrative leadership chapter coordinating academic calendars, faculty consultations, and learner feedback mechanisms during rapid educational shifts.',
    kind: 'Illustrative Milestone',
  },
  {
    id: 'ac-1',
    timeframe: '2014 – Present',
    category: 'Academic Contributions',
    title: 'Reflective Curriculum Frameworks',
    description:
      'Illustrative body of internal syllabus templates emphasizing clear learning outcomes, interdisciplinary inquiry, and formative student feedback.',
    kind: 'Illustrative Milestone',
  },
  {
    id: 'ac-2',
    timeframe: '2016 – 2021',
    category: 'Academic Contributions',
    title: 'Faculty Pedagogy Discussion Series',
    description:
      'Illustrative internal reading circles and roundtables examining inclusive instruction, active seminar dialogue, and academic integrity.',
    kind: 'Illustrative Milestone',
  },
  {
    id: 'li-1',
    timeframe: '2022 – 2025',
    category: 'Leadership Initiatives',
    title: 'Launch Concept: Future-Ready & Faculty Excellence Programmes',
    description:
      'Illustrative flagship programmes conceived to pair educator mentorship with thoughtful, skill-centred classroom renewal.',
    kind: 'Illustrative Milestone',
  },
  {
    id: 'li-2',
    timeframe: '2023 – Present',
    category: 'Leadership Initiatives',
    title: 'Strengthening the Student Leadership Forum & Research Cell',
    description:
      'Illustrative structures encouraging student voice, peer mentorship, and collaborative undergraduate inquiry across disciplines.',
    kind: 'Illustrative Milestone',
  },
  {
    id: 'ig-1',
    timeframe: '2026 – 2028 Horizon',
    category: 'Institutional Goals',
    title: 'Expanding Inclusive Access & Universal Design',
    description:
      'A forward-looking illustrative goal aimed at embedding accessibility checks across digital resources, advising touchpoints, and physical study spaces.',
    kind: 'Illustrative Goal',
  },
  {
    id: 'ig-2',
    timeframe: '2026 – 2029 Horizon',
    category: 'Institutional Goals',
    title: 'Deepening Community & Practitioner Partnerships',
    description:
      'An illustrative developmental target focused on cultivating meaningful dialogues with civic organizations and interdisciplinary mentors.',
    kind: 'Illustrative Goal',
  },
  {
    id: 'pd-1',
    timeframe: 'Ongoing Focus',
    category: 'Professional Development',
    title: 'Educational Leadership & Governance Reflection',
    description:
      'Illustrative commitment to continuous study in ethical institutional stewardship, academic quality assurance, and collaborative conflict resolution.',
    kind: 'Fictional Profile Note',
  },
  {
    id: 'pd-2',
    timeframe: 'Ongoing Focus',
    category: 'Professional Development',
    title: 'Digital Pedagogy & Inclusive Assessment Literacy',
    description:
      'Illustrative orientation toward evaluating emerging educational tools thoughtfully through the lens of human mentorship and equity.',
    kind: 'Fictional Profile Note',
  },
  {
    id: 'rh-1',
    timeframe: 'Illustrative Placeholder',
    category: 'Recognition & Honours',
    title: 'Fictional Recognition — Community Mentorship Appreciation',
    description:
      'No real-world awards are claimed on this site. In an actual portfolio, this space would document verified institutional honours and peer citations.',
    kind: 'Fictional Profile Note',
  },
  {
    id: 'rh-2',
    timeframe: 'Illustrative Placeholder',
    category: 'Recognition & Honours',
    title: 'Fictional Recognition — Academic Leadership Commendation',
    description:
      'Reserved exclusively as a structural placeholder for the educational incubation project. No rankings, accreditations, or external awards are fabricated.',
    kind: 'Fictional Profile Note',
  },
];
