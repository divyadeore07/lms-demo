import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutGrid,
  Play,
  FileText,
  Landmark,
  Megaphone,
  ClipboardList,
  Newspaper,
  BarChart3,
  Lock,
  CheckCircle,
  CreditCard,
  BookOpen,
  Award,
  Bot,
  Send,
  Sparkles,
  Flame,
  Bookmark,
  BookmarkCheck,
  ShieldCheck,
  Train,
  Briefcase,
  X,
  MessageSquare,
  GraduationCap,
  Printer,
  CheckCircle2,
  Bell,
  Globe,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  Menu,
  LogOut,
  UploadCloud,
  ExternalLink,
  MapPin,
  TrendingUp,
  Cpu,
  Video,
} from 'lucide-react';
import {
  DIGITAL_LIBRARY_ITEMS,
  AWARENESS_MODULES,
  CURRENT_AFFAIRS_LIST,
} from './lmsData';

const EXAM_HUB_VERTICALS = [
  {
    id: 'upsc',
    tag: 'Vertical 1 • Central',
    title: 'UPSC Civil Services & Executive',
    exams: 'CSE (IAS/IPS/IFS), IFoS, CAPF (AC), EPFO',
    icon: Landmark,
    points: [
      'Prelims GS Paper-I (Polity, History, Geo, Econ) + CSAT Paper-II',
      'Class 6–12 NCERT Foundation + Mains GS I–IV & Essay Notes',
      'Timed Question Bank & Previous Year Analytical Drills',
    ],
  },
  {
    id: 'ssc',
    tag: 'Vertical 2 • Central',
    title: 'Staff Selection Commission (SSC)',
    exams: 'SSC CGL, CHSL, MTS, GD Constable, CPO, JE',
    icon: Award,
    points: [
      'Quantitative Aptitude (Arithmetic & Adv. Maths) + Reasoning',
      'General Awareness & English Comprehension Tier-I/II Drills',
      'Class 6–10 NCERT Science & Static GK Capsules',
    ],
  },
  {
    id: 'mpsc',
    tag: 'Vertical 3 • Maharashtra State',
    title: 'MPSC Rajyaseva, Combine & State Bharti',
    exams: 'Rajyaseva, Group B/C Combine, Talathi, Police, ZP',
    icon: Landmark,
    points: [
      'Maharashtra State Board (Balbharati) History, Geography & Polity',
      'Marathi & English Grammar + Comprehension Mastery',
      'Bilingual Prelims & Mains Sectional Mock Tests',
    ],
  },
  {
    id: 'banking',
    tag: 'Vertical 4 • Banking & Insurance',
    title: 'IBPS, SBI, RBI, NABARD & LIC',
    exams: 'IBPS PO/Clerk, RRB, SBI PO/Clerk, RBI Grade B, LIC AAO',
    icon: Briefcase,
    points: [
      'Quantitative Aptitude & Data Interpretation Speed Sets',
      'Logical Reasoning (Puzzles & Seating) + English RC',
      'Last 6 Months Banking & Financial Awareness',
    ],
  },
  {
    id: 'railways',
    tag: 'Vertical 5 • Central',
    title: 'Railway Recruitment Board (RRB)',
    exams: 'RRB NTPC, Group D, ALP, Technician, JE, RPF',
    icon: Train,
    points: [
      'General Science (Class 6–10 NCERT High-Weightage Focus)',
      'Mathematics, Arithmetic & General Intelligence',
      'CBT-1 & CBT-2 Timed Mock Drills',
    ],
  },
  {
    id: 'defence-teaching',
    tag: 'Verticals 6 & 7 • Defence, Teaching & PSU',
    title: 'NDA, CDS, AFCAT, CTET, MAHA-TET & GATE',
    exams: 'NDA, CDS, AFCAT • CTET, MAHA-TET, TAIT, UGC NET • GATE',
    icon: GraduationCap,
    points: [
      'NDA/CDS Mathematics & General Ability Test (GAT)',
      'Child Development & Pedagogy (CDP) + Language I & II',
      'Core Technical & General Aptitude Modules',
    ],
  },
];

const NEWSPAPER_TOPICS = [
  {
    id: 'polity',
    label: 'Polity & Governance',
    paperCode: 'GS PAPER II',
    editionTag: 'VOL. XIV • PARLIAMENT & CONSTITUTIONAL DESK',
    dateLabel: 'TUESDAY, DECEMBER 8, 2026',
    icon: Landmark,
    headline:
      'Parliament Reviews Digital Public Infrastructure & AI Governance Framework for Public Service Delivery',
    subhead:
      'Inter-ministerial committee outlines interoperable identity, vernacular governance rails, and DPDP audit standards across states.',
    body: [
      'A high-level review tabled in New Delhi highlighted how India’s Digital Public Infrastructure (DPI) stack—spanning DigiLocker, UMANG, and Bhashini—is being integrated with state-level public service portals under Article 21 privacy safeguards.',
      'For UPSC Prelims and MPSC Rajyaseva aspirants, key takeaway areas include constitutional morality, delegated legislation under the Digital Personal Data Protection (DPDP) Act, and cooperative federalism in e-governance.',
    ],
    prelimsPointer:
      'Prelims Fact: Under the DPDP framework, Data Fiduciaries must provide clear consent notices and ensure verifiable parental consent for minors.',
    columns: [
      {
        section: 'CONSTITUTIONAL LAW • ARTICLE 14 & 21',
        title:
          'Supreme Court Bench Examines Algorithmic Transparency in Welfare Exclusion',
        summary:
          'Legal experts emphasize human-in-the-loop grievance redressal whenever automated verification flags ration or pension beneficiaries.',
        source: 'PIB Law & Justice',
        url: 'https://pib.gov.in/',
      },
      {
        section: 'PARLIAMENTARY COMMITTEES',
        title:
          'Standing Committees Recommend Unified State Citizen Charters',
        summary:
          'Focus on time-bound Right to Public Services (RTS) delivery modelled on Maharashtra’s Aaple Sarkar framework.',
        source: 'PRS Legislative Research',
        url: 'https://prsindia.org/',
      },
    ],
    dailyMcq: {
      question:
        'Which ministry spearheads the National Language Translation Mission (BHASHINI) in India?',
      options: [
        'Ministry of Education',
        'Ministry of Electronics and Information Technology (MeitY)',
        'Ministry of Culture',
        'Ministry of Information and Broadcasting',
      ],
      answer: 'Ministry of Electronics and Information Technology (MeitY)',
    },
  },
  {
    id: 'education',
    label: 'Education & Skill Dev',
    paperCode: 'GS PAPER II • NEP 2020',
    editionTag: 'VOL. XIV • NATIONAL EDUCATION & DIGITAL LEARNING DESK',
    dateLabel: 'TUESDAY, DECEMBER 8, 2026',
    icon: GraduationCap,
    headline:
      'NEP 2020 Credit Framework & Open Digital Textbooks Expand Multilingual Access Across Higher and School Education',
    subhead:
      'UGC and NCERT align Academic Bank of Credits (ABC) with open-access QR-enabled textbooks on DIKSHA and ePathshala.',
    body: [
      'The Ministry of Education reviewed the nationwide rollout of the Academic Bank of Credits (ABC) and APAAR ID integration across central and state universities, enabling seamless multiple entry-exit pathways.',
      'Simultaneously, NCERT and state SCERTs have accelerated bilingual textbook updates in Marathi, Hindi, and regional languages so rural competitive exam and school learners receive zero-cost curriculum parity.',
    ],
    prelimsPointer:
      'Prelims Fact: DIKSHA (Digital Infrastructure for Knowledge Sharing) is an initiative of NCERT under the Ministry of Education supporting QR-coded Energized Textbooks.',
    columns: [
      {
        section: 'HIGHER EDUCATION • UGC',
        title:
          'National Credit Framework (NCrF) Integrates Vocational & General Streams',
        summary:
          'Students can accumulate credits from SWAYAM MOOCs, internships, and skill modules toward undergraduate degrees.',
        source: 'UGC Official Portal',
        url: 'https://www.ugc.gov.in/',
      },
      {
        section: 'SCHOOL CURRICULUM • NCERT',
        title:
          'Open-Access NCERT & ePathshala Repositories Record Surge in Rural Downloads',
        summary:
          'Offline-capable PDF and EPUB modules bridge last-mile bandwidth gaps for Class 6–12 foundational studies.',
        source: 'NCERT Textbooks',
        url: 'https://ncert.nic.in/textbook.php',
      },
    ],
    dailyMcq: {
      question:
        'Which portal serves as the joint initiative of the Ministry of Education and NCERT for disseminating free digital textbooks and e-resources?',
      options: ['ePathshala', 'e-NAM', 'UMANG', 'GeM'],
      answer: 'ePathshala',
    },
  },
  {
    id: 'maharashtra',
    label: 'Maharashtra & MPSC',
    paperCode: 'MPSC SPECIAL • STATE',
    editionTag: 'VOL. XIV • MUMBAI, PUNE & NAGPUR STATE DESK',
    dateLabel: 'TUESDAY, DECEMBER 8, 2026',
    icon: MapPin,
    headline:
      'Maharashtra Expands eBalbharati Digital Library & District Competitive Exam Study Centres for Rural Aspirants',
    subhead:
      'State Bureau textbooks and district libraries receive high-speed digital reading terminals for MPSC Rajyaseva, Combine, and Talathi candidates.',
    body: [
      'The Maharashtra State Bureau of Textbook Production and Curriculum Research (Balbharati) has indexed Class 6 to 12 History, Geography, and Civics volumes with bilingual Marathi-English searchability.',
      'For MPSC aspirants, direct mastery of Balbharati texts remains essential for questions covering Maharashtra’s social reformers, Sahyadri physiography, river basins, and Panchayat Raj institutions.',
    ],
    prelimsPointer:
      'MPSC Fact: Balbharati (Maharashtra State Bureau of Textbook Production and Curriculum Research) is headquartered in Pune and was established in 1967.',
    columns: [
      {
        section: 'MAHARASHTRA ECONOMY & INFRA',
        title:
          'Samruddhi Mahamarg Agro-Logistics Nodes Boost Vidarbha & Marathwada Exports',
        summary:
          'Cold-chain hubs along Nagpur–Mumbai corridor link FPOs directly to JNPT and Navi Mumbai ports.',
        source: 'DGIPR Maharashtra',
        url: 'https://mahasamvad.in/',
      },
      {
        section: 'STATE BOARD ARCHIVES',
        title:
          'Free Marathi & English eBalbharati PDFs Available Without Paywall',
        summary:
          'Aspirants preparing for MPSC Group B & C Combine can download official state board editions directly.',
        source: 'eBalbharati Portal',
        url: 'https://books.ebalbharati.in/',
      },
    ],
    dailyMcq: {
      question:
        'In which city is the headquarters of Balbharati (Maharashtra State Bureau of Textbook Production and Curriculum Research) located?',
      options: ['Mumbai', 'Pune', 'Nagpur', 'Chhatrapati Sambhajinagar'],
      answer: 'Pune',
    },
  },
  {
    id: 'economy',
    label: 'Economy & RBI',
    paperCode: 'GS PAPER III • BANKING',
    editionTag: 'VOL. XIV • MUMBAI MONETARY & FISCAL DESK',
    dateLabel: 'TUESDAY, DECEMBER 8, 2026',
    icon: TrendingUp,
    headline:
      'RBI Monetary Policy Committee Retains Stance Amid Balanced Growth-Inflation Dynamics and Digital Payment Expansion',
    subhead:
      'Central bank highlights resilient domestic demand, healthy bank balance sheets, and offline UPI Lite adoption in semi-urban districts.',
    body: [
      'At its bi-monthly review in Mumbai, the Monetary Policy Committee (MPC) kept the policy repo rate unchanged while reiterating its commitment to aligning headline CPI inflation durably with the 4% target.',
      'For UPSC, SSC, and IBPS/SBI banking aspirants, key concepts include Standing Deposit Facility (SDF), Liquidity Adjustment Facility (LAF), and Priority Sector Lending (PSL) norms for MSMEs and small farmers.',
    ],
    prelimsPointer:
      'Prelims Fact: The Monetary Policy Committee (MPC) is a statutory body constituted under Section 45ZB of the amended RBI Act, 1934, with 6 members.',
    columns: [
      {
        section: 'BANKING & FINTECH',
        title:
          'UPI Cross-Border Linkages Expand Remittance Corridors Across Asia',
        summary:
          'NPCI International integrates QR interoperability to lower transaction costs for Indian diaspora and travelers.',
        source: 'RBI Press Releases',
        url: 'https://www.rbi.org.in/',
      },
      {
        section: 'PUBLIC FINANCE',
        title:
          'Capital Expenditure Multiplier Drives State Infrastructure Grants',
        summary:
          '50-year interest-free capex loans continue to incentivize urban transit and green energy projects.',
        source: 'Ministry of Finance',
        url: 'https://finmin.nic.in/',
      },
    ],
    dailyMcq: {
      question:
        'Under which section of the Reserve Bank of India Act, 1934 was the Monetary Policy Committee (MPC) constituted?',
      options: ['Section 22', 'Section 45ZB', 'Section 17', 'Section 35A'],
      answer: 'Section 45ZB',
    },
  },
  {
    id: 'science',
    label: 'Science & Environment',
    paperCode: 'GS PAPER III • S&T',
    editionTag: 'VOL. XIV • BENGALURU SPACE & CLIMATE DESK',
    dateLabel: 'TUESDAY, DECEMBER 8, 2026',
    icon: Cpu,
    headline:
      'ISRO & Ministry of Earth Sciences Deploy High-Resolution Ocean Buoys to Track Konkan Monsoon Variability',
    subhead:
      'Real-time sea-surface temperature and upper-ocean telemetry strengthen district-level cyclone and agro-meteorological warnings.',
    body: [
      'A joint observational network operated by ISRO and the Indian National Centre for Ocean Information Services (INCOIS) has upgraded moored buoys across the eastern Arabian Sea off Maharashtra and Goa.',
      'The dataset feeds directly into coupled ocean-atmosphere numerical weather models, improving short-range heavy rainfall forecasts for coastal districts and Western Ghats watersheds.',
    ],
    prelimsPointer:
      'Prelims Fact: INCOIS (Indian National Centre for Ocean Information Services) is an autonomous organization under the Ministry of Earth Sciences located in Hyderabad.',
    columns: [
      {
        section: 'BIODIVERSITY • WESTERN GHATS',
        title:
          'Citizen-Science Mapping Documents Endemic Amphibians Across Sahyadri Plateaus',
        summary:
          'Lateritic rock plateaus (Sada) in Konkan identified as vital seasonal micro-habitats requiring conservation.',
        source: 'MoEFCC Bulletin',
        url: 'https://moef.gov.in/',
      },
      {
        section: 'SPACE TECHNOLOGY • ISRO',
        title:
          'NavIC L1 Civilian Band Adoption Widens in Precision Agriculture & Navigation',
        summary:
          'Indigenous regional satellite positioning enhances sub-meter mapping for land records and disaster response.',
        source: 'ISRO Portal',
        url: 'https://www.isro.gov.in/',
      },
    ],
    dailyMcq: {
      question:
        'Where is the Indian National Centre for Ocean Information Services (INCOIS) headquartered?',
      options: ['Chennai', 'Hyderabad', 'Kochi', 'Panaji'],
      answer: 'Hyderabad',
    },
  },
];

const QUICK_AI_PROMPTS = [
  'What is Article 32?',
  'MPSC syllabus books',
  'Banking exam prep',
];

function getYouTubeEmbedUrl(url = '') {
  const match = String(url).match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function StudentDashboard({
  lectures = [],
  setLectures,
  adminTestSeries = [],
  sharedLinks = [],
  alerts = [],
  userName = 'Student Learner',
  targetedExams = ['All Exams'],
  darkMode: externalDarkMode,
  toggleDarkMode,
  lang = 'en',
  setLang,
  onLogout,
}) {
  const hasAllExamsAccess =
    !targetedExams ||
    targetedExams.length === 0 ||
    targetedExams.includes('All Exams');

  const [internalDarkMode, setInternalDarkMode] = useState(
    Boolean(externalDarkMode)
  );
  const [localLang, setLocalLang] = useState(lang);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAlertsPopover, setShowAlertsPopover] = useState(false);

  const [tab, setTab] = useState('overview');
  const [paidUnlocked, setPaidUnlocked] = useState({});

  // Video Player & Watch-Time States
  const [activeVideoLecture, setActiveVideoLecture] = useState(null);
  const [lastWatchedId, setLastWatchedId] = useState(() => {
    const inProgress = lectures.find((l) => l.progress > 0 && l.progress < 100);
    return inProgress ? inProgress.id : lectures[0]?.id || null;
  });

  // Digital Library states
  const [libFilter, setLibFilter] = useState('All');
  const [selectedBook, setSelectedBook] = useState(null);
  const [savedBookIds, setSavedBookIds] = useState({});

  // Public Awareness pledge/read state
  const [completedAwareness, setCompletedAwareness] = useState({});

  // Admin-Uploaded Test Series & Recorded Grades Ledger
  const [selectedAdminTest, setSelectedAdminTest] = useState(null);
  const [testStarted, setTestStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [testResultsHistory, setTestResultsHistory] = useState([
    {
      id: 'RES-101',
      testTitle: 'Indian Constitution & Fundamental Rights Drill #1',
      vertical: 'UPSC / MPSC',
      date: 'Dec 04, 2026',
      scored: 8,
      total: 10,
      percent: 80,
      status: 'Passed (Merit)',
    },
    {
      id: 'RES-102',
      testTitle: 'Maharashtra Geography & Balbharati Core #2',
      vertical: 'MPSC Combine',
      date: 'Dec 06, 2026',
      scored: 9,
      total: 10,
      percent: 90,
      status: 'Distinction',
    },
  ]);

  // Topic-Wise Newspaper Current Affairs States
  const [selectedNewsTopicId, setSelectedNewsTopicId] = useState('polity');
  const [newsTopicAnswers, setNewsTopicAnswers] = useState({});

  // Floating Corner AI Bot Messenger State
  const [aiOpen, setAiOpen] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiHistory, setAiHistory] = useState([
    {
      role: 'assistant',
      text: 'Namaste! Ask me about any Indian Constitution Article, MPSC/UPSC NCERT mapping, or exam strategy.',
    },
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (typeof externalDarkMode === 'boolean') {
      setInternalDarkMode(externalDarkMode);
    }
  }, [externalDarkMode]);

  const isDark =
    typeof toggleDarkMode === 'function' && typeof externalDarkMode === 'boolean'
      ? externalDarkMode
      : internalDarkMode;

  const handleDarkToggle = () => {
    if (typeof toggleDarkMode === 'function') {
      toggleDarkMode();
    }
    setInternalDarkMode((prev) => !prev);
  };

  const activeLang = setLang ? lang : localLang;
  const handleLanguageChange = (code) => {
    setLocalLang(code);
    if (setLang) setLang(code);
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    if (!testStarted || submitted) return;
    const t = setInterval(() => setTimeLeft((p) => (p > 0 ? p - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [testStarted, submitted]);

  useEffect(() => {
    if (aiOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiHistory, aiOpen]);

  const simulateWatch = (id) => {
    setLastWatchedId(id);
    if (setLectures) {
      setLectures((prev) =>
        prev.map((l) =>
          l.id === id ? { ...l, progress: Math.min(100, l.progress + 30) } : l
        )
      );
    }
  };

  const openVideoPlayer = (lec) => {
    setActiveVideoLecture(lec);
    setLastWatchedId(lec.id);
  };

  const unlockPaidLecture = (lec) => {
    if (
      window.confirm(
        `EduBharat Payment Gateway:\nCourse: ${lec.title}\nFee: ₹${lec.price}\n\nProceed with payment?`
      )
    ) {
      setPaidUnlocked((prev) => ({ ...prev, [lec.id]: true }));
      setLastWatchedId(lec.id);
    }
  };

  const submitAiQuestion = (rawText) => {
    const prompt = rawText.trim();
    if (!prompt) return;

    const q = prompt.toLowerCase();
    let reply = `Verified Study Guidance for "${prompt}": Review the relevant NCERT / Balbharati chapter in your Digital Library, complete your enrolled lecture in My Courses, and check Admin-uploaded Test Series.`;

    if (q.includes('32') || q.includes('writ')) {
      reply =
        'Article 32 (Right to Constitutional Remedies) empowers citizens to approach the Supreme Court directly for enforcement of Fundamental Rights through five writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.';
    } else if (q.includes('mpsc') || q.includes('maharashtra')) {
      reply =
        'For MPSC Rajyaseva & Group B/C Combine: pair Maharashtra State Board (Balbharati) History & Geography with Class 6–12 NCERT Polity & Economy, plus Marathi & English grammar drills.';
    } else if (q.includes('banking') || q.includes('ibps') || q.includes('sbi')) {
      reply =
        'Banking & Insurance exams (IBPS, SBI, RBI Assistant, LIC) focus on Quantitative Aptitude (DI & Arithmetic), Logical Reasoning (Puzzles & Seating), English Comprehension, and last 6 months Banking & Financial Current Affairs.';
    }

    setAiHistory((prev) => [
      ...prev,
      { role: 'user', text: prompt },
      { role: 'assistant', text: reply },
    ]);
    setAiQuery('');
  };

  const handleAskAI = (e) => {
    e.preventDefault();
    submitAiQuestion(aiQuery);
  };

  const activeQuestions = selectedAdminTest?.questions || [];
  const score = activeQuestions.reduce(
    (acc, q) => (answers[q.id] === q.answer ? acc + 1 : acc),
    0
  );

  const handleFinishMockTest = () => {
    setSubmitted(true);
    const total = activeQuestions.length;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const newEntry = {
      id: `RES-${103 + testResultsHistory.length}`,
      testTitle: selectedAdminTest?.title || 'Admin Mock Assessment',
      vertical: selectedAdminTest?.examTrack || 'General',
      date: 'Dec 08, 2026',
      scored: score,
      total,
      percent: pct,
      status: pct >= 75 ? 'Distinction' : pct >= 50 ? 'Passed' : 'Needs Revision',
    };
    setTestResultsHistory((prev) => [newEntry, ...prev]);
  };

  // Watch-Time Driven Attendance & Progress Calculations
  const completedLecturesCount = lectures.filter((l) => l.progress >= 90).length;
  const totalWatchPercent =
    lectures.length > 0
      ? Math.round(
          lectures.reduce((sum, l) => sum + (l.progress || 0), 0) /
            lectures.length
        )
      : 0;

  const watchDrivenAttendance = Math.min(
    100,
    Math.round(totalWatchPercent * 0.65 + 35)
  );

  const avgTestScore =
    testResultsHistory.length > 0
      ? Math.round(
          testResultsHistory.reduce((sum, r) => sum + r.percent, 0) /
            testResultsHistory.length
        )
      : 0;

  const continueLecture =
    lectures.find((l) => l.id === lastWatchedId) ||
    lectures.find((l) => l.progress > 0 && l.progress < 100) ||
    lectures[0];

  const activeEdition =
    NEWSPAPER_TOPICS.find((t) => t.id === selectedNewsTopicId) ||
    NEWSPAPER_TOPICS[0];

  // Top Navbar Links (matching HomePage structure)
  const navLinks = [
    { id: 'overview', label: activeLang === 'mr' ? 'मुख्यपृष्ठ' : 'Home' },
    { id: 'my-courses', label: activeLang === 'mr' ? 'अभ्यासक्रम' : 'Courses' },
    { id: 'library', label: activeLang === 'mr' ? 'ग्रंथालय' : 'Library' },
    {
      id: 'affairs',
      label: activeLang === 'mr' ? 'चालू घडामोडी' : 'Current Affairs',
    },
    { id: 'tests', label: activeLang === 'mr' ? 'सराव चाचणी' : 'Test Series' },
  ];

  // Left Sidebar Tabs
  const TABS = [
    {
      id: 'overview',
      label: 'Study Desk Overview',
      icon: LayoutGrid,
      badge: null,
    },
    {
      id: 'my-courses',
      label: 'My Courses',
      icon: Play,
      badge: `${completedLecturesCount}/${lectures.length}`,
    },
    {
      id: 'library',
      label: 'Digital Library',
      icon: BookOpen,
      badge: `${DIGITAL_LIBRARY_ITEMS.length + sharedLinks.length}`,
    },
    ...(hasAllExamsAccess
      ? [{ id: 'exams', label: '7 Exam Verticals', icon: Landmark, badge: 'All' }]
      : []),
    { id: 'awareness', label: 'Public Awareness', icon: Megaphone, badge: null },
    {
      id: 'tests',
      label: 'Test Series',
      icon: ClipboardList,
      badge: adminTestSeries.length > 0 ? `${adminTestSeries.length}` : null,
    },
    { id: 'affairs', label: 'Current Affairs', icon: Newspaper, badge: 'Daily' },
    { id: 'certificates', label: 'Certificates', icon: Award, badge: '2' },
    {
      id: 'attendance',
      label: 'Attendance & Grades',
      icon: BarChart3,
      badge: `${watchDrivenAttendance}%`,
    },
  ];

  const libraryCategories = [
    'All',
    ...Array.from(new Set(DIGITAL_LIBRARY_ITEMS.map((b) => b.category))),
  ];
  const filteredLibraryBooks =
    libFilter === 'All'
      ? DIGITAL_LIBRARY_ITEMS
      : DIGITAL_LIBRARY_ITEMS.filter((b) => b.category === libFilter);

  // EduBharat HomePage-Aligned Civic Theme Tokens
  const pageBg = isDark
    ? 'bg-[#101216] text-slate-100'
    : 'bg-[#FAF8F3] text-[#0F172A]';

  const cardSurface = isDark
    ? 'bg-[#171A21] border-slate-800 text-slate-100'
    : 'bg-white border-slate-200/90 text-[#0F172A] shadow-2xs';

  const insetSurface = isDark
    ? 'bg-[#12151B] border-slate-800 text-slate-300'
    : 'bg-[#F4F1EA] border-slate-200/80 text-slate-800';

  const paperSurface = isDark
    ? 'bg-[#191714] border-stone-700 text-stone-100'
    : 'bg-[#F8F4EA] border-stone-400 text-stone-900 shadow-sm';

  const paperRule = isDark ? 'border-stone-700' : 'border-stone-400';

  const mutedText = isDark ? 'text-slate-400' : 'text-slate-600';

  return (
    <div
      className={`edubharat-bilingual-font min-h-screen flex flex-col transition-colors duration-300 ${pageBg}`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .edubharat-bilingual-font {
          font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', system-ui, -apple-system, sans-serif;
          font-feature-settings: "cv02", "cv03", "cv04", "cv11";
        }
        @keyframes dashFadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes progressShine {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes botBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes chatPopIn {
          from { opacity: 0; transform: translateY(12px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .dash-enter {
          animation: dashFadeUp 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .book-shelf-card {
          border-radius: 6px 20px 20px 6px;
          box-shadow: 3px 4px 0px rgba(148, 163, 184, 0.22);
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
        }
        .book-shelf-card:hover {
          transform: translateY(-4px);
          box-shadow: 5px 8px 18px rgba(15, 23, 42, 0.12);
        }
        .progress-bar-animated {
          background-image: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.25) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          background-size: 200% 100%;
          animation: progressShine 2.6s linear infinite;
        }
        .ai-bot-float {
          animation: botBob 3.4s ease-in-out infinite;
        }
        .ai-messenger-pop {
          animation: chatPopIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .dash-enter,
          .book-shelf-card,
          .progress-bar-animated,
          .ai-bot-float,
          .ai-messenger-pop {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* CIVIC TRICOLOR TOP ACCENT BAR (Identical to HomePage) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-[#D97706] via-[#1E3A8A] to-[#15803D]"
      />

      {/* FLOATING NAVBAR (Aligned with HomePage, Student Name Removed) */}
      <div className="fixed top-3.5 left-0 right-0 z-40 px-4 sm:px-6">
        <header
          className={`max-w-6xl mx-auto rounded-2xl px-4 sm:px-5 h-16 flex items-center justify-between gap-2 border transition-all duration-300 ${
            isDark
              ? 'bg-[#171A21]/95 backdrop-blur-md border-slate-800 shadow-xl shadow-black/30'
              : 'bg-white/95 backdrop-blur-md border-slate-200/90 shadow-md shadow-slate-900/5'
          }`}
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => setTab('overview')}
            className="flex items-center gap-2.5 shrink-0 group cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E3A8A] via-[#15803D] to-[#D97706] flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="leading-none">
              <span className="font-extrabold text-base sm:text-lg tracking-tight block">
                {activeLang === 'mr' ? 'एज्युभारत (EduBharat)' : 'EduBharat'}
              </span>
              <span
                className={`text-[10px] font-semibold tracking-wide hidden xl:block ${mutedText}`}
              >
                {activeLang === 'mr'
                  ? 'परीक्षा व डिजिटल ग्रंथालय'
                  : 'Exams & Digital Library'}
              </span>
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 text-xs xl:text-sm font-semibold">
            {navLinks.map((link) => {
              const active = tab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => setTab(link.id)}
                  className={`px-2.5 py-1.5 rounded-xl transition whitespace-nowrap cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-[#1E3A8A]/25 text-blue-300 font-bold'
                        : 'bg-blue-50 text-[#1E3A8A] font-bold'
                      : isDark
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                      : 'text-slate-700 hover:text-[#1E3A8A] hover:bg-blue-50/80'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Notification Bell with Live Faculty Alerts */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowAlertsPopover((prev) => !prev)}
                title="Live Class & Exam Alerts"
                aria-label="Notifications"
                className={`relative p-2 rounded-xl border transition cursor-pointer ${
                  isDark
                    ? 'bg-slate-900 border-slate-700 text-amber-400 hover:bg-slate-800'
                    : 'bg-amber-50/80 border-amber-200 text-[#B45309] hover:bg-amber-100/80'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#15803D] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ring-white dark:ring-[#171A21]">
                  {alerts.length || 1}
                </span>
              </button>

              {showAlertsPopover && (
                <div
                  className={`absolute right-0 mt-2 w-80 rounded-2xl border-2 p-4 shadow-xl z-50 text-left ${cardSurface}`}
                >
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200/60 dark:border-slate-800">
                    <span className="font-extrabold text-xs text-[#B45309] dark:text-amber-400">
                      Faculty &amp; Live Alerts ({alerts.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAlertsPopover(false)}
                      className="text-[11px] font-bold opacity-65 hover:opacity-100 cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {alerts.length === 0 ? (
                      <p className={`text-xs ${mutedText}`}>
                        No new alerts right now.
                      </p>
                    ) : (
                      alerts.map((a) => (
                        <div
                          key={a.id}
                          className="text-xs border-l-2 border-[#15803D] pl-2.5 py-0.5"
                        >
                          <p className="font-bold">{a.title}</p>
                          <p className={`text-[11px] ${mutedText}`}>
                            {a.time} • {a.host}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* English & Marathi Switcher */}
            <div
              role="group"
              aria-label="Language Switcher"
              className={`flex items-center p-0.5 rounded-xl border text-[11px] font-extrabold ${
                isDark
                  ? 'bg-slate-900/90 border-slate-700'
                  : 'bg-slate-100/90 border-slate-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5 mx-1 text-[#1E3A8A] dark:text-blue-400 hidden sm:block" />
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                  activeLang === 'en'
                    ? 'bg-[#1E3A8A] text-white shadow-2xs'
                    : `${mutedText} hover:text-[#1E3A8A]`
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('mr')}
                className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                  activeLang === 'mr'
                    ? 'bg-[#15803D] text-white shadow-2xs'
                    : `${mutedText} hover:text-[#15803D]`
                }`}
              >
                मराठी
              </button>
            </div>

            {/* Light & Dark Mode Toggle Button */}
            <button
              type="button"
              onClick={handleDarkToggle}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isDark
                  ? 'bg-slate-900 border-amber-500/40 text-amber-400 hover:bg-slate-800'
                  : 'bg-slate-100/80 border-slate-200 text-[#1E3A8A] hover:bg-blue-50'
              }`}
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={handleToggleFullscreen}
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              aria-label="Toggle Fullscreen"
              className={`hidden sm:inline-flex p-2 rounded-xl border transition cursor-pointer ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            {/* Sign Out Button */}
            {typeof onLogout === 'function' && (
              <button
                type="button"
                onClick={onLogout}
                title="Sign Out"
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  isDark
                    ? 'border-slate-700 text-slate-300 hover:bg-rose-950/50 hover:text-rose-300'
                    : 'border-slate-200 text-slate-700 hover:bg-rose-50 hover:text-rose-700'
                }`}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              className={`lg:hidden p-2 rounded-xl border cursor-pointer ${cardSurface}`}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl border p-4 shadow-xl space-y-2 ${
              isDark
                ? 'bg-[#171A21]/98 border-slate-800 text-slate-100'
                : 'bg-white/98 border-slate-200 text-[#0F172A]'
            }`}
          >
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    setTab(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold text-left cursor-pointer ${insetSurface}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MAIN DASHBOARD CONTAINER */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-24 pb-16 space-y-5 text-left relative">
        {/* Compact Student Study-Desk Header Banner (Focus Timer Removed) */}
        <div
          className={`relative overflow-hidden rounded-3xl border px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 dash-enter ${
            isDark
              ? 'bg-gradient-to-br from-[#171D2B] via-[#14201C] to-[#231B14] border-slate-800'
              : 'bg-gradient-to-br from-[#EEF2FF] via-[#EFF7F1] to-[#FDF5EB] border-amber-200/80 shadow-xs'
          }`}
        >
          <div className="space-y-1 relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider bg-[#1E3A8A] text-white">
                <Sparkles className="w-3 h-3 text-amber-300" />
                Student Study Desk
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold bg-amber-500/15 text-[#B45309] dark:text-amber-300 border border-amber-500/30">
                <Flame className="w-3 h-3 text-[#D97706] dark:text-amber-400" />
                12-Day Streak
              </span>
              {!hasAllExamsAccess && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold bg-[#15803D]/15 text-[#15803D] dark:text-emerald-300 border border-[#15803D]/30">
                  Track: {targetedExams[0]}
                </span>
              )}
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">
              Welcome back, {userName}
            </h1>
            <p className={`text-xs ${mutedText}`}>
              Resume your active module, browse NCERT &amp; Balbharati books, read today’s newspaper, and attempt Test Series.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setTab('my-courses')}
              className="inline-flex items-center gap-1.5 bg-[#15803D] hover:bg-emerald-700 text-white font-extrabold px-3.5 py-2 rounded-xl text-xs shadow-2xs transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              My Courses
            </button>
            <button
              type="button"
              onClick={() => setTab('tests')}
              className={`inline-flex items-center gap-1.5 font-extrabold px-3.5 py-2 rounded-xl text-xs border transition cursor-pointer ${
                isDark
                  ? 'bg-[#171A21]/90 border-slate-700 text-slate-100 hover:border-amber-500/50'
                  : 'bg-white/95 border-[#1E3A8A]/25 text-[#1E3A8A] hover:bg-blue-50/70'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              Test Series
            </button>
          </div>
        </div>

        {/* Main Layout: Curved Left Sidebar + Right Content Canvas */}
        <div className="flex flex-col lg:flex-row gap-5 items-start">
          {/* Left Vertical Navigation Rail */}
          <aside
            className={`w-full lg:w-60 shrink-0 rounded-3xl border p-3 lg:sticky lg:top-24 transition-colors ${cardSurface}`}
          >
            <div className="px-3 py-2 mb-2 border-b border-slate-200/70 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p
                  className={`text-[10px] font-extrabold uppercase tracking-wider ${mutedText}`}
                >
                  Learner ID
                </p>
                <p className="text-xs font-mono font-extrabold text-[#1E3A8A] dark:text-blue-400 mt-0.5">
                  EDU-2026-8841
                </p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#15803D] ring-4 ring-[#15803D]/15" />
            </div>

            <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              {TABS.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer text-left ${
                      active
                        ? 'bg-[#1E3A8A] text-white shadow-2xs'
                        : isDark
                        ? 'text-slate-300 hover:bg-slate-800/70'
                        : 'text-slate-700 hover:bg-[#F4F1EA] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active
                            ? 'text-amber-300'
                            : 'text-[#15803D] dark:text-emerald-400'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>

                    {item.badge && (
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-[#15803D]/12 text-[#15803D] dark:text-emerald-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Workspace Panels */}
          <div key={tab} className="flex-1 w-full min-w-0 space-y-5 dash-enter">
            {/* 1. OVERVIEW: COMPACT STATS + SMALL CONTINUE WATCHING + QUICK MODULES */}
            {tab === 'overview' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-3.5">
                  {[
                    {
                      label: 'Enrolled Courses',
                      val: `${completedLecturesCount} / ${lectures.length}`,
                      sub: `${totalWatchPercent}% Avg Watch-Time`,
                      accent: 'border-l-4 border-l-[#1E3A8A]',
                      badgeColor: 'text-[#1E3A8A] dark:text-blue-400',
                    },
                    {
                      label: 'Watch Attendance',
                      val: `${watchDrivenAttendance}%`,
                      sub: 'Synced with Video Hours',
                      accent: 'border-l-4 border-l-[#15803D]',
                      badgeColor: 'text-[#15803D] dark:text-emerald-400',
                    },
                    {
                      label: 'Test Series Avg',
                      val: `${avgTestScore}%`,
                      sub: `${adminTestSeries.length} Admin Tests Live`,
                      accent: 'border-l-4 border-l-[#D97706]',
                      badgeColor: 'text-[#B45309] dark:text-amber-400',
                    },
                    {
                      label: 'Faculty Notes',
                      val: `${sharedLinks.length} Shared`,
                      sub: 'Updated by Teachers',
                      accent: 'border-l-4 border-l-[#1E3A8A]',
                      badgeColor: 'text-[#1E3A8A] dark:text-blue-400',
                    },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className={`p-3.5 rounded-2xl border ${s.accent} ${cardSurface}`}
                    >
                      <p className={`text-[11px] font-bold ${mutedText}`}>
                        {s.label}
                      </p>
                      <p className="text-xl font-extrabold mt-0.5">{s.val}</p>
                      <p className={`text-[11px] font-bold mt-0.5 ${s.badgeColor}`}>
                        {s.sub}
                      </p>
                    </div>
                  ))}
                </div>

                {/* COMPACT CONTINUE WATCHING CARD */}
                {continueLecture && (
                  <div
                    className={`rounded-2xl border p-4 space-y-3 ${
                      isDark
                        ? 'bg-[#171A21] border-blue-500/35'
                        : 'bg-white border-[#1E3A8A]/25 shadow-2xs'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#15803D] text-white flex items-center justify-center shrink-0">
                          <Play className="w-4 h-4 fill-current" />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-400">
                              Continue Watching
                            </span>
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-300">
                              {continueLecture.category}
                            </span>
                            <span className={`text-[11px] ${mutedText}`}>
                              • {continueLecture.progress}% done
                            </span>
                          </div>
                          <h2 className="text-sm sm:text-base font-extrabold truncate mt-0.5">
                            {continueLecture.title}
                          </h2>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        {continueLecture.isPaid &&
                        !paidUnlocked[continueLecture.id] ? (
                          <button
                            type="button"
                            onClick={() => unlockPaidLecture(continueLecture)}
                            className="inline-flex items-center gap-1.5 bg-[#B45309] hover:bg-amber-700 text-white font-extrabold px-3.5 py-2 rounded-xl text-xs transition cursor-pointer"
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            Unlock ₹{continueLecture.price}
                          </button>
                        ) : (
                          <>
                            {continueLecture.videoUrl && (
                              <button
                                type="button"
                                onClick={() => {
                                  openVideoPlayer(continueLecture);
                                  setTab('my-courses');
                                }}
                                className="inline-flex items-center gap-1.5 bg-[#1E3A8A] hover:bg-blue-800 text-white font-extrabold px-3 py-2 rounded-xl text-xs transition cursor-pointer"
                              >
                                <Video className="w-3.5 h-3.5" />
                                Play
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => simulateWatch(continueLecture.id)}
                              className="inline-flex items-center gap-1.5 bg-[#15803D] hover:bg-emerald-700 text-white font-extrabold px-3.5 py-2 rounded-xl text-xs transition cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              Resume (+30%)
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    <div
                      className={`w-full h-1.5 rounded-full overflow-hidden ${
                        isDark ? 'bg-slate-800' : 'bg-slate-200/90'
                      }`}
                    >
                      <div
                        className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#15803D] progress-bar-animated transition-all duration-300"
                        style={{ width: `${continueLecture.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Up Next in Your Enrolled Syllabus */}
                <div className="grid md:grid-cols-2 gap-3.5">
                  {lectures.slice(0, 2).map((item, idx) => (
                    <div
                      key={item.id}
                      className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${cardSurface}`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                          Module 0{idx + 1} • {item.category}
                        </span>
                        <h3 className="font-extrabold text-sm truncate mt-0.5">
                          {item.title}
                        </h3>
                        <p className={`text-xs mt-0.5 ${mutedText}`}>
                          Progress: {item.progress}% • {item.duration}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTab('my-courses')}
                        className={`shrink-0 px-3 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer ${insetSurface}`}
                      >
                        Open
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. MY COURSES (INCLUDES TEACHER-UPLOADED VIDEOS + INLINE PLAYER) */}
            {tab === 'my-courses' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                      Applied &amp; Enrolled Syllabus Modules
                    </span>
                    <h2 className="font-extrabold text-base sm:text-lg">
                      My Courses &amp; Faculty Video Lectures
                    </h2>
                  </div>
                  <span
                    className={`border text-[11px] px-3 py-1 rounded-xl font-extrabold ${insetSurface}`}
                  >
                    90% Watch-Time Gate Active
                  </span>
                </div>

                {/* Inline Video Player */}
                {activeVideoLecture && (
                  <div
                    className={`rounded-3xl border-2 border-[#1E3A8A]/45 p-5 space-y-3 ${cardSurface}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400">
                          Now Playing • {activeVideoLecture.category}
                        </span>
                        <h3 className="font-extrabold text-base">
                          {activeVideoLecture.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => simulateWatch(activeVideoLecture.id)}
                          className="bg-[#15803D] hover:bg-emerald-700 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-xl cursor-pointer"
                        >
                          Log +30% Watch Progress
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveVideoLecture(null)}
                          className="px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer"
                        >
                          Close Video
                        </button>
                      </div>
                    </div>

                    {getYouTubeEmbedUrl(activeVideoLecture.videoUrl) ? (
                      <iframe
                        src={getYouTubeEmbedUrl(activeVideoLecture.videoUrl)}
                        title={activeVideoLecture.title}
                        allowFullScreen
                        className="w-full aspect-video rounded-2xl border border-slate-700"
                      />
                    ) : activeVideoLecture.videoUrl ? (
                      <video
                        src={activeVideoLecture.videoUrl}
                        controls
                        autoPlay
                        className="w-full aspect-video rounded-2xl bg-black"
                      />
                    ) : null}
                  </div>
                )}

                {lectures.map((lec, idx) => {
                  const prevDone = idx === 0 ? 100 : lectures[idx - 1].progress;
                  const seqLocked = prevDone < 90;
                  const payLocked = lec.isPaid && !paidUnlocked[lec.id];
                  const isCompleted = lec.progress >= 90;
                  const isLastWatched = continueLecture?.id === lec.id;

                  return (
                    <div
                      key={lec.id}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all ${cardSurface} ${
                        isLastWatched
                          ? 'ring-2 ring-[#1E3A8A]/35'
                          : isCompleted
                          ? 'border-[#15803D]/40'
                          : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${
                              seqLocked || payLocked
                                ? insetSurface
                                : isCompleted
                                ? 'bg-[#15803D]/15 border-[#15803D]/40 text-[#15803D] dark:text-emerald-300'
                                : 'bg-[#1E3A8A]/10 border-[#1E3A8A]/30 text-[#1E3A8A] dark:text-blue-300'
                            }`}
                          >
                            {seqLocked || payLocked ? (
                              <Lock className="w-4 h-4" />
                            ) : isCompleted ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4" />
                            )}
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-300">
                                Course 0{idx + 1} • {lec.category}
                              </span>
                              {isLastWatched && (
                                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-500/15 text-[#B45309] dark:text-amber-300">
                                  Last Watched
                                </span>
                              )}
                              <h3 className="font-extrabold text-sm">
                                {lec.title}
                              </h3>
                              {lec.isPaid && (
                                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-500/15 text-[#B45309] dark:text-amber-300 border border-amber-500/30">
                                  Paid Track • ₹{lec.price}
                                </span>
                              )}
                            </div>

                            <p className={`text-xs mt-1 ${mutedText}`}>
                              {lec.instructor} • {lec.duration} • Watched:{' '}
                              <strong className="font-extrabold text-[#15803D] dark:text-emerald-400">
                                {lec.progress}%
                              </strong>
                            </p>

                            {seqLocked && (
                              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 mt-1">
                                Complete 90% of Course 0{idx} to unlock this module.
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {payLocked ? (
                            <button
                              type="button"
                              onClick={() => unlockPaidLecture(lec)}
                              className="flex items-center gap-1.5 bg-[#B45309] hover:bg-amber-700 text-white font-extrabold px-4 py-2 rounded-xl text-xs shadow-2xs transition cursor-pointer"
                            >
                              <CreditCard className="w-3.5 h-3.5" />
                              Enroll &amp; Unlock ₹{lec.price}
                            </button>
                          ) : !seqLocked ? (
                            <>
                              {lec.videoUrl && (
                                <button
                                  type="button"
                                  onClick={() => openVideoPlayer(lec)}
                                  className="inline-flex items-center gap-1.5 bg-[#1E3A8A] hover:bg-blue-800 text-white font-extrabold px-3.5 py-2 rounded-xl text-xs shadow-2xs transition cursor-pointer"
                                >
                                  <Video className="w-3.5 h-3.5" />
                                  Watch Video
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => simulateWatch(lec.id)}
                                className="bg-[#15803D] hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl text-xs shadow-2xs transition cursor-pointer"
                              >
                                {isCompleted
                                  ? 'Rewatch (+30%)'
                                  : 'Mark +30% Watched'}
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>

                      <div
                        className={`w-full h-2 rounded-full mt-3.5 overflow-hidden ${
                          isDark ? 'bg-slate-800' : 'bg-slate-200/80'
                        }`}
                      >
                        <div
                          className={`h-full transition-all duration-300 progress-bar-animated ${
                            isCompleted ? 'bg-[#15803D]' : 'bg-[#1E3A8A]'
                          }`}
                          style={{ width: `${lec.progress}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* 3. DIGITAL LIBRARY */}
            {tab === 'library' && (
              <div className="space-y-5">
                <div
                  className={`rounded-3xl border p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    isDark
                      ? 'bg-gradient-to-r from-emerald-950/40 via-[#171A21] to-blue-950/40 border-emerald-500/25'
                      : 'bg-gradient-to-r from-emerald-50/90 via-white to-blue-50/80 border-emerald-200/80'
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400">
                      Faculty Notes, NCERT, Balbharati &amp; Reference Repository
                    </span>
                    <h2 className="font-extrabold text-lg sm:text-xl mt-0.5">
                      EduBharat Digital Library
                    </h2>
                    <p className={`text-xs mt-0.5 ${mutedText}`}>
                      Access teacher-uploaded notes, PDFs, and board-wise textbooks for distraction-free study.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {libraryCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setLibFilter(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                          libFilter === cat
                            ? 'bg-[#15803D] border-[#15803D] text-white'
                            : `${cardSurface} hover:border-[#15803D]`
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Teacher-Uploaded Notes */}
                {sharedLinks.length > 0 && (
                  <div
                    className={`rounded-3xl border-2 border-[#1E3A8A]/35 p-5 sm:p-6 space-y-3 ${cardSurface}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                          Synced from Faculty Portal
                        </span>
                        <h3 className="font-extrabold text-base">
                          Teacher-Uploaded Notes &amp; Study Links ({sharedLinks.length})
                        </h3>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-3">
                      {sharedLinks.map((item) => (
                        <div
                          key={item.id}
                          className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${insetSurface}`}
                        >
                          <div className="min-w-0">
                            <span className="text-[10px] font-extrabold uppercase text-[#15803D] dark:text-emerald-400">
                              {item.chapterTag || 'Faculty Notes'}
                            </span>
                            <h4 className="font-extrabold text-sm truncate mt-0.5">
                              {item.title}
                            </h4>
                            <p className={`text-[11px] truncate ${mutedText}`}>
                              Uploaded by {item.uploadedBy || 'Faculty'}
                            </p>
                          </div>

                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            download={
                              item.isFileUpload
                                ? item.fileName || item.title
                                : undefined
                            }
                            className="shrink-0 inline-flex items-center gap-1.5 bg-[#1E3A8A] hover:bg-blue-800 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl transition"
                          >
                            <span>
                              {item.isFileUpload ? 'Download' : 'Open'}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  {filteredLibraryBooks.map((book, idx) => {
                    const palettes = [
                      {
                        spine: 'from-[#1E3A8A] via-blue-900 to-slate-950',
                        badge:
                          'bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-300',
                        priority: 'Must-Read Core',
                      },
                      {
                        spine: 'from-[#15803D] via-emerald-800 to-slate-950',
                        badge:
                          'bg-[#15803D]/12 text-[#15803D] dark:text-emerald-300',
                        priority: 'State Board Essential',
                      },
                      {
                        spine: 'from-[#B45309] via-amber-800 to-stone-950',
                        badge:
                          'bg-amber-500/15 text-[#B45309] dark:text-amber-300',
                        priority: 'Foundation Series',
                      },
                      {
                        spine: 'from-sky-800 via-[#1E3A8A] to-slate-950',
                        badge: 'bg-sky-600/12 text-sky-800 dark:text-sky-300',
                        priority: 'High-Weightage NCERT',
                      },
                    ];
                    const style = palettes[idx % palettes.length];
                    const isBookmarked = !!savedBookIds[book.id];

                    return (
                      <div
                        key={book.id}
                        className={`book-shelf-card border-2 overflow-hidden flex ${cardSurface}`}
                      >
                        <div
                          className={`w-4 shrink-0 bg-gradient-to-b ${style.spine} flex flex-col items-center justify-between py-3`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                          <span className="w-0.5 h-10 rounded-full bg-white/30" />
                          <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${style.badge}`}
                              >
                                {book.category}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setSavedBookIds((prev) => ({
                                    ...prev,
                                    [book.id]: !prev[book.id],
                                  }))
                                }
                                title="Bookmark book"
                                className={`p-1.5 rounded-lg border transition cursor-pointer ${
                                  isBookmarked
                                    ? 'bg-amber-500/15 border-amber-500/40 text-[#B45309] dark:text-amber-400'
                                    : insetSurface
                                }`}
                              >
                                {isBookmarked ? (
                                  <BookmarkCheck className="w-3.5 h-3.5" />
                                ) : (
                                  <Bookmark className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>

                            <h3 className="font-extrabold text-base mt-2.5 leading-snug">
                              {book.title}
                            </h3>
                            <p
                              className={`text-xs mt-1.5 leading-relaxed ${mutedText}`}
                            >
                              {book.summary}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-dashed border-slate-300/70 dark:border-slate-700 flex items-center justify-between gap-2">
                            <div className="text-[11px] font-bold">
                              <span className="text-[#15803D] dark:text-emerald-400">
                                {style.priority}
                              </span>
                              <span className={`block text-[10px] ${mutedText}`}>
                                {book.pages} • {book.lang}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => setSelectedBook(book)}
                              className="flex items-center gap-1.5 bg-[#1E3A8A] hover:bg-blue-800 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl transition cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              Read Book
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {selectedBook && (
                  <div
                    className={`p-5 sm:p-6 rounded-3xl border-2 border-[#15803D]/50 space-y-3 ${insetSurface}`}
                  >
                    <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-300/60 dark:border-slate-700 pb-3">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#15803D] dark:text-emerald-400" />
                        <h4 className="font-extrabold text-sm sm:text-base">
                          Study Reader: {selectedBook.title}
                        </h4>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#15803D]/15 text-[#15803D] dark:text-emerald-300">
                          {selectedBook.lang}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedBook(null)}
                        className="text-xs font-extrabold text-rose-600 hover:underline cursor-pointer"
                      >
                        Close Reader
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      {selectedBook.summary} Organized chapter-by-chapter with key definitions, constitutional articles, and exam-oriented revision notes.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* 4. 7 EXAM VERTICALS */}
            {tab === 'exams' && hasAllExamsAccess && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                      All-Exams Access Enabled
                    </span>
                    <h2 className="font-extrabold text-base sm:text-lg">
                      Central &amp; Maharashtra 7 Exam Verticals Directory
                    </h2>
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-xl bg-[#15803D]/12 text-[#15803D] dark:text-emerald-300">
                    Unlocked via All Exams Track
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {EXAM_HUB_VERTICALS.map((v) => {
                    const Icon = v.icon;
                    return (
                      <div
                        key={v.id}
                        className={`p-5 rounded-2xl border flex flex-col justify-between ${cardSurface}`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400">
                              {v.tag}
                            </span>
                            <div className="w-8 h-8 rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-300 flex items-center justify-center">
                              <Icon className="w-4 h-4" />
                            </div>
                          </div>

                          <div>
                            <h3 className="font-extrabold text-base">
                              {v.title}
                            </h3>
                            <p
                              className={`text-xs font-semibold mt-0.5 ${mutedText}`}
                            >
                              {v.exams}
                            </p>
                          </div>

                          <ul
                            className={`text-xs space-y-1.5 pt-1 ${mutedText}`}
                          >
                            {v.points.map((pt) => (
                              <li key={pt} className="flex items-start gap-2">
                                <CheckCircle className="w-3.5 h-3.5 text-[#15803D] dark:text-emerald-400 shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setTab('tests')}
                            className="bg-[#15803D] hover:bg-emerald-700 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl cursor-pointer"
                          >
                            View Test Series
                          </button>
                          <button
                            type="button"
                            onClick={() => setTab('library')}
                            className={`text-xs font-extrabold px-3.5 py-2 rounded-xl border cursor-pointer ${insetSurface}`}
                          >
                            Study Books
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. PUBLIC & CITIZEN AWARENESS HUB */}
            {tab === 'awareness' && (
              <div className="space-y-5">
                <div
                  className={`rounded-3xl border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isDark
                      ? 'bg-gradient-to-r from-amber-950/35 via-[#171A21] to-emerald-950/35 border-amber-500/25'
                      : 'bg-gradient-to-r from-amber-50/90 via-white to-emerald-50/80 border-amber-200/80'
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-400">
                      Civic Literacy, Digital Safety &amp; Citizen Rights
                    </span>
                    <h2 className="font-extrabold text-lg mt-0.5">
                      Public Awareness &amp; Digital Hygiene Hub
                    </h2>
                    <p className={`text-xs mt-0.5 ${mutedText}`}>
                      Essential real-world citizen modules on UPI cyber safety, RTI rights, and government welfare schemes.
                    </p>
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-[#15803D]/15 text-[#15803D] dark:text-emerald-300 shrink-0">
                    {Object.values(completedAwareness).filter(Boolean).length} /{' '}
                    {AWARENESS_MODULES.length} Pledges Completed
                  </span>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {AWARENESS_MODULES.map((m, idx) => {
                    const done = !!completedAwareness[m.id];
                    const topStripes = [
                      'border-t-4 border-t-[#D97706]',
                      'border-t-4 border-t-[#15803D]',
                      'border-t-4 border-t-[#1E3A8A]',
                    ];

                    return (
                      <div
                        key={m.id}
                        className={`p-5 rounded-2xl border flex flex-col justify-between ${
                          topStripes[idx % topStripes.length]
                        } ${cardSurface}`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-500/15 text-[#B45309] dark:text-amber-300">
                              {m.tag}
                            </span>
                            <span
                              className={`text-[11px] font-bold ${mutedText}`}
                            >
                              {m.duration}
                            </span>
                          </div>

                          <h3 className="font-extrabold text-base mt-3 leading-snug">
                            {m.title}
                          </h3>
                          <p
                            className={`text-xs mt-2 leading-relaxed ${mutedText}`}
                          >
                            {m.points}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                          <button
                            type="button"
                            onClick={() =>
                              setCompletedAwareness((prev) => ({
                                ...prev,
                                [m.id]: !prev[m.id],
                              }))
                            }
                            className={`w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                              done
                                ? 'bg-[#15803D] text-white'
                                : `${insetSurface} hover:border-[#15803D]`
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {done
                              ? 'Awareness Completed ✓'
                              : 'Mark Module Reviewed'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 6. ADMIN-UPLOADED TEST SERIES */}
            {tab === 'tests' && (
              <div className="space-y-5">
                <div
                  className={`rounded-3xl border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isDark
                      ? 'bg-gradient-to-r from-blue-950/45 via-[#171A21] to-emerald-950/35 border-blue-500/25'
                      : 'bg-gradient-to-r from-blue-50/90 via-white to-emerald-50/80 border-blue-200/80'
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                      Official Admin-Published Assessments
                    </span>
                    <h2 className="font-extrabold text-lg mt-0.5">
                      Exam Test Series &amp; Mock Papers
                    </h2>
                    <p className={`text-xs mt-0.5 ${mutedText}`}>
                      All mock papers uploaded by the EduBharat Admin appear here automatically for live practice.
                    </p>
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-[#15803D]/15 text-[#15803D] dark:text-emerald-300 shrink-0">
                    {adminTestSeries.length} Published Test
                    {adminTestSeries.length === 1 ? '' : 's'}
                  </span>
                </div>

                {adminTestSeries.length === 0 ? (
                  <div
                    className={`p-10 rounded-3xl border text-center space-y-3 ${cardSurface}`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-300 flex items-center justify-center mx-auto">
                      <UploadCloud className="w-6 h-6" />
                    </div>
                    <h3 className="font-extrabold text-base">
                      No Test Series Uploaded Yet
                    </h3>
                    <p
                      className={`text-xs max-w-md mx-auto leading-relaxed ${mutedText}`}
                    >
                      Once the Admin uploads a new mock test paper from the Admin Portal, it will appear here immediately so you can attempt it and save your score to Attendance &amp; Grades.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      {adminTestSeries.map((testItem) => {
                        const isSelected =
                          selectedAdminTest?.id === testItem.id;
                        return (
                          <div
                            key={testItem.id}
                            className={`p-5 rounded-2xl border-2 flex flex-col justify-between transition ${
                              isSelected
                                ? 'border-[#1E3A8A] bg-[#1E3A8A]/8 dark:bg-blue-950/35'
                                : cardSurface
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#15803D]/12 text-[#15803D] dark:text-emerald-300">
                                  {testItem.examTrack || 'All Exams'}
                                </span>
                                <span
                                  className={`text-[11px] font-bold ${mutedText}`}
                                >
                                  {testItem.durationMins || 15} Mins •{' '}
                                  {(testItem.questions || []).length} Questions
                                </span>
                              </div>

                              <h3 className="font-extrabold text-base leading-snug">
                                {testItem.title}
                              </h3>
                              {testItem.description && (
                                <p
                                  className={`text-xs leading-relaxed ${mutedText}`}
                                >
                                  {testItem.description}
                                </p>
                              )}
                            </div>

                            <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
                              <span
                                className={`text-[11px] font-semibold ${mutedText}`}
                              >
                                Uploaded: {testItem.uploadedDate || 'Recently'}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedAdminTest(testItem);
                                  setTestStarted(true);
                                  setSubmitted(false);
                                  setAnswers({});
                                  setTimeLeft(
                                    (testItem.durationMins || 10) * 60
                                  );
                                }}
                                className="bg-[#15803D] hover:bg-emerald-700 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-2xs transition cursor-pointer"
                              >
                                Start Test →
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {selectedAdminTest && testStarted && (
                      <div
                        className={`p-6 rounded-3xl border space-y-5 ${cardSurface}`}
                      >
                        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                          <div>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                              {selectedAdminTest.examTrack ||
                                'Admin Test Series'}
                            </span>
                            <h4 className="font-extrabold text-sm sm:text-base">
                              {selectedAdminTest.title} •{' '}
                              {activeQuestions.length} Questions
                            </h4>
                          </div>
                          <span
                            className={`border font-mono text-xs font-extrabold px-3 py-1 rounded-xl ${insetSurface}`}
                          >
                            {Math.floor(timeLeft / 60)}:
                            {timeLeft % 60 < 10 ? '0' : ''}
                            {timeLeft % 60}
                          </span>
                        </div>

                        {activeQuestions.length === 0 ? (
                          <p className={`text-xs ${mutedText}`}>
                            This test paper currently has no questions attached by the Admin.
                          </p>
                        ) : (
                          <>
                            {activeQuestions.map((q, i) => (
                              <div key={q.id || i} className="space-y-2.5">
                                {q.subject && (
                                  <p className="text-xs font-extrabold text-[#1E3A8A] dark:text-blue-400">
                                    Q{i + 1} • {q.subject}
                                  </p>
                                )}
                                <p className="text-sm font-bold">
                                  {!q.subject ? `Q${i + 1}. ` : ''}
                                  {q.question}
                                </p>
                                <div className="grid sm:grid-cols-2 gap-2.5">
                                  {(q.options || []).map((opt) => (
                                    <label
                                      key={opt}
                                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-bold cursor-pointer transition ${
                                        answers[q.id] === opt
                                          ? 'border-[#1E3A8A] bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-200'
                                          : insetSurface
                                      }`}
                                    >
                                      <input
                                        type="radio"
                                        name={`admin-q-${q.id}`}
                                        disabled={submitted}
                                        checked={answers[q.id] === opt}
                                        onChange={() =>
                                          setAnswers((prev) => ({
                                            ...prev,
                                            [q.id]: opt,
                                          }))
                                        }
                                        className="accent-[#1E3A8A]"
                                      />
                                      <span>{opt}</span>
                                    </label>
                                  ))}
                                </div>
                                {submitted && (
                                  <p
                                    className={`text-xs font-semibold p-3 rounded-xl border ${
                                      answers[q.id] === q.answer
                                        ? 'bg-[#15803D]/10 border-[#15803D]/30 text-[#15803D] dark:text-emerald-300'
                                        : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
                                    }`}
                                  >
                                    {answers[q.id] === q.answer
                                      ? 'Correct! '
                                      : `Correct Answer: ${q.answer} — `}
                                    {q.explanation || ''}
                                  </p>
                                )}
                              </div>
                            ))}

                            {!submitted ? (
                              <button
                                type="button"
                                onClick={handleFinishMockTest}
                                className="bg-[#1E3A8A] hover:bg-blue-800 text-white text-xs font-extrabold px-5 py-2.5 rounded-xl cursor-pointer"
                              >
                                Submit &amp; Record Score
                              </button>
                            ) : (
                              <div className="p-4 rounded-2xl bg-[#15803D] text-white flex flex-wrap items-center justify-between gap-3">
                                <span className="font-extrabold text-sm">
                                  Score Saved: {score} / {activeQuestions.length}{' '}
                                  (
                                  {activeQuestions.length > 0
                                    ? Math.round(
                                        (score / activeQuestions.length) * 100
                                      )
                                    : 0}
                                  %)
                                </span>
                                <div className="flex items-center gap-3">
                                  <button
                                    type="button"
                                    onClick={() => setTab('attendance')}
                                    className="text-xs font-extrabold bg-white/20 px-3 py-1.5 rounded-lg cursor-pointer"
                                  >
                                    View in Grades Ledger
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setTestStarted(false)}
                                    className="text-xs font-extrabold underline cursor-pointer"
                                  >
                                    Close Paper
                                  </button>
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* 7. TOPIC-WISE NEWSPAPER CURRENT AFFAIRS BROADSHEET */}
            {tab === 'affairs' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {NEWSPAPER_TOPICS.map((topic) => {
                    const TopicIcon = topic.icon || Newspaper;
                    const isSelected = topic.id === activeEdition.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedNewsTopicId(topic.id)}
                        className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                          isSelected
                            ? isDark
                              ? 'bg-amber-950/50 border-amber-500 text-amber-200 shadow-sm'
                              : 'bg-[#F8F4EA] border-stone-700 text-stone-900 shadow-sm'
                            : `${cardSurface} opacity-80 hover:opacity-100`
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-400">
                            {topic.paperCode}
                          </span>
                          <TopicIcon className="w-4 h-4 text-[#15803D] dark:text-emerald-400 shrink-0" />
                        </div>
                        <p className="font-serif font-extrabold text-xs sm:text-sm leading-snug">
                          {topic.label}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <section
                  key={activeEdition.id}
                  className={`rounded-3xl border-2 p-5 sm:p-8 transition-colors ${paperSurface}`}
                >
                  <div className={`border-b-2 pb-3 mb-5 ${paperRule}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold tracking-widest uppercase opacity-75 pb-2 border-b border-dashed border-stone-400/50">
                      <span>{activeEdition.editionTag}</span>
                      <span>SECTION: {activeEdition.label.toUpperCase()}</span>
                      <span>{activeEdition.dateLabel}</span>
                    </div>

                    <div className="text-center pt-3">
                      <h2 className="font-serif text-2xl sm:text-4xl font-black tracking-tight uppercase">
                        The EduBharat Daily Chronicle
                      </h2>
                      <p className="text-[11px] font-serif italic opacity-75 mt-1">
                        “{activeEdition.label} Edition • Verified Editorial Digest from PIB, RBI, PRS &amp; Maharashtra State Bulletins”
                      </p>
                    </div>
                  </div>

                  <div className="grid lg:grid-cols-12 gap-6">
                    <article
                      className={`lg:col-span-7 lg:border-r lg:pr-6 space-y-3 ${paperRule}`}
                    >
                      <span className="inline-block px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider bg-[#B45309] text-white rounded-xs">
                        {activeEdition.paperCode} • {activeEdition.label}
                      </span>

                      <h3 className="font-serif text-xl sm:text-2xl font-extrabold leading-snug">
                        {activeEdition.headline}
                      </h3>

                      <p className="font-serif italic text-xs sm:text-sm opacity-80 border-l-2 border-[#D97706] pl-3">
                        {activeEdition.subhead}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-4 pt-1 text-xs leading-relaxed opacity-90 font-serif">
                        {activeEdition.body.map((para, i) => (
                          <p
                            key={i}
                            className="first-letter:text-2xl first-letter:font-black first-letter:mr-1"
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      <div
                        className={`mt-3 p-3.5 rounded-xl border text-xs font-semibold ${
                          isDark
                            ? 'bg-stone-900/90 border-amber-500/40 text-amber-300'
                            : 'bg-amber-100/75 border-amber-400 text-stone-900'
                        }`}
                      >
                        {activeEdition.prelimsPointer}
                      </div>

                      {CURRENT_AFFAIRS_LIST.length > 0 && (
                        <div
                          className={`mt-3 p-3.5 rounded-xl border space-y-2 ${
                            isDark
                              ? 'bg-stone-900/60 border-stone-700'
                              : 'bg-white/75 border-stone-300'
                          }`}
                        >
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                            Quick Exam Wire • Additional Capsules
                          </p>
                          <div className="space-y-1.5">
                            {CURRENT_AFFAIRS_LIST.slice(0, 2).map((wire) => (
                              <div key={wire.id} className="text-xs">
                                <span className="font-bold">
                                  [{wire.tag}] {wire.title}
                                </span>
                                <span className="opacity-70 ml-1">
                                  ({wire.date})
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>

                    <div className="lg:col-span-5 space-y-4">
                      <div className="divide-y divide-stone-400/40 space-y-3">
                        {activeEdition.columns.map((col, idx) => (
                          <div key={idx} className={idx > 0 ? 'pt-3' : ''}>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400">
                              {col.section}
                            </span>
                            <h4 className="font-serif font-bold text-sm mt-0.5 leading-snug">
                              {col.title}
                            </h4>
                            <p className="text-xs opacity-80 mt-1 leading-relaxed">
                              {col.summary}
                            </p>
                            <a
                              href={col.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-[#1E3A8A] dark:text-blue-400 hover:underline"
                            >
                              Read Official Bulletin ({col.source})
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        ))}
                      </div>

                      <div
                        className={`p-4 rounded-2xl border space-y-2.5 ${
                          isDark
                            ? 'bg-stone-900 border-stone-700'
                            : 'bg-white/90 border-stone-300'
                        }`}
                      >
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-400">
                          {activeEdition.label} Desk • 1-Min Prelims Check
                        </p>
                        <p className="text-xs font-bold leading-snug">
                          {activeEdition.dailyMcq.question}
                        </p>
                        <div className="space-y-1.5">
                          {activeEdition.dailyMcq.options.map((opt) => {
                            const chosenOpt =
                              newsTopicAnswers[activeEdition.id];
                            const isPicked = chosenOpt === opt;
                            const isRight =
                              opt === activeEdition.dailyMcq.answer;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setNewsTopicAnswers((prev) => ({
                                    ...prev,
                                    [activeEdition.id]: opt,
                                  }))
                                }
                                className={`w-full text-left px-3 py-1.5 rounded-lg border text-[11px] font-semibold transition cursor-pointer ${
                                  chosenOpt
                                    ? isRight
                                      ? 'bg-[#15803D]/20 border-[#15803D] text-[#15803D] dark:text-emerald-300'
                                      : isPicked
                                      ? 'bg-rose-600/20 border-rose-600 text-rose-700 dark:text-rose-300'
                                      : 'opacity-65 border-stone-400/40'
                                    : 'border-stone-400/40 hover:border-[#B45309]'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* 8. CERTIFICATES */}
            {tab === 'certificates' && (
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-400">
                    Official EduBharat Academic Credentials
                  </span>
                  <h2 className="font-extrabold text-base sm:text-lg">
                    Verified Course &amp; Awareness Certificates
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {[
                    {
                      id: 'CERT-IN-9042',
                      track: 'Polity & Governance Track',
                      course: 'Indian Constitution & Polity Foundation',
                      verification: '90% Watch-Time & Assessment Verified',
                      date: 'Dec 2026',
                    },
                    {
                      id: 'CERT-AI-3319',
                      track: 'Citizen Digital Hygiene Track',
                      course: 'Public Cyber Hygiene & UPI Fraud Awareness',
                      verification: '100% Awareness Pledge Verified',
                      date: 'Nov 2026',
                    },
                  ].map((cert) => (
                    <div
                      key={cert.id}
                      className={`p-6 rounded-3xl border-2 border-amber-400/60 relative overflow-hidden flex flex-col justify-between ${cardSurface}`}
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-400/20 via-emerald-500/10 to-transparent pointer-events-none" />

                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#15803D]/12 text-[#15803D] dark:text-emerald-300 border border-[#15803D]/25">
                            {cert.track}
                          </span>
                          <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-[#B45309] dark:text-amber-300 flex items-center justify-center shrink-0">
                            <Award className="w-5 h-5" />
                          </div>
                        </div>

                        <div
                          className={`p-4 rounded-2xl border space-y-1.5 ${insetSurface}`}
                        >
                          <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#1E3A8A] dark:text-blue-400">
                            Certificate of Completion
                          </p>
                          <h3 className="font-extrabold text-base leading-snug">
                            {cert.course}
                          </h3>
                          <p className={`text-xs ${mutedText}`}>
                            Awarded to{' '}
                            <strong className="font-extrabold text-[#0F172A] dark:text-white">
                              {userName}
                            </strong>
                          </p>
                          <p className="text-[11px] font-semibold text-[#15803D] dark:text-emerald-400">
                            {cert.verification}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-mono font-bold ${mutedText}`}
                        >
                          ID: {cert.id} • {cert.date}
                        </span>
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-1.5 bg-[#1E3A8A] hover:bg-blue-800 text-white text-xs font-extrabold px-4 py-2 rounded-xl cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          Print / Save PDF
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 9. WATCH-TIME ATTENDANCE & TEST SERIES GRADES LEDGER */}
            {tab === 'attendance' && (
              <div className="space-y-5">
                <div
                  className={`p-6 rounded-3xl border space-y-4 ${cardSurface}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400">
                        Automated Watch-Time &amp; Assessment Analytics
                      </span>
                      <h3 className="font-extrabold text-base sm:text-lg">
                        Attendance &amp; Test Series Grades
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-xl bg-[#15803D]/12 text-[#15803D] dark:text-emerald-400">
                      <ShieldCheck className="w-4 h-4" /> Eligible for
                      Certification
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4 text-xs">
                    <div className={`p-4 rounded-2xl border ${insetSurface}`}>
                      <p className={`font-bold ${mutedText}`}>
                        Watch-Time Based Attendance
                      </p>
                      <p className="text-2xl font-extrabold text-[#1E3A8A] dark:text-blue-400 mt-1">
                        {watchDrivenAttendance}%
                      </p>
                      <p className="mt-1 font-semibold text-[#15803D] dark:text-emerald-400">
                        Derived from {totalWatchPercent}% avg lecture watch-time
                      </p>
                    </div>

                    <div className={`p-4 rounded-2xl border ${insetSurface}`}>
                      <p className={`font-bold ${mutedText}`}>
                        90% Gate Modules Completed
                      </p>
                      <p className="text-2xl font-extrabold text-[#15803D] dark:text-emerald-400 mt-1">
                        {completedLecturesCount} / {lectures.length}
                      </p>
                      <p className="mt-1 font-semibold text-[#15803D] dark:text-emerald-400">
                        Sequential watch threshold tracked live
                      </p>
                    </div>

                    <div className={`p-4 rounded-2xl border ${insetSurface}`}>
                      <p className={`font-bold ${mutedText}`}>
                        Test Series Mean Grade
                      </p>
                      <p className="text-2xl font-extrabold text-[#B45309] dark:text-amber-400 mt-1">
                        {avgTestScore}%
                      </p>
                      <p className="mt-1 font-semibold text-[#15803D] dark:text-emerald-400">
                        Across {testResultsHistory.length} attempted tests
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`p-6 rounded-3xl border space-y-4 ${cardSurface}`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-sm sm:text-base">
                      Attempted Test Series Results &amp; Grades
                    </h4>
                    <button
                      type="button"
                      onClick={() => setTab('tests')}
                      className="text-xs font-extrabold text-[#1E3A8A] dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      Go to Admin Test Series →
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider opacity-75">
                          <th className="py-2.5 pr-3 font-extrabold">
                            Test Name
                          </th>
                          <th className="py-2.5 px-3 font-extrabold">
                            Exam Track
                          </th>
                          <th className="py-2.5 px-3 font-extrabold">Date</th>
                          <th className="py-2.5 px-3 font-extrabold">Score</th>
                          <th className="py-2.5 pl-3 font-extrabold">
                            Grade Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                        {testResultsHistory.map((res) => (
                          <tr key={res.id}>
                            <td className="py-3 pr-3 font-bold">
                              {res.testTitle}
                            </td>
                            <td className="py-3 px-3">
                              <span className="px-2 py-0.5 rounded bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-300 font-extrabold text-[10px]">
                                {res.vertical}
                              </span>
                            </td>
                            <td className={`py-3 px-3 ${mutedText}`}>
                              {res.date}
                            </td>
                            <td className="py-3 px-3 font-mono font-extrabold">
                              {res.scored}/{res.total} ({res.percent}%)
                            </td>
                            <td className="py-3 pl-3">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                                  res.percent >= 75
                                    ? 'bg-[#15803D]/15 text-[#15803D] dark:text-emerald-300'
                                    : res.percent >= 50
                                    ? 'bg-amber-500/15 text-[#B45309] dark:text-amber-300'
                                    : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                }`}
                              >
                                {res.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* FLOATING BOTTOM-RIGHT CORNER AI STUDY BOT & MESSENGER */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {aiOpen && (
          <div
            className={`ai-messenger-pop w-[330px] sm:w-[370px] rounded-3xl border-2 shadow-2xl overflow-hidden flex flex-col ${
              isDark
                ? 'bg-[#171A21] border-blue-500/40 text-slate-100'
                : 'bg-white border-[#1E3A8A]/25 text-[#0F172A]'
            }`}
          >
            <div className="px-4 py-3.5 bg-gradient-to-r from-[#1E3A8A] via-blue-900 to-[#15803D] text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-extrabold text-xs sm:text-sm leading-none">
                      EduBharat Study Bot
                    </h4>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <p className="text-[10px] text-white/80 mt-0.5">
                    NCERT • Balbharati • Exam Doubt Helper
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAiOpen(false)}
                aria-label="Close AI Messenger"
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className={`p-3.5 h-64 overflow-y-auto space-y-2.5 text-xs ${
                isDark ? 'bg-[#12151B]' : 'bg-[#FAF8F3]'
              }`}
            >
              {aiHistory.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed shadow-2xs ${
                      msg.role === 'user'
                        ? 'bg-[#1E3A8A] text-white rounded-br-sm font-medium'
                        : isDark
                        ? 'bg-[#171A21] border border-slate-800 text-slate-200 rounded-bl-sm'
                        : 'bg-white border border-slate-200/90 text-slate-800 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div
              className={`px-3 py-2 border-t flex items-center gap-1.5 overflow-x-auto ${
                isDark
                  ? 'bg-[#171A21] border-slate-800'
                  : 'bg-white border-slate-200/80'
              }`}
            >
              {QUICK_AI_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => submitAiQuestion(chip)}
                  className={`shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full border transition cursor-pointer ${
                    isDark
                      ? 'bg-[#12151B] border-slate-700 text-blue-300 hover:border-blue-500'
                      : 'bg-[#F4F1EA] border-slate-200 text-[#1E3A8A] hover:border-[#1E3A8A]'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleAskAI}
              className={`p-2.5 border-t flex items-center gap-2 ${
                isDark
                  ? 'bg-[#171A21] border-slate-800'
                  : 'bg-white border-slate-200/80'
              }`}
            >
              <input
                type="text"
                placeholder="Type your exam doubt here..."
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                className={`flex-1 px-3 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/35 ${
                  isDark
                    ? 'bg-[#12151B] border-slate-700 text-slate-100 placeholder:text-slate-500'
                    : 'bg-[#FAF8F3] border-slate-300 text-[#0F172A] placeholder:text-slate-400'
                }`}
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-[#15803D] hover:bg-emerald-700 text-white transition cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setAiOpen((prev) => !prev)}
          aria-label="Toggle Study AI Bot"
          className="ai-bot-float group flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-full bg-gradient-to-r from-[#1E3A8A] via-blue-900 to-[#15803D] hover:from-blue-800 hover:to-emerald-700 text-white shadow-lg border border-white/20 transition cursor-pointer"
        >
          <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/15 border border-white/25">
            <Bot className="w-4 h-4 text-amber-300 transition-transform group-hover:scale-110" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#1E3A8A]" />
          </span>
          <div className="text-left leading-tight">
            <span className="text-xs font-extrabold block">
              {aiOpen ? 'Close Helper' : 'Ask Study Bot'}
            </span>
            <span className="text-[10px] text-white/80 flex items-center gap-1">
              <MessageSquare className="w-2.5 h-2.5" /> AI Doubt Chat
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}