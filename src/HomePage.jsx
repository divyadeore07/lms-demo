import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ArrowRight,
  Landmark,
  FileText,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Bell,
  Calendar,
  GraduationCap,
  Train,
  Briefcase,
  Award,
  ExternalLink,
  Compass,
  Clock,
  Layers,
  Bookmark,
  BookMarked,
  HelpCircle,
  RotateCcw,
  Shield,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowLeft,
  UserCheck,
  Globe,
  LogIn,
  UserPlus,
  Menu,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  CheckSquare,
  FileQuestion,
  ListChecks,
  GitBranch,
  BadgeCheck,
} from 'lucide-react';

const TRANSLATIONS = {
  en: {
    brand: 'EduBharat',
    tagline: 'Exams & Digital Library',
    nav: {
      home: 'Home',
      about: 'About',
      courses: 'Courses',
      library: 'Library',
      notifications: 'Notifications',
      testSeries: 'Test Series',
    },
    login: 'Login',
    register: 'Register',
    heroBadge: 'Unified Exam & Digital Library Portal • English & मराठी',
    heroTitle: 'Your Unified Digital Library & Competitive Exam Study Portal',
    heroSub:
      'Prepare for Central and Maharashtra State competitive examinations with structured video modules, curated digital books, verified exam updates, and timed mock drills.',
    chip1: '7 Exam Verticals',
    chip2: '90% Watch Discipline',
    chip3: 'English & मराठी Support',
    ctaPrimary: 'Start Learning Free',
    ctaSecondary: 'Explore Digital Library',
    aboutEyebrow: 'Why EduBharat LMS',
    aboutTitle: 'What Makes EduBharat Different',
    aboutSub:
      'Four focused study tools built to keep your preparation structured, bilingual, and distraction-free.',
    aboutPointers: [
      {
        num: '01',
        title: 'Sequential Study Modules',
        desc: 'Step-by-step video lessons from core concepts to final revision.',
        barrelLight: 'bg-blue-50/90 border-blue-200',
        barrelDark: 'bg-blue-950/45 border-blue-500/35',
        eraser: 'bg-[#1E3A8A]',
        tipColor: '#1E3A8A',
      },
      {
        num: '02',
        title: '90% Watch-Time Rule',
        desc: 'Genuine lecture completion unlocks module tests and milestones.',
        barrelLight: 'bg-emerald-50/90 border-emerald-200',
        barrelDark: 'bg-emerald-950/45 border-emerald-500/35',
        eraser: 'bg-[#15803D]',
        tipColor: '#15803D',
      },
      {
        num: '03',
        title: 'Bilingual EN & मराठी',
        desc: 'Switch seamlessly between English and Marathi across the portal.',
        barrelLight: 'bg-amber-50/90 border-amber-200',
        barrelDark: 'bg-amber-950/45 border-amber-500/35',
        eraser: 'bg-[#B45309]',
        tipColor: '#D97706',
      },
      {
        num: '04',
        title: 'Verified Exam & Age Hub',
        desc: 'Authentic eligibility, syllabus, and official commission apply links.',
        barrelLight: 'bg-sky-50/90 border-sky-200',
        barrelDark: 'bg-sky-950/45 border-sky-500/35',
        eraser: 'bg-sky-800',
        tipColor: '#0369A1',
      },
    ],
    coursesEyebrow: '7 Government Exam Verticals • Click Any Card for Official Exam Guide & Syllabus',
    coursesTitle: 'Courses & Exams Covered',
    prevBtn: 'Prev',
    nextBtn: 'Next',
    exploreExams: 'Explore Exams',
    specificExams: 'Specific Exams',
    libraryEyebrow: 'Digital Library & Question Bank',
    libraryTitle: 'Explore Our Books & Question Bank',
    librarySub:
      'Select any edition on the shelf to preview chapters, question bank sets, and language availability.',
    tabBooks: 'Books',
    tabQuestionBank: 'Question Bank',
    readInPortal: 'Open in Student Portal',
    insideLabel: 'Topics & Sets Covered Inside',
    notifTitle: 'Notification Centre & Quick Exam Apply',
    notifSub: 'Live recruitment circulars, age criteria checks, and direct official commission links',
    quickApplyHeading: 'Quick Exam Apply & Age Eligibility Check',
    quickApplyBtn: 'Apply',
    syllabusBtn: 'Syllabus',
    testEyebrow: 'Test Series • Daily Mini Mock Drill',
    testTitle: 'Test Your Exam Readiness',
    scoreLabel: 'Score',
    resetLabel: 'Reset',
    practiceMoreTitle: 'Want full-length timed mock tests & detailed analytics?',
    practiceMoreSub: 'Create a free student account or sign in to access the complete Test Series.',
    practiceMoreBtn: 'Practice More',
    footerDesc:
      'Unified Digital Library & Competitive Examination Learning Management System in English & मराठी.',
    footerCol1: 'Exams & Library',
    footerCol2: 'Portal Access',
    footerCol3: 'Helpdesk & Support',
    footerRights: 'Available in English & मराठी',
  },
  mr: {
    brand: 'एज्युभारत (EduBharat)',
    tagline: 'परीक्षा व डिजिटल ग्रंथालय',
    nav: {
      home: 'मुख्यपृष्ठ',
      about: 'पोर्टलबद्दल',
      courses: 'अभ्यासक्रम',
      library: 'ग्रंथालय',
      notifications: 'सूचना केंद्र',
      testSeries: 'सराव चाचणी',
    },
    login: 'लॉगिन',
    register: 'नोंदणी करा',
    heroBadge: 'स्पर्धा परीक्षा व डिजिटल ग्रंथालय पोर्टल • English आणि मराठी',
    heroTitle: 'तुमचे एकत्रित डिजिटल ग्रंथालय आणि स्पर्धा परीक्षा अभ्यास पोर्टल',
    heroSub:
      'केंद्रीय आणि महाराष्ट्र राज्य स्पर्धा परीक्षांची तयारी करा—क्रमवार व्हिडिओ लेक्चर्स, डिजिटल पुस्तके, अधिकृत परीक्षा सूचना आणि सराव चाचण्या एकाच ठिकाणी.',
    chip1: '७ परीक्षा विभाग',
    chip2: '९०% व्हिडिओ शिस्त',
    chip3: 'English व मराठी माध्यम',
    ctaPrimary: 'मोफत अभ्यास सुरू करा',
    ctaSecondary: 'डिजिटल ग्रंथालय पहा',
    aboutEyebrow: 'एज्युभारत LMS ची वैशिष्ट्ये',
    aboutTitle: 'एज्युभारत का वेगळे आहे?',
    aboutSub:
      'तुमचा अभ्यास नियोजित, द्विभाषिक आणि एकाग्र ठेवण्यासाठी चार प्रभावी साधने.',
    aboutPointers: [
      {
        num: '01',
        title: 'क्रमवार अभ्यास विभाग',
        desc: 'मूलभूत संकल्पनांपासून उजळणीपर्यंत टप्प्याटप्प्याने व्हिडिओ लेक्चर्स.',
        barrelLight: 'bg-blue-50/90 border-blue-200',
        barrelDark: 'bg-blue-950/45 border-blue-500/35',
        eraser: 'bg-[#1E3A8A]',
        tipColor: '#1E3A8A',
      },
      {
        num: '02',
        title: '९०% व्हिडिओ पूर्णत्व नियम',
        desc: 'लेक्चर ९०% पाहिल्यानंतरच पुढील सराव चाचणी व टप्पा खुला होतो.',
        barrelLight: 'bg-emerald-50/90 border-emerald-200',
        barrelDark: 'bg-emerald-950/45 border-emerald-500/35',
        eraser: 'bg-[#15803D]',
        tipColor: '#15803D',
      },
      {
        num: '03',
        title: 'द्विभाषिक English व मराठी',
        desc: 'एका क्लिकवर संपूर्ण पोर्टल English किंवा मराठीमध्ये वापरा.',
        barrelLight: 'bg-amber-50/90 border-amber-200',
        barrelDark: 'bg-amber-950/45 border-amber-500/35',
        eraser: 'bg-[#B45309]',
        tipColor: '#D97706',
      },
      {
        num: '04',
        title: 'अधिकृत परीक्षा व पात्रता केंद्र',
        desc: 'वयोमर्यादा, अभ्यासक्रम आणि अधिकृत आयोगाच्या थेट अर्ज लिंक्स.',
        barrelLight: 'bg-sky-50/90 border-sky-200',
        barrelDark: 'bg-sky-950/45 border-sky-500/35',
        eraser: 'bg-sky-800',
        tipColor: '#0369A1',
      },
    ],
    coursesEyebrow: '७ शासकीय परीक्षा विभाग • संपूर्ण माहिती व अभ्यासक्रमासाठी कार्डवर क्लिक करा',
    coursesTitle: 'उपलब्ध अभ्यासक्रम आणि परीक्षा विभाग',
    prevBtn: 'मागे',
    nextBtn: 'पुढे',
    exploreExams: 'परीक्षा पहा',
    specificExams: 'प्रमुख परीक्षा',
    libraryEyebrow: 'डिजिटल ग्रंथालय आणि प्रश्नसंच',
    libraryTitle: 'आमची पुस्तके आणि प्रश्नसंच पहा',
    librarySub:
      'शेल्फवरील कोणत्याही पुस्तकावर किंवा प्रश्नसंचावर क्लिक करून त्यातील प्रकरणे व भाषा पहा.',
    tabBooks: 'पुस्तके (Books)',
    tabQuestionBank: 'प्रश्नसंच (Question Bank)',
    readInPortal: 'पोर्टलमध्ये उघडा',
    insideLabel: 'समाविष्ट प्रकरणे आणि घटक',
    notifTitle: 'सूचना केंद्र आणि थेट परीक्षा अर्ज (Quick Apply)',
    notifSub: 'नवीन भरती जाहिराती, वयोमर्यादा तपासणी आणि अधिकृत आयोगाच्या लिंक्स',
    quickApplyHeading: 'थेट परीक्षा अर्ज व वयोमर्यादा तपासणी',
    quickApplyBtn: 'अर्ज करा',
    syllabusBtn: 'अभ्यासक्रम',
    testEyebrow: 'सराव चाचणी • दैनिक सराव प्रश्नमंजुषा',
    testTitle: 'तुमची परीक्षा तयारी तपासा',
    scoreLabel: 'गुण',
    resetLabel: 'पुन्हा सुरू करा',
    practiceMoreTitle: 'पूर्ण-लांबीच्या सराव चाचण्या आणि सविस्तर विश्लेषण हवे आहे का?',
    practiceMoreSub: 'संपूर्ण टेस्ट सिरीज सोडवण्यासाठी मोफत नोंदणी करा किंवा लॉगिन करा.',
    practiceMoreBtn: 'अधिक सराव करा (Practice More)',
    footerDesc:
      'English आणि मराठी माध्यमातील एकत्रित डिजिटल ग्रंथालय आणि स्पर्धा परीक्षा शिक्षण प्रणाली.',
    footerCol1: 'परीक्षा व ग्रंथालय',
    footerCol2: 'पोर्टल प्रवेश',
    footerCol3: 'मदत व संपर्क',
    footerRights: 'English आणि मराठी भाषेत उपलब्ध',
  },
};

const PDF_EXAM_VERTICALS = [
  {
    id: 'v1-upsc',
    vertical: 'Vertical 1 • Central',
    tab: 'UPSC',
    title: 'UPSC Civil Services & Executive',
    exams: 'CSE (IAS/IPS/IFS), IFoS, CAPF (AC), EPFO',
    icon: Landmark,
    accent: 'text-[#1E3A8A] dark:text-blue-300 bg-[#1E3A8A]/10 border-[#1E3A8A]/30',
    about:
      'The Union Public Service Commission (UPSC) is India’s constitutional recruiting agency under Articles 315–323, conducting national competitive examinations for All-India Services and Group A Central Civil Services.',
    eligibility:
      'Bachelor’s degree from a recognized university (Age: 21–32 yrs for General; OBC +3 yrs, SC/ST +5 yrs).',
    officialUrl: 'https://upsc.gov.in/',
    courses: [
      'Prelims GS Paper-I (Polity, History, Geo, Econ)',
      'CSAT Paper-II (Comprehension & Reasoning)',
      'Mains GS I–IV & Essay Writing',
    ],
    examDetails: [
      {
        id: 'upsc-cse',
        shortLabel: 'CSE (IAS / IPS / IFS)',
        name: 'Civil Services Examination (CSE — IAS, IPS, IFS, IRS)',
        conductingBody: 'Union Public Service Commission (UPSC)',
        overview:
          'National competitive examination for recruitment to 24 All-India and Central Group-A Services including IAS, IPS, IFS, IRS, and IAAS.',
        quickHighlights: {
          education: 'Any Bachelor’s Degree',
          age: '21–32 Yrs (Gen) | 35 OBC | 37 SC/ST',
          attempts: '6 Gen | 9 OBC | Unlimited SC/ST',
        },
        qualificationPoints: [
          'Academic: Bachelor’s degree in any discipline from a recognized university (final-year students can appear in Prelims).',
          'Age Limit (as on 1st August): Minimum 21 years; Maximum 32 years for General/EWS.',
          'Category Relaxations & Attempts: General (32 yrs / 6 attempts), OBC (35 yrs / 9 attempts), SC/ST (37 yrs / unlimited attempts up to age limit).',
          'Nationality: Citizen of India mandatory for IAS, IPS, and IFS.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Preliminary Exam (Objective MCQ)',
            detail: 'GS Paper-I (200 Marks, Merit) + CSAT Paper-II (200 Marks, 33% Qualifying) • 2 Hours each • 1/3rd Negative Marking.',
          },
          {
            step: 'Stage 02 • Mains Examination (Written Descriptive)',
            detail: '9 Papers total — 2 Qualifying Language Papers (300M each) + 7 Merit Papers (Essay, GS I–IV & 2 Optional Papers = 1,750 Marks).',
          },
          {
            step: 'Stage 03 • Personality Test (Board Interview)',
            detail: '275 Marks • Final All-India Rank calculated out of 2,025 Marks (Mains 1,750 + Interview 275).',
          },
        ],
        syllabusTopics: [
          'Indian Polity, Constitution & Governance',
          'Modern Indian History & Culture',
          'Indian & World Geography',
          'Economic & Social Development',
          'Environment, Biodiversity & Climate',
          'Science & Tech + Internal Security',
          'Ethics, Integrity & Aptitude (GS-IV)',
          '1 Chosen Optional Subject (2 Papers)',
        ],
        officialSite: 'https://upsconline.nic.in/',
      },
      {
        id: 'upsc-ifos',
        shortLabel: 'IFoS (Forest Service)',
        name: 'Indian Forest Service Examination (IFoS)',
        conductingBody: 'Union Public Service Commission (UPSC)',
        overview:
          'All-India Service dedicated to scientific forest management, wildlife conservation, and environmental governance across State cadres.',
        quickHighlights: {
          education: 'Science / Forestry / Engg. Degree',
          age: '21–32 Yrs (Gen) | 35 OBC | 37 SC/ST',
          attempts: '6 Gen | 9 OBC | Unlimited SC/ST',
        },
        qualificationPoints: [
          'Academic: Bachelor’s degree with at least one subject among Animal Husbandry & Veterinary Science, Botany, Chemistry, Geology, Mathematics, Physics, Statistics, Zoology, Agriculture, or Forestry.',
          'Age Limit: 21 to 32 years as on 1st August (OBC +3 yrs, SC/ST +5 yrs relaxation).',
          'Physical Fitness: Prescribed walking test (25 km in 4 hrs for men; 14 km in 4 hrs for women) & medical standards.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Common Civil Services Prelims',
            detail: 'Candidates appear in the common UPSC CS Prelims exam and must clear the dedicated IFoS Prelims cut-off.',
          },
          {
            step: 'Stage 02 • IFoS Mains Written Exam',
            detail: '6 Written Papers (1,400 Marks): General English (300M), General Knowledge (300M), and Two Optional Subjects (400M each).',
          },
          {
            step: 'Stage 03 • Interview & Walking Test',
            detail: '300 Marks Personality Test followed by physical endurance & medical fitness verification.',
          },
        ],
        syllabusTopics: [
          'General English & Precis Writing',
          'Current Events & Indian Polity',
          'History & Geography of India',
          'Optional Subject I (Forestry / Botany / Agri / Engg)',
          'Optional Subject II (2 Papers of 200 Marks each)',
        ],
        officialSite: 'https://upsc.gov.in/',
      },
      {
        id: 'upsc-capf',
        shortLabel: 'CAPF (Asst. Commandant)',
        name: 'CAPF (Assistant Commandants — BSF, CRPF, CISF, ITBP, SSB)',
        conductingBody: 'Union Public Service Commission (UPSC)',
        overview:
          'Direct Group-A Gazetted Officer entry into India’s five Central Armed Police Forces under the Ministry of Home Affairs.',
        quickHighlights: {
          education: 'Any Bachelor’s Degree',
          age: '20–25 Yrs (OBC +3 | SC/ST +5)',
          attempts: 'Both Male & Female Eligible',
        },
        qualificationPoints: [
          'Academic: Bachelor’s degree from a recognized university in any stream.',
          'Age Limit: 20 to 25 years (OBC +3 years, SC/ST +5 years upper age relaxation).',
          'Physical Standards (PST): Minimum height 165 cm (Men) / 157 cm (Women) with prescribed chest and vision standards.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Written Exam (Paper-I & Paper-II)',
            detail: 'Paper-I: Objective GS & Intelligence (250 Marks) • Paper-II: Descriptive Essay, Precis & Comprehension (200 Marks).',
          },
          {
            step: 'Stage 02 • Physical Efficiency Test (PET)',
            detail: '100m Sprint, 800m Run, Long Jump & Shot Put (qualifying physical efficiency events) + Medical Exam.',
          },
          {
            step: 'Stage 03 • Personality Test / Interview',
            detail: '150 Marks Interview Board • Final merit out of 600 Marks (Written 450 + Interview 150).',
          },
        ],
        syllabusTopics: [
          'General Mental Ability & Quantitative Aptitude',
          'General Science & Current Events',
          'Indian Polity, Economy & Freedom Struggle',
          'Indian & World Geography',
          'Essay Writing on Internal Security & Governance',
          'Precis Writing & English Comprehension',
        ],
        officialSite: 'https://upsc.gov.in/',
      },
      {
        id: 'upsc-epfo',
        shortLabel: 'EPFO (EO/AO & APFC)',
        name: 'EPFO Enforcement Officer (EO/AO) & APFC',
        conductingBody: 'UPSC for Employees’ Provident Fund Organisation',
        overview:
          'Group-B / Group-A recruitment under the Ministry of Labour & Employment for administering Provident Fund, Pension, and Social Security schemes.',
        quickHighlights: {
          education: 'Any Bachelor’s Degree',
          age: 'Up to 30 Yrs (EO) | 35 Yrs (APFC)',
          attempts: '75:25 Written-Interview Ratio',
        },
        qualificationPoints: [
          'Academic: Bachelor’s degree in any discipline from a recognized university.',
          'Age Limit: Up to 30 years for Enforcement Officer / Accounts Officer (EO/AO) and up to 35 years for Assistant PF Commissioner (APFC).',
          'Category Relaxations: OBC +3 years, SC/ST +5 years, PwBD +10 years as per Government of India rules.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Combined Recruitment Test (CRT)',
            detail: '300 Marks Objective MCQ Exam (2 Hours) • Equal weightage to all questions • 1/3rd negative marking.',
          },
          {
            step: 'Stage 02 • Interview & Final Selection',
            detail: '100 Marks Interview • Final merit prepared with 75% weightage to Written CRT and 25% to Interview.',
          },
        ],
        syllabusTopics: [
          'General English & Vocabulary',
          'Indian Freedom Struggle & Current Events',
          'Indian Polity & Economy',
          'General Accounting Principles',
          'Industrial Relations & Labour Laws',
          'Social Security in India & Computer Applications',
        ],
        officialSite: 'https://upsc.gov.in/',
      },
    ],
  },
  {
    id: 'v2-ssc',
    vertical: 'Vertical 2 • Central',
    tab: 'SSC',
    title: 'Staff Selection Commission (SSC)',
    exams: 'SSC CGL, CHSL, MTS, GD Constable, CPO',
    icon: Award,
    accent: 'text-[#B45309] dark:text-amber-300 bg-amber-500/12 border-amber-600/30',
    about:
      'Staff Selection Commission (SSC) recruits candidates for Group B (Non-Gazetted) and Group C posts across Central Government Ministries, Departments, Income Tax, CBI, Customs, and Central Armed Police.',
    eligibility:
      '10th Pass (MTS/GD: 18–25/23 yrs), 12th Pass (CHSL: 18–27 yrs), or Graduation (CGL/CPO: 18–30/32 yrs).',
    officialUrl: 'https://ssc.gov.in/',
    courses: [
      'Quantitative Aptitude (Arithmetic & Adv. Maths)',
      'General Intelligence & Reasoning',
      'General Awareness & English Comprehension',
    ],
    examDetails: [
      {
        id: 'ssc-cgl',
        shortLabel: 'SSC CGL (Graduate)',
        name: 'SSC Combined Graduate Level (CGL)',
        conductingBody: 'Staff Selection Commission (SSC)',
        overview:
          'Recruits Group B & C officers such as Assistant Section Officer (MEA/CSS), Income Tax Inspector, GST Inspector, Sub-Inspector (CBI), and Auditor.',
        quickHighlights: {
          education: 'Bachelor’s Degree',
          age: '18–30 / 18–32 Yrs (Post-wise)',
          attempts: 'Tier-I Qualifying + Tier-II Merit',
        },
        qualificationPoints: [
          'Academic: Bachelor’s degree from a recognized university (Statistics/Economics required for JSO/Statistical Investigator posts).',
          'Age Limit: 18–30 years for most Group B/C posts; up to 32 years for Junior Statistical Officer (OBC +3 yrs, SC/ST +5 yrs).',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Tier-I Computer-Based Exam (Qualifying)',
            detail: '100 Questions / 200 Marks (60 Mins) across Reasoning, General Awareness, Quantitative Aptitude & English.',
          },
          {
            step: 'Stage 02 • Tier-II Merit & Data Entry Test',
            detail: 'Paper-I (390 Marks Merit: Maths, Reasoning, English, GA) + Qualifying Computer Knowledge & Data Entry Speed Test (DEST).',
          },
        ],
        syllabusTopics: [
          'Arithmetic, Algebra, Geometry & Trigonometry',
          'Mensuration, Statistics & Probability',
          'Verbal & Non-Verbal Reasoning',
          'English Grammar, Vocabulary & Comprehension',
          'Static GK, History, Polity & General Science',
          'Computer Basics & Keyboard Typing (DEST)',
        ],
        officialSite: 'https://ssc.gov.in/',
      },
      {
        id: 'ssc-chsl',
        shortLabel: 'SSC CHSL (10+2)',
        name: 'SSC Combined Higher Secondary Level (CHSL — LDC, JSA, DEO)',
        conductingBody: 'Staff Selection Commission (SSC)',
        overview:
          '10+2 level national examination for Lower Division Clerks, Junior Secretariat Assistants, and Data Entry Operators across Central Ministries.',
        quickHighlights: {
          education: '12th Standard (HSC)',
          age: '18–27 Yrs (OBC +3 | SC/ST +5)',
          attempts: 'CBT + Typing / Skill Test',
        },
        qualificationPoints: [
          'Academic: Passed 12th Standard (HSC) or equivalent examination from a recognized board.',
          'Age Limit: 18 to 27 years (OBC +3 years, SC/ST +5 years relaxation).',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Tier-I Objective CBT (Qualifying)',
            detail: '100 MCQs / 200 Marks (60 Mins) covering English, General Intelligence, Quantitative Aptitude & General Awareness.',
          },
          {
            step: 'Stage 02 • Tier-II CBT + Typing / Skill Test',
            detail: 'Session-I Objective Merit Exam (360 Marks) + Session-II Skill Test for DEO / Typing Test (35 WPM English or 30 WPM Hindi) for LDC/JSA.',
          },
        ],
        syllabusTopics: [
          'English Language & Spot the Error',
          'General Intelligence & Logical Reasoning',
          'Basic Arithmetic & Data Interpretation',
          'Current Affairs & Static General Awareness',
          'Computer Knowledge & Typing Speed Test',
        ],
        officialSite: 'https://ssc.gov.in/',
      },
      {
        id: 'ssc-cpo-gd',
        shortLabel: 'SSC CPO & GD',
        name: 'SSC CPO (Sub-Inspector in Delhi Police/CAPF) & GD Constable',
        conductingBody: 'Staff Selection Commission (SSC)',
        overview:
          'Uniformed central police recruitment for Sub-Inspectors in Delhi Police & CAPFs (CPO) and Rifleman/Constables (GD).',
        quickHighlights: {
          education: 'Graduate (CPO) | 10th (GD)',
          age: '20–25 (CPO) | 18–23 (GD)',
          attempts: 'CBT + PET/PST + Medical',
        },
        qualificationPoints: [
          'SSC CPO: Bachelor’s degree in any stream + Valid LMV Driving License (for Male Delhi Police SI); Age 20–25 years.',
          'SSC GD Constable: Matriculation (10th Pass) from a recognized board; Age 18–23 years.',
          'Physical Fitness: Mandatory height, chest, race, long jump, and medical standards.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Computer-Based Exam (Paper-I)',
            detail: 'Objective MCQ test covering Reasoning, General Knowledge, Elementary Maths, and English/Hindi.',
          },
          {
            step: 'Stage 02 • Physical Standard & Endurance (PST/PET)',
            detail: 'Qualifying physical measurement and running/jump efficiency tests conducted by CAPF centers.',
          },
          {
            step: 'Stage 03 • Paper-II (For CPO) & Medical Board',
            detail: '200 Marks English Language Paper-II (for SI CPO) followed by Detailed Medical Examination (DME).',
          },
        ],
        syllabusTopics: [
          'General Intelligence & Reasoning',
          'General Knowledge & Current Affairs',
          'Elementary Mathematics',
          'English Comprehension (200M Paper-II for CPO)',
        ],
        officialSite: 'https://ssc.gov.in/',
      },
    ],
  },
  {
    id: 'v3-maharashtra',
    vertical: 'Vertical 3 • Maharashtra State',
    tab: 'Maharashtra',
    title: 'MPSC & Maharashtra State Bharti',
    exams: 'Rajyaseva, Group B/C Combine, Talathi, Police, ZP',
    icon: Landmark,
    accent: 'text-[#15803D] dark:text-emerald-300 bg-[#15803D]/12 border-[#15803D]/30',
    about:
      'Maharashtra Public Service Commission (MPSC) and State Departmental Recruitment Boards conduct exams for State Administrative Services, Police Sub-Inspector, State Tax Inspector, Revenue (Talathi), and Zilla Parishad cadres.',
    eligibility:
      'Graduation for MPSC Rajyaseva/Combine (Age: 19–38 Open, 19–43 Reserved); HSC/SSC for Police Bharti & Clerical cadres; Marathi proficiency mandatory.',
    officialUrl: 'https://mpsc.gov.in/',
    courses: [
      'Marathi & English Grammar + Vocabulary',
      'Maharashtra History, Geography & Polity',
      'General Studies, CSAT & Intellectual Test',
    ],
    examDetails: [
      {
        id: 'mpsc-rajyaseva',
        shortLabel: 'MPSC Rajyaseva',
        name: 'MPSC State Services (Rajyaseva — Dy. Collector, DySP, Tahsildar)',
        conductingBody: 'Maharashtra Public Service Commission (MPSC)',
        overview:
          'Maharashtra’s apex Class-I & Class-II gazetted recruitment for Deputy Collector, Deputy Superintendent of Police (DySP), Tahsildar, and Block Development Officer.',
        quickHighlights: {
          education: 'Bachelor’s Degree + Marathi',
          age: '19–38 Yrs (Open) | 43 Reserved',
          attempts: 'Prelims + Mains + Interview',
        },
        qualificationPoints: [
          'Academic: Bachelor’s degree from a recognized university + Knowledge of Marathi language mandatory.',
          'Age Limit: Minimum 19 years; Maximum 38 years (Open) and 43 years (Backward Classes / EWS).',
          'Physical Standards: Required specifically for Deputy Superintendent of Police (DySP / ACP) posts.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Preliminary Exam (400 Marks)',
            detail: 'GS Paper-I (200 Marks Merit) + CSAT Paper-II (200 Marks, 33% Qualifying) • 1/4th Negative Marking.',
          },
          {
            step: 'Stage 02 • Descriptive Mains Exam (1,750 Marks)',
            detail: '9 Descriptive Papers — Qualifying Marathi & English (300M each) + Essay, GS I–IV & 1 Optional Subject (2 Papers).',
          },
          {
            step: 'Stage 03 • Personality Interview (275 Marks)',
            detail: 'Final State Merit List calculated out of 2,025 Marks (Mains 1,750 + Interview 275).',
          },
        ],
        syllabusTopics: [
          'History & Geography of Maharashtra and India',
          'Indian Constitution & Maharashtra Panchayati Raj',
          'Maharashtra Economy, Agriculture & Planning',
          'General Science, Environment & Disaster Mgmt',
          'Ethics, Integrity & Aptitude + Optional Subject',
        ],
        officialSite: 'https://mpsconline.gov.in/',
      },
      {
        id: 'mpsc-combine',
        shortLabel: 'MPSC Combine (Grp B/C)',
        name: 'MPSC Subordinate Services Combine (Group B & C — PSI, STI, ASO, Clerk)',
        conductingBody: 'Maharashtra Public Service Commission (MPSC)',
        overview:
          'Unified preliminary and group-wise main exam for Police Sub-Inspector (PSI), State Tax Inspector (STI), Assistant Section Officer (ASO), Tax Assistant & Clerk-Typist.',
        quickHighlights: {
          education: 'Bachelor’s Degree',
          age: '18/19–38 (Open) | 43 (Reserved)',
          attempts: 'Prelims + Mains + Ground/Typing',
        },
        qualificationPoints: [
          'Academic: Bachelor’s degree from a recognized university + Marathi language knowledge.',
          'Post-Specific Criteria: Typing certificate (Marathi 30 WPM / English 40 WPM) for Clerk-Typist & Tax Assistant; Physical height/chest standards for PSI.',
          'Age Limit: 19–38 yrs for PSI (Open); 18–38 yrs for ASO/STI/Group C (up to 43 yrs for Reserved categories).',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Combined Preliminary Exam (100 Marks)',
            detail: 'Common 100-question objective paper (60 Mins) shortlisting candidates separately for Group B and Group C posts.',
          },
          {
            step: 'Stage 02 • Group B / Group C Mains (400 Marks)',
            detail: 'Paper-I (Marathi & English Grammar + Comprehension, 200M) + Paper-II (GS & Mental Ability, 200M).',
          },
          {
            step: 'Stage 03 • Physical Ground (PSI) / Typing Test (Clerk)',
            detail: '100-Mark Physical Test + 40-Mark Interview for PSI; Qualifying Typing Skill Test for Clerk-Typist & Tax Assistant.',
          },
        ],
        syllabusTopics: [
          'मराठी व्याकरण व शब्दसंग्रह (Marathi Grammar)',
          'English Grammar & Comprehension',
          'Current Affairs & Indian Civics',
          'Maharashtra History & Geography',
          'Indian Economy, General Science & Mental Ability',
        ],
        officialSite: 'https://mpsconline.gov.in/',
      },
      {
        id: 'mh-direct-bharti',
        shortLabel: 'Talathi, Police & ZP',
        name: 'Talathi Bharti, Maharashtra Police Bharti & Zilla Parishad (ZP)',
        conductingBody: 'Maharashtra Revenue, Home & Rural Development Departments',
        overview:
          'Direct District-level Class-III recruitment across Revenue (Talathi), Maharashtra Police Constable/Driver, Gramsevak, and Zilla Parishad cadres.',
        quickHighlights: {
          education: '12th (Police) | Graduate (Talathi/ZP)',
          age: '18–28 (Police) | 18–38 (Talathi/ZP)',
          attempts: 'District-Wise Merit Selection',
        },
        qualificationPoints: [
          'Maharashtra Police Constable: 12th Standard (HSC) pass + Prescribed height/chest standards; Age 18–28 yrs (Open) / 33 yrs (Reserved).',
          'Talathi & Zilla Parishad Cadres: Bachelor’s degree + MS-CIT / Computer literacy certificate; Age 18–38 yrs (Open) / 43 yrs (Reserved).',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Physical Efficiency Test (50 Marks — Police Bharti)',
            detail: '1600m / 800m Run, 100m Sprint & Shot Put conducted first in Police Bharti to shortlist 1:10 candidates for written exam.',
          },
          {
            step: 'Stage 02 • Written / Online CBT Exam (100 / 200 Marks)',
            detail: 'Objective exam covering Marathi Grammar, English Grammar, General Knowledge & Intellectual Test (Buddhimatta).',
          },
          {
            step: 'Stage 03 • Document Verification & District Merit',
            detail: 'Verification of domicile, caste/non-creamy layer, MS-CIT, and educational certificates for final posting.',
          },
        ],
        syllabusTopics: [
          'मराठी व्याकरण (संधी, समास, प्रयोग, म्हणी व वाक्प्रचार)',
          'English Grammar & Vocabulary',
          'महाराष्ट्र व जिल्हा विशेष सामान्य ज्ञान (GK)',
          'अंकगणित व बुद्धिमत्ता चाचणी (Arithmetic & Reasoning)',
        ],
        officialSite: 'https://mahapolice.gov.in/',
      },
    ],
  },
  {
    id: 'v4-banking',
    vertical: 'Vertical 4 • Banking & Insurance',
    tab: 'Banking',
    title: 'IBPS, SBI, RBI, NABARD & LIC',
    exams: 'IBPS PO/Clerk, RRB, SBI PO/Clerk, RBI Grade B',
    icon: Briefcase,
    accent: 'text-[#1E3A8A] dark:text-blue-300 bg-[#1E3A8A]/10 border-[#1E3A8A]/30',
    about:
      'Public Sector Banks, Regional Rural Banks (RRBs), Reserve Bank of India (RBI), NABARD, and Insurance Corporations recruit Probationary Officers, Clerks, and Regulatory Officers annually.',
    eligibility:
      'Bachelor’s degree in any discipline (Age: 20–28 yrs Clerk, 20–30 yrs PO, 21–30 yrs RBI Grade B with 60% marks).',
    officialUrl: 'https://www.ibps.in/',
    courses: [
      'Quantitative Aptitude & Data Interpretation',
      'Logical Reasoning (Puzzles & Seating)',
      'English Language & Banking/Financial GA',
    ],
    examDetails: [
      {
        id: 'ibps-sbi-po',
        shortLabel: 'IBPS & SBI PO / Clerk',
        name: 'IBPS PO / Clerk & SBI PO / Junior Associate',
        conductingBody: 'Institute of Banking Personnel Selection (IBPS) & SBI',
        overview:
          'Annual national banking recruitment for 11 Public Sector Banks (via IBPS) and State Bank of India (SBI) across Probationary Officer and Clerical cadres.',
        quickHighlights: {
          education: 'Any Bachelor’s Degree',
          age: '20–28 (Clerk) | 20–30 (PO)',
          attempts: 'Sectional Timing CBT',
        },
        qualificationPoints: [
          'Academic: Bachelor’s degree in any stream from a recognized university + Working knowledge of computers.',
          'Age Limit: 20–28 years for Clerk / Junior Associate; 20–30 years for Probationary Officer (OBC +3 yrs, SC/ST +5 yrs).',
          'Local Language Proficiency: Reading, writing & speaking proficiency in the state’s official language (e.g., Marathi for Maharashtra) for Clerical posts.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Preliminary Speed CBT (100 Marks)',
            detail: '60-Minute exam (20 mins per section): English Language (30M), Numerical Ability (35M) & Reasoning Ability (35M).',
          },
          {
            step: 'Stage 02 • Mains Objective + Descriptive (200 + 25 Marks)',
            detail: 'Reasoning & Computer, Data Analysis & Interpretation, General/Banking Awareness, English + Letter/Essay Writing (for PO).',
          },
          {
            step: 'Stage 03 • Interview (For PO Only)',
            detail: '100 Marks Interview (80:20 Mains-to-Interview ratio) • No interview for Clerical / Junior Associate posts.',
          },
        ],
        syllabusTopics: [
          'Data Interpretation & Quantitative Arithmetic',
          'Seating Arrangement, Puzzles & Syllogism',
          'Reading Comprehension & Cloze Test',
          'Banking Awareness, RBI Circulars & Financial GK',
          'Computer Aptitude & Essay/Letter Writing',
        ],
        officialSite: 'https://www.ibps.in/',
      },
      {
        id: 'rbi-nabard',
        shortLabel: 'RBI Grade B & NABARD',
        name: 'RBI Grade B, RBI Assistant & NABARD Grade A',
        conductingBody: 'Reserve Bank of India (RBI) & NABARD',
        overview:
          'Apex financial regulatory recruitment in the Reserve Bank of India (RBI) and National Bank for Agriculture and Rural Development (NABARD).',
        quickHighlights: {
          education: 'Bachelor’s Degree (Min 60%)',
          age: '21–30 Yrs (M.Phil/PhD +2/+4)',
          attempts: 'Phase-I + Phase-II + Interview',
        },
        qualificationPoints: [
          'Academic: Bachelor’s degree with minimum 60% marks in aggregate (50% for SC/ST/PwBD candidates).',
          'Age Limit: 21 to 30 years (Candidates with M.Phil/Ph.D. get +2/+4 years relaxation plus standard category relaxations).',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Phase-I Objective Screening (200 Marks)',
            detail: 'General Awareness (80M), Reasoning (60M), English Language (30M) & Quantitative Aptitude (30M) in 120 Minutes.',
          },
          {
            step: 'Stage 02 • Phase-II Descriptive + Objective (300 Marks)',
            detail: 'Paper-I Economic & Social Issues (100M), Paper-II English Writing Skills (100M) & Paper-III Finance & Management / ARD (100M).',
          },
          {
            step: 'Stage 03 • Psychometric Test & Board Interview (75 Marks)',
            detail: 'Final selection based on Phase-II (300M) + Interview (75M) combined merit.',
          },
        ],
        syllabusTopics: [
          'Monetary Policy & Indian Financial System',
          'Economic & Social Issues (Growth, Poverty, Inflation)',
          'Finance & Management (RBI Grade B)',
          'Agriculture & Rural Development (NABARD Grade A)',
          'Precis & Descriptive Essay Writing',
        ],
        officialSite: 'https://opportunities.rbi.org.in/',
      },
    ],
  },
  {
    id: 'v5-railways',
    vertical: 'Vertical 5 • Central',
    tab: 'Railways',
    title: 'Railway Recruitment Board (RRB)',
    exams: 'RRB NTPC, Group D, ALP, Technician, RPF',
    icon: Train,
    accent: 'text-sky-800 dark:text-sky-300 bg-sky-500/12 border-sky-600/30',
    about:
      'Railway Recruitment Boards (RRBs) conduct nationwide Computer-Based Tests for Non-Technical Popular Categories (NTPC), Assistant Loco Pilots (ALP), Technicians, Junior Engineers, and Level-1 posts.',
    eligibility:
      '10th/ITI (Group D/Technician: 18–33/36 yrs), Diploma/Engineering (ALP/JE), or 12th/Graduation (NTPC: 18–33/36 yrs).',
    officialUrl: 'https://www.rrbapply.gov.in/',
    courses: [
      'General Science (Physics, Chemistry, Biology)',
      'Mathematics & General Intelligence',
      'General Awareness & Current Affairs',
    ],
    examDetails: [
      {
        id: 'rrb-ntpc',
        shortLabel: 'RRB NTPC',
        name: 'RRB NTPC (Station Master, Goods Train Manager, Commercial Apprentice)',
        conductingBody: 'Railway Recruitment Boards (Ministry of Railways)',
        overview:
          'Non-Technical Popular Categories recruitment across all 21 Railway Recruitment Boards for graduate and undergraduate operational posts.',
        quickHighlights: {
          education: '12th Pass / Graduate',
          age: '18–33 / 18–36 Yrs',
          attempts: 'CBT-1 + CBT-2 + CBAT/Typing',
        },
        qualificationPoints: [
          'Undergraduate Posts: 12th Pass (Junior Clerk cum Typist, Accounts Clerk, Trains Clerk); Age 18–33 years.',
          'Graduate Posts: Bachelor’s degree (Station Master, Goods Train Manager, Chief Commercial cum Ticket Supervisor); Age 18–36 years.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • CBT-1 Screening Exam (100 Marks)',
            detail: '90 Minutes: General Awareness (40M), Mathematics (30M) & General Intelligence and Reasoning (30M).',
          },
          {
            step: 'Stage 02 • CBT-2 Merit Exam (120 Marks)',
            detail: '90 Minutes: General Awareness (50M), Mathematics (35M) & Reasoning (35M) • 1/3rd negative marking.',
          },
          {
            step: 'Stage 03 • CBAT (Station Master) / Typing Skill Test',
            detail: 'Computer-Based Aptitude Test (Psycho Test) for Station Master; Typing test (30 WPM English / 25 WPM Hindi) for clerical posts.',
          },
        ],
        syllabusTopics: [
          'Number System, Mensuration, Time-Work & Trigonometry',
          'Analogies, Coding-Decoding, Puzzles & Syllogism',
          'General Science (Class 10 NCERT Physics, Chem, Bio)',
          'Indian Railways History, Polity, Geography & Current Affairs',
        ],
        officialSite: 'https://www.rrbapply.gov.in/',
      },
      {
        id: 'rrb-alp-groupd',
        shortLabel: 'RRB ALP, Tech & Group D',
        name: 'RRB ALP, Technician & Level-1 (Group D)',
        conductingBody: 'Railway Recruitment Boards (Ministry of Railways)',
        overview:
          'Technical and operational recruitment for Assistant Loco Pilots (ALP), Signal/Track Technicians, and Level-1 Track Maintainers.',
        quickHighlights: {
          education: '10th + ITI / Diploma / Engg',
          age: '18–33 / 18–36 Yrs',
          attempts: 'CBT + CBAT / Physical PET',
        },
        qualificationPoints: [
          'Assistant Loco Pilot (ALP): Matriculation + ITI in relevant trade OR Diploma / Degree in Mechanical/Electrical/Electronics/Automobile Engineering.',
          'Level-1 (Group D): 10th Pass OR ITI from institutions recognized by NCVT/SCVT.',
          'Vision Standards: Strict A-1 medical & visual acuity standard (6/6 without glasses) mandatory for ALP.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • CBT-1 Screening (75 Marks)',
            detail: '60 Minutes covering Mathematics, Reasoning, General Science & Current Affairs.',
          },
          {
            step: 'Stage 02 • CBT-2 (Part A Merit + Part B Trade Qualifying)',
            detail: 'Part A (100M: Maths, Reasoning, Basic Science & Engineering) + Part B (75M Relevant ITI/Engineering Trade, 35% qualifying).',
          },
          {
            step: 'Stage 03 • CBAT (For ALP) / Physical Efficiency (Group D)',
            detail: 'Aptitude battery test for ALP; 1000m run & weight-lifting task for Group D before Document Verification.',
          },
        ],
        syllabusTopics: [
          'Class 10 Physics, Chemistry & Life Sciences',
          'Basic Science & Engineering Drawing (Levers, Heat, Units)',
          'Arithmetic & General Intelligence',
          'Relevant Technical Trade Syllabus (Part B)',
        ],
        officialSite: 'https://www.rrbapply.gov.in/',
      },
    ],
  },
  {
    id: 'v6-defence',
    vertical: 'Vertical 6 • Armed Forces',
    tab: 'Defence',
    title: 'NDA, CDS, AFCAT & Agniveer',
    exams: 'UPSC NDA & NA, CDS, AFCAT, Coast Guard',
    icon: Shield,
    accent: 'text-[#15803D] dark:text-emerald-300 bg-[#15803D]/12 border-[#15803D]/30',
    about:
      'Commissioned Officer and Agniveer entry examinations for the Indian Army, Indian Navy, Indian Air Force, and Indian Coast Guard conducted by UPSC and Service Selection Boards.',
    eligibility:
      '10+2 Pass/Appearing (NDA: 16.5–19.5 yrs) or Graduation (CDS: 19–25 yrs; AFCAT: 20–26 yrs) meeting prescribed medical standards.',
    officialUrl: 'https://joinindianarmy.nic.in/',
    courses: [
      'NDA / CDS Elementary & Higher Mathematics',
      'General Ability Test (English, GK & Science)',
      'AFCAT Reasoning & Military Aptitude',
    ],
    examDetails: [
      {
        id: 'upsc-nda',
        shortLabel: 'UPSC NDA & NA',
        name: 'UPSC National Defence Academy (NDA & NA)',
        conductingBody: 'Union Public Service Commission (UPSC) & SSB',
        overview:
          'Joint Services Academy gateway for unmarried male and female candidates entering Army, Navy, and Air Force wings right after Class 12.',
        quickHighlights: {
          education: '12th Pass / Appearing',
          age: '16.5 to 19.5 Years',
          attempts: 'Written (900M) + SSB (900M)',
        },
        qualificationPoints: [
          'Army Wing: 12th Class pass of the 10+2 pattern of School Education or equivalent.',
          'Air Force & Naval Wings: 12th Class pass with Physics, Chemistry, and Mathematics (PCM).',
          'Age & Marital Status: Unmarried male and female candidates aged between 16.5 and 19.5 years.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • UPSC Written Exam (900 Marks)',
            detail: 'Paper-I Mathematics (300 Marks, 2.5 Hrs) + Paper-II General Ability Test — English 200M & GK/Science 400M (600 Marks, 2.5 Hrs).',
          },
          {
            step: 'Stage 02 • 5-Day SSB Intelligence & Personality Test (900 Marks)',
            detail: 'Stage-I Screening (OIR + PP&DT) followed by Stage-II Psychology Tests, GTO Ground Tasks & Personal Interview.',
          },
          {
            step: 'Stage 03 • Special Medical Board & Merit List',
            detail: 'Final All-India Merit compiled out of 1,800 Marks (Written 900 + SSB 900).',
          },
        ],
        syllabusTopics: [
          'Algebra, Trigonometry, Calculus, Matrices & Vectors',
          'English Grammar, Vocabulary & Comprehension',
          'Physics, Chemistry & General Science',
          'Indian History, Freedom Movement & World Geography',
        ],
        officialSite: 'https://upsc.gov.in/',
      },
      {
        id: 'upsc-cds-afcat',
        shortLabel: 'CDS & AFCAT',
        name: 'Combined Defence Services (CDS) & AFCAT',
        conductingBody: 'UPSC (CDS) & Indian Air Force (AFCAT)',
        overview:
          'Graduate officer entry into IMA Dehradun, INA Ezhimala, AFA Hyderabad, OTA Chennai (CDS), and Indian Air Force Flying/Ground Duty branches (AFCAT).',
        quickHighlights: {
          education: 'Bachelor’s Degree',
          age: '19–25 (CDS) | 20–26 (AFCAT)',
          attempts: 'Written + AFSB/SSB + Medical',
        },
        qualificationPoints: [
          'IMA & OTA (CDS): Bachelor’s degree from a recognized university; Age 19–24 yrs (IMA) and 19–25 yrs (OTA).',
          'INA & AFA / AFCAT Flying: Engineering degree or B.Sc with Physics & Maths at 10+2 level (60% marks for AFCAT); Age 20–24/26 yrs.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Written Exam (CDS / AFCAT CBT)',
            detail: 'CDS: English (100M), GK (100M) & Elementary Maths (100M; exempt for OTA) • AFCAT: 300-Mark Online CBT + EKT (for Technical).',
          },
          {
            step: 'Stage 02 • 5-Day SSB / AFSB Interview + CPSS',
            detail: '5-day Service Selection Board testing + Computerized Pilot Selection System (CPSS) for Flying Branch candidates.',
          },
          {
            step: 'Stage 03 • Armed Forces Medical Board',
            detail: 'Comprehensive medical clearance at Military/Air Force Hospitals prior to academy induction.',
          },
        ],
        syllabusTopics: [
          'Elementary Mathematics (Arithmetic, Algebra, Geometry)',
          'English Comprehension & Verbal Ability',
          'Indian History, Polity, Geography & Economy',
          'Numerical Ability, Reasoning & Military Aptitude (AFCAT)',
        ],
        officialSite: 'https://afcat.cdac.in/',
      },
    ],
  },
  {
    id: 'v7-teaching',
    vertical: 'Vertical 7 • Teaching & Eligibility',
    tab: 'Teaching & NET',
    title: 'CTET, MAHA-TET, TAIT & UGC NET',
    exams: 'CTET, MAHA-TET, MAHA TAIT, KVS/NVS, MH-SET',
    icon: GraduationCap,
    accent: 'text-[#B45309] dark:text-amber-300 bg-amber-500/12 border-amber-600/30',
    about:
      'Central and Maharashtra State Teacher Eligibility Tests, Teacher Aptitude & Intelligence Test (TAIT), and University Grants Commission NET/SET for school teachers and Assistant Professors.',
    eligibility:
      'D.El.Ed / B.Ed for CTET/MAHA-TET/TAIT (No upper age limit for TET/NET); Master’s Degree with 55% for UGC NET & MH-SET.',
    officialUrl: 'https://ctet.nic.in/',
    courses: [
      'Child Development & Pedagogy (CDP)',
      'Language I & II (Marathi & English)',
      'Teaching Aptitude, Intelligence & Social Studies',
    ],
    examDetails: [
      {
        id: 'ctet-mahatet',
        shortLabel: 'CTET & MAHA-TET',
        name: 'CTET & Maharashtra TET (Paper-I Primary & Paper-II Upper Primary)',
        conductingBody: 'CBSE (CTET) & MSCE Pune (MAHA-TET)',
        overview:
          'Mandatory national (CBSE CTET) and state (MSCE Pune MAHA-TET) eligibility certification for teaching Classes 1–5 and Classes 6–8.',
        quickHighlights: {
          education: 'D.El.Ed / B.Ed Qualified',
          age: 'Min 18 Yrs • No Upper Limit',
          attempts: 'Lifetime Certificate Validity',
        },
        qualificationPoints: [
          'Paper-I (Classes I–V Primary): 12th Pass with at least 50% marks + 2-year D.El.Ed / B.El.Ed.',
          'Paper-II (Classes VI–VIII Upper Primary): Graduation + 2-year D.El.Ed or B.Ed as per NCTE guidelines.',
          'Age & Validity: No upper age limit; qualifying certificate remains valid for a lifetime.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Paper-I / Paper-II Objective Exam (150 Marks)',
            detail: '150 MCQs (150 Minutes) • No Negative Marking • Covers CDP, Language I, Language II, and Maths/EVS or Social Studies.',
          },
          {
            step: 'Stage 02 • Qualifying Benchmark & Certificate Award',
            detail: '60% (90/150 Marks) for General and 55% (82/150 Marks) for Reserved categories to earn lifetime TET eligibility.',
          },
        ],
        syllabusTopics: [
          'Child Development & Pedagogy (CDP — 30 Marks)',
          'Language I — Marathi / Hindi Pedagogy (30 Marks)',
          'Language II — English Comprehension & Pedagogy (30 Marks)',
          'Mathematics & Environmental Studies (Paper-I)',
          'Mathematics-Science OR Social Studies (Paper-II)',
        ],
        officialSite: 'https://ctet.nic.in/',
      },
      {
        id: 'maha-tait-net',
        shortLabel: 'MAHA TAIT & UGC NET',
        name: 'MAHA TAIT & UGC NET / MH-SET',
        conductingBody: 'MSCE Pune (TAIT), NTA (UGC NET) & SPPU Pune (MH-SET)',
        overview:
          'Maharashtra Pavitra Portal Teacher Recruitment exam (TAIT) and National/State Eligibility Tests (UGC NET / MH-SET) for Assistant Professor & JRF.',
        quickHighlights: {
          education: 'TET+B.Ed (TAIT) | Master’s (NET)',
          age: 'No Upper Limit (Asst. Prof)',
          attempts: 'JRF Max 30 Yrs | NET Unlimited',
        },
        qualificationPoints: [
          'MAHA TAIT: CTET or MAHA-TET qualified + D.El.Ed / B.Ed degree for Maharashtra Pavitra Portal school recruitment.',
          'UGC NET / MH-SET: Master’s degree with minimum 55% marks (50% for OBC/SC/ST/PwBD); JRF upper age limit 30 years, no upper age limit for Assistant Professor.',
        ],
        stageSteps: [
          {
            step: 'Stage 01 • Online Computer-Based Test (200 / 300 Marks)',
            detail: 'MAHA TAIT: 200 MCQs (120M Aptitude + 80M Intelligence) • UGC NET/SET: Paper-I General Aptitude (100M) + Paper-II Subject (200M).',
          },
          {
            step: 'Stage 02 • Pavitra Portal Merit / JRF & Assistant Prof Award',
            detail: 'TAIT scores determine direct teacher merit on Maharashtra Pavitra Portal; top 6% qualify for UGC NET / MH-SET.',
          },
        ],
        syllabusTopics: [
          'Teaching & Research Aptitude (Paper-I)',
          'Logical Reasoning, Data Interpretation & ICT',
          'Higher Education System & Governance',
          'Spatial & Numerical Intelligence (MAHA TAIT)',
          'Post-Graduate Subject Specialization (Paper-II)',
        ],
        officialSite: 'https://ugcnet.nta.ac.in/',
      },
    ],
  },
];

const SHELF_ITEMS = [
  {
    id: 'book-polity',
    category: 'Books',
    tag: 'Polity & Governance',
    title: 'Indian Constitution at Work',
    subtitle: 'Fundamental Rights, Parliament & Judiciary',
    meta: '240 Pages',
    languages: 'EN • मराठी',
    coverGradient: 'from-[#1E3A8A] via-blue-900 to-slate-950',
    accentBadge: 'bg-amber-300 text-slate-950',
    chapters: [
      'Constitution: Philosophy & Making',
      'Fundamental Rights, DPSP & Duties',
      'Union Executive, Parliament & Supreme Court',
      'Federalism & Panchayati Raj Institutions',
    ],
    overview:
      'Complete constitutional framework explained chapter-by-chapter with articles, amendments, and landmark judgments.',
  },
  {
    id: 'book-history',
    category: 'Books',
    tag: 'Modern History',
    title: 'Modern India & Freedom Struggle',
    subtitle: '1857 Revolt to Constitutional Era',
    meta: '312 Pages',
    languages: 'EN • मराठी',
    coverGradient: 'from-[#B45309] via-amber-800 to-stone-950',
    accentBadge: 'bg-white text-amber-950',
    chapters: [
      '1857 Uprising & Socio-Religious Reformers',
      'Indian National Congress & Swadeshi Movement',
      'Gandhian Era: Non-Cooperation to Quit India',
      'Revolutionary Movements & Independence Act',
    ],
    overview:
      'Chronological coverage of India’s freedom movement with timelines, personalities, and key sessions.',
  },
  {
    id: 'book-maharashtra',
    category: 'Books',
    tag: 'Maharashtra Studies',
    title: 'Maharashtra History & Geography',
    subtitle: 'State Reformers, Districts & Economy',
    meta: '218 Pages',
    languages: 'मराठी • EN',
    coverGradient: 'from-[#15803D] via-emerald-800 to-slate-950',
    accentBadge: 'bg-amber-300 text-slate-950',
    chapters: [
      'Social Reformers of Maharashtra',
      'Samyukta Maharashtra Movement',
      'Physiography, Rivers, Climate & Crops',
      'Administrative Divisions & Local Self-Government',
    ],
    overview:
      'Dedicated Maharashtra state handbook covering district profiles, river basins, and social reform history.',
  },
  {
    id: 'book-science',
    category: 'Books',
    tag: 'General Science',
    title: 'Everyday Science & Ecology',
    subtitle: 'Physics, Chemistry, Biology & Environment',
    meta: '275 Pages',
    languages: 'EN • मराठी',
    coverGradient: 'from-sky-800 via-[#1E3A8A] to-slate-950',
    accentBadge: 'bg-emerald-300 text-slate-950',
    chapters: [
      'Atoms, Chemical Reactions & Metals',
      'Cell Biology, Nutrition & Human Physiology',
      'Motion, Force, Light, Sound & Electricity',
      'Ecosystems, Biodiversity & Climate Change',
    ],
    overview:
      'Concept-driven general science digest designed for quick revision and diagram-based understanding.',
  },
  {
    id: 'book-economy',
    category: 'Books',
    tag: 'Indian Economy',
    title: 'Indian Economy & Banking',
    subtitle: 'Planning, Fiscal Policy & RBI',
    meta: '196 Pages',
    languages: 'EN • मराठी',
    coverGradient: 'from-teal-800 via-[#15803D] to-stone-950',
    accentBadge: 'bg-amber-300 text-slate-950',
    chapters: [
      'National Income (GDP/GNP) & Inclusive Growth',
      '1991 Economic Reforms & Five-Year Plans',
      'Monetary Policy, RBI & Banking Structure',
      'Union Budget, Taxation & Balance of Payments',
    ],
    overview:
      'Clear explanations of macroeconomic indicators, monetary tools, and public finance.',
  },
  {
    id: 'qb-polity-history',
    category: 'Question Bank',
    tag: '1,200+ MCQs',
    title: 'GS Polity & History Question Bank',
    subtitle: 'Topic-Wise Solved MCQs with Explanations',
    meta: '24 Sets',
    languages: 'EN • मराठी',
    coverGradient: 'from-[#1E3A8A] via-slate-900 to-blue-950',
    accentBadge: 'bg-emerald-300 text-slate-950',
    chapters: [
      'Constitutional Articles & Schedules (250 MCQs)',
      'Parliament, President & Judiciary (300 MCQs)',
      'Modern Freedom Movement Chronology (350 MCQs)',
      'Art, Culture & Heritage Practice Sets (300 MCQs)',
    ],
    overview:
      'Graded difficulty MCQ sets with elimination tips and detailed answer keys for every question.',
  },
  {
    id: 'qb-mh-marathi',
    category: 'Question Bank',
    tag: '1,500+ MCQs',
    title: 'Maharashtra GK & Marathi Grammar Bank',
    subtitle: 'Marathi Vyakaran, Geography & Polity Drills',
    meta: '30 Sets',
    languages: 'मराठी • EN',
    coverGradient: 'from-[#15803D] via-emerald-950 to-slate-950',
    accentBadge: 'bg-amber-300 text-slate-950',
    chapters: [
      'मराठी व्याकरण: संधी, समास, प्रयोग व अलंकार (400 MCQs)',
      'महाराष्ट्र भूगोल व नदी प्रणाली (400 MCQs)',
      'महाराष्ट्रातील समाजसुधारक व इतिहास (350 MCQs)',
      'पंचायतराज व जिल्हा प्रशासन (350 MCQs)',
    ],
    overview:
      'High-yield bilingual practice bank tailored for Maharashtra state administrative and departmental exams.',
  },
  {
    id: 'qb-quant-reasoning',
    category: 'Question Bank',
    tag: '2,000+ MCQs',
    title: 'Quantitative Aptitude & Reasoning Bank',
    subtitle: 'Speed Arithmetic, DI & Logical Puzzles',
    meta: '40 Sets',
    languages: 'EN • मराठी',
    coverGradient: 'from-[#B45309] via-amber-900 to-stone-950',
    accentBadge: 'bg-white text-amber-950',
    chapters: [
      'Percentage, Ratio, Profit-Loss & SI/CI (500 MCQs)',
      'Time-Work, Speed-Distance & Mensuration (500 MCQs)',
      'Seating Arrangement, Syllogism & Coding (500 MCQs)',
      'Data Interpretation & Number Series (500 MCQs)',
    ],
    overview:
      'Step-by-step shortcut methods and timed sectional drills to boost calculation speed and accuracy.',
  },
  {
    id: 'qb-science-env',
    category: 'Question Bank',
    tag: '1,000+ MCQs',
    title: 'General Science & Environment Bank',
    subtitle: 'Concept & Application Based MCQs',
    meta: '20 Sets',
    languages: 'EN • मराठी',
    coverGradient: 'from-sky-800 via-[#1E3A8A] to-slate-950',
    accentBadge: 'bg-amber-300 text-slate-950',
    chapters: [
      'Physics Laws, Optics & Electricity (250 MCQs)',
      'Chemistry in Everyday Life & Metals (250 MCQs)',
      'Human Diseases, Nutrition & Genetics (250 MCQs)',
      'Biodiversity, Protected Areas & Ecology (250 MCQs)',
    ],
    overview:
      'Statement-based and assertion-reasoning science questions with crisp conceptual solutions.',
  },
];

const QUICK_APPLY_EXAMS = [
  {
    id: 'qa-upsc',
    verticalId: 'v1-upsc',
    badge: 'Central • UPSC',
    exam: 'UPSC Civil Services & CAPF',
    ageLimit: 'Age: 21–32 Yrs (Gen) | 35 OBC | 37 SC/ST',
    qualification: 'Any Graduate (Final Year Eligible)',
    applyUrl: 'https://upsconline.nic.in/',
    accent: 'border-[#1E3A8A]/35',
  },
  {
    id: 'qa-mpsc',
    verticalId: 'v3-maharashtra',
    badge: 'State • MPSC',
    exam: 'MPSC Rajyaseva & Group B/C Combine',
    ageLimit: 'Age: 19–38 Yrs (Open) | 19–43 Reserved',
    qualification: 'Graduate + Marathi Proficiency',
    applyUrl: 'https://mpsconline.gov.in/',
    accent: 'border-[#15803D]/35',
  },
  {
    id: 'qa-ssc',
    verticalId: 'v2-ssc',
    badge: 'Central • SSC',
    exam: 'SSC CGL (Graduate) & CHSL (10+2)',
    ageLimit: 'Age: 18–27 Yrs (CHSL) | 18–30/32 CGL',
    qualification: '12th Pass / Bachelor’s Degree',
    applyUrl: 'https://ssc.gov.in/',
    accent: 'border-amber-600/35',
  },
  {
    id: 'qa-banking',
    verticalId: 'v4-banking',
    badge: 'Banking • IBPS/SBI',
    exam: 'IBPS / SBI PO & Clerk',
    ageLimit: 'Age: 20–28 Yrs (Clerk) | 20–30 Yrs (PO)',
    qualification: 'Bachelor’s Degree in Any Stream',
    applyUrl: 'https://www.ibps.in/',
    accent: 'border-sky-600/35',
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n-1',
    category: 'Exams',
    tag: 'UPSC & MPSC',
    title: 'Prelims & Group B/C Combine GS Foundation Mock Test Live',
    date: 'Today',
    summary:
      'Sectional tests on Indian Polity, Modern History, and Maharashtra Economy are open with detailed bilingual solutions.',
    pinColor: 'bg-[#1E3A8A]',
    tagStyle: 'text-[#1E3A8A] dark:text-blue-300 bg-[#1E3A8A]/10 border-[#1E3A8A]/25',
    isNew: true,
  },
  {
    id: 'n-2',
    category: 'Library',
    tag: 'Question Bank',
    title: '5,700+ Topic-Wise MCQs Added to Digital Library Question Bank',
    date: '2 hrs ago',
    summary:
      'Polity, History, Maharashtra GK, Marathi Grammar, Science, and Quant question sets are now live on the bookshelf.',
    pinColor: 'bg-[#15803D]',
    tagStyle: 'text-[#15803D] dark:text-emerald-300 bg-[#15803D]/10 border-[#15803D]/25',
    isNew: true,
  },
  {
    id: 'n-3',
    category: 'Exams',
    tag: 'SSC, Banking & RRB',
    title: 'Daily Quant, Reasoning & General Science Speed Drills Added',
    date: 'Yesterday',
    summary:
      'Timed accuracy drills and current affairs capsules uploaded to the student practice hub.',
    pinColor: 'bg-[#D97706]',
    tagStyle: 'text-[#B45309] dark:text-amber-300 bg-amber-500/12 border-amber-600/25',
    isNew: false,
  },
  {
    id: 'n-4',
    category: 'Live Classes',
    tag: 'Faculty Session',
    title: 'Live Doubt-Clearing & Exam Strategy Workshop',
    date: 'Dec 10 • 5:00 PM',
    summary:
      'Join faculty live and track lecture progress automatically under the 90% watch-time rule.',
    pinColor: 'bg-[#1E3A8A]',
    tagStyle: 'text-[#1E3A8A] dark:text-blue-300 bg-[#1E3A8A]/10 border-[#1E3A8A]/25',
    isNew: false,
  },
];

const PRACTICE_QUESTIONS = [
  {
    id: 1,
    subject: 'Indian Polity',
    examTag: 'UPSC • MPSC • SSC',
    question:
      'Which Article of the Indian Constitution grants the Right to Constitutional Remedies?',
    options: ['Article 19', 'Article 21', 'Article 32', 'Article 44'],
    answer: 'Article 32',
    explanation:
      'Article 32 empowers citizens to move the Supreme Court directly for enforcement of Fundamental Rights through five writs.',
  },
  {
    id: 2,
    subject: 'Maharashtra Governance',
    examTag: 'MPSC Rajyaseva & Combine',
    question:
      'Which Indian state introduced the country’s first dedicated Women’s Policy in 1994?',
    options: ['Kerala', 'Maharashtra', 'Karnataka', 'Gujarat'],
    answer: 'Maharashtra',
    explanation:
      'Maharashtra pioneered India’s first Women’s Policy in 1994 and continues to expand women-led welfare initiatives.',
  },
  {
    id: 3,
    subject: 'General Science',
    examTag: 'RRB NTPC • Group D • SSC',
    question:
      'Which cell organelle is known as the powerhouse of the cell because it generates ATP?',
    options: ['Ribosome', 'Mitochondria', 'Golgi Apparatus', 'Lysosome'],
    answer: 'Mitochondria',
    explanation:
      'Mitochondria release energy in the form of ATP molecules during cellular respiration.',
  },
];

export default function HomePage({
  t,
  darkMode: externalDarkMode,
  toggleDarkMode,
  lang = 'en',
  setLang,
  scrolled,
  openAuth,
  setRole,
}) {
  const [internalDarkMode, setInternalDarkMode] = useState(Boolean(externalDarkMode));
  const [localLang, setLocalLang] = useState(lang);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [verticalFilter, setVerticalFilter] = useState('All');

  // 2-Level Exam Vertical Popup Modal State + Point-Wise Section Tab
  const [modalVertical, setModalVertical] = useState(null);
  const [modalExam, setModalExam] = useState(null);
  const [modalSectionTab, setModalSectionTab] = useState('all');

  // Digital Library Bookshelf (Books vs Question Bank)
  const [shelfCategory, setShelfCategory] = useState('Books');
  const [activeShelfItem, setActiveShelfItem] = useState(SHELF_ITEMS[0]);

  const [notifFilter, setNotifFilter] = useState('All');
  const [expandedNotifId, setExpandedNotifId] = useState('n-1');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const horizontalStripRef = useRef(null);

  useEffect(() => {
    if (typeof externalDarkMode === 'boolean') {
      setInternalDarkMode(externalDarkMode);
    }
  }, [externalDarkMode]);

  const isDark = typeof toggleDarkMode === 'function' && typeof externalDarkMode === 'boolean'
    ? externalDarkMode
    : internalDarkMode;

  const handleDarkToggle = () => {
    if (typeof toggleDarkMode === 'function') {
      toggleDarkMode();
    }
    setInternalDarkMode((prev) => !prev);
  };

  const activeLang = setLang ? lang : localLang;
  const copy = TRANSLATIONS[activeLang] || TRANSLATIONS.en;

  const handleLanguageChange = (code) => {
    setLocalLang(code);
    if (setLang) setLang(code);
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const openVerticalPopup = (verticalItem) => {
    setModalVertical(verticalItem);
    setModalExam(null);
    setModalSectionTab('all');
  };

  const closeVerticalPopup = () => {
    setModalVertical(null);
    setModalExam(null);
    setModalSectionTab('all');
  };

  const selectSpecificExam = (examObj) => {
    setModalExam(examObj);
    setModalSectionTab('all');
  };

  const visibleVerticals =
    verticalFilter === 'All'
      ? PDF_EXAM_VERTICALS
      : PDF_EXAM_VERTICALS.filter((v) => v.tab === verticalFilter);

  const scrollCoursesStrip = (direction) => {
    if (!horizontalStripRef.current) return;
    horizontalStripRef.current.scrollBy({
      left: direction * 320,
      behavior: 'smooth',
    });
  };

  const visibleShelfItems = SHELF_ITEMS.filter((item) => item.category === shelfCategory);

  const visibleNotifications =
    notifFilter === 'All'
      ? INITIAL_NOTIFICATIONS
      : INITIAL_NOTIFICATIONS.filter((n) => n.category === notifFilter);

  const currentQuestion = PRACTICE_QUESTIONS[currentQIndex];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const correctCount = PRACTICE_QUESTIONS.reduce(
    (sum, q) => (selectedAnswers[q.id] === q.answer ? sum + 1 : sum),
    0
  );

  // GIGW-Compliant Institutional Theme Tokens
  const pageBg = isDark
    ? 'bg-[#101216] text-slate-100'
    : 'bg-[#FAF8F3] text-[#0F172A]';

  const cardSurface = isDark
    ? 'bg-[#171A21] border-slate-800 text-slate-100'
    : 'bg-white border-slate-200/90 text-[#0F172A] shadow-2xs';

  const insetSurface = isDark
    ? 'bg-[#12151B] border-slate-800 text-slate-300'
    : 'bg-[#F4F1EA] border-slate-200/80 text-slate-800';

  const mutedText = isDark ? 'text-slate-400' : 'text-slate-600';

  const ModalIcon = modalVertical?.icon || Landmark;

  const navLinks = [
    { label: copy.nav.home, href: '#home' },
    { label: copy.nav.about, href: '#about' },
    { label: copy.nav.courses, href: '#exams' },
    { label: copy.nav.library, href: '#library' },
    { label: copy.nav.notifications, href: '#notifications' },
    { label: copy.nav.testSeries, href: '#practice' },
  ];

  const currentModalExamIdx =
    modalVertical && modalExam
      ? modalVertical.examDetails.findIndex((e) => e.id === modalExam.id)
      : -1;

  return (
    <div
      id="home"
      className={`edubharat-bilingual-font min-h-screen flex flex-col transition-colors duration-300 ${pageBg}`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .edubharat-bilingual-font {
          font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', system-ui, -apple-system, sans-serif;
          font-feature-settings: "cv02", "cv03", "cv04", "cv11";
        }
        @keyframes studyRise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes backdropFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalPop {
          from { opacity: 0; transform: scale(0.96) translateY(14px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes dossierReveal {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .study-rise { animation: studyRise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .study-rise-1 { animation-delay: 0.08s; }
        .backdrop-fade { animation: backdropFade 0.22s ease-out both; }
        .modal-pop { animation: modalPop 0.28s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .dossier-item {
          animation: dossierReveal 0.32s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .pencil-card {
          transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pencil-card:hover {
          transform: translateX(4px);
        }
        .library-book-cover {
          border-radius: 4px 14px 14px 4px;
          box-shadow:
            inset 8px 0 14px rgba(0, 0, 0, 0.32),
            4px 5px 0px rgba(148, 163, 184, 0.35),
            7px 8px 16px rgba(15, 23, 42, 0.18);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
        }
        .library-book-cover:hover {
          transform: translateY(-6px) rotate(-1deg);
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @media (prefers-reduced-motion: reduce) {
          .study-rise, .library-book-cover, .modal-pop, .backdrop-fade, .dossier-item, .pencil-card {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* CIVIC TRICOLOR TOP ACCENT BAR */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-[#D97706] via-[#1E3A8A] to-[#15803D]"
      />

      {/* NAVBAR */}
      <div className="fixed top-3.5 left-0 right-0 z-40 px-4 sm:px-6">
        <header
          className={`max-w-6xl mx-auto rounded-2xl px-4 sm:px-5 h-16 flex items-center justify-between gap-2 border transition-all duration-300 ${
            scrolled
              ? isDark
                ? 'bg-[#171A21]/95 backdrop-blur-md border-blue-500/35 shadow-xl shadow-black/30'
                : 'bg-white/95 backdrop-blur-md border-slate-200/90 shadow-md shadow-slate-900/5'
              : isDark
                ? 'bg-[#171A21]/85 backdrop-blur-md border-slate-800'
                : 'bg-white/92 backdrop-blur-md border-slate-200/80 shadow-xs'
          }`}
        >
          <a href="#home" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E3A8A] via-[#15803D] to-[#D97706] flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="leading-none text-left">
              <span className="font-extrabold text-base sm:text-lg tracking-tight block">
                {t?.brand || copy.brand}
              </span>
              <span className={`text-[10px] font-semibold tracking-wide hidden xl:block ${mutedText}`}>
                {copy.tagline}
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-0.5 text-xs xl:text-sm font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-2.5 py-1.5 rounded-xl transition whitespace-nowrap ${
                  isDark
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                    : 'text-slate-700 hover:text-[#1E3A8A] hover:bg-blue-50/80'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href="#notifications"
              title={copy.nav.notifications}
              aria-label={copy.nav.notifications}
              className={`relative p-2 rounded-xl border transition ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-amber-400 hover:bg-slate-800'
                  : 'bg-amber-50/80 border-amber-200 text-[#B45309] hover:bg-amber-100/80'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#15803D] ring-2 ring-white dark:ring-[#171A21]" />
            </a>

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
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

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
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => openAuth('login')}
              className={`inline-flex items-center gap-1.5 font-bold px-3 py-2 rounded-xl text-xs sm:text-sm border transition cursor-pointer whitespace-nowrap ${
                isDark
                  ? 'border-blue-500/40 text-blue-300 hover:bg-blue-950/60'
                  : 'border-[#1E3A8A]/25 text-[#1E3A8A] bg-blue-50/70 hover:bg-blue-100/80'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{copy.login}</span>
            </button>

            <button
              type="button"
              onClick={() => openAuth('register')}
              className="inline-flex items-center gap-1.5 bg-[#15803D] hover:bg-emerald-700 text-white font-bold px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm shadow-xs transition cursor-pointer whitespace-nowrap"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{copy.register}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              className={`lg:hidden p-2 rounded-xl border cursor-pointer ${cardSurface}`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </header>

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
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold ${insetSurface}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-1 pt-24">
        {/* 1. HERO SECTION */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-12 study-rise">
          <div
            className={`relative overflow-hidden rounded-3xl border px-6 py-12 sm:px-12 sm:py-16 text-center ${
              isDark
                ? 'bg-gradient-to-br from-[#171D2B] via-[#14201C] to-[#231B14] border-slate-800'
                : 'bg-gradient-to-br from-[#EEF2FF] via-[#EFF7F1] to-[#FDF5EB] border-amber-200/80 shadow-xs'
            }`}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div
                className={`absolute -top-20 -left-16 w-72 h-72 rounded-full blur-3xl ${
                  isDark ? 'bg-[#1E3A8A]/25' : 'bg-blue-300/35'
                }`}
              />
              <div
                className={`absolute -bottom-24 left-1/3 w-80 h-80 rounded-full blur-3xl ${
                  isDark ? 'bg-[#15803D]/20' : 'bg-emerald-300/35'
                }`}
              />
              <div
                className={`absolute -top-16 -right-16 w-72 h-72 rounded-full blur-3xl ${
                  isDark ? 'bg-[#D97706]/20' : 'bg-amber-300/40'
                }`}
              />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <div
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold border ${
                  isDark
                    ? 'bg-amber-500/12 border-amber-500/30 text-amber-300'
                    : 'bg-white/90 border-amber-300/80 text-[#B45309] shadow-2xs'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D97706] dark:text-amber-400" />
                <span>{copy.heroBadge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.18]">
                {copy.heroTitle}
              </h1>

              <p className={`text-base sm:text-lg max-w-2xl mx-auto leading-relaxed ${mutedText}`}>
                {copy.heroSub}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold ${
                    isDark
                      ? 'bg-blue-950/60 border-blue-500/35 text-blue-200'
                      : 'bg-white/92 border-[#1E3A8A]/25 text-[#1E3A8A]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-blue-400" />
                  {copy.chip1}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold ${
                    isDark
                      ? 'bg-emerald-950/55 border-emerald-500/35 text-emerald-200'
                      : 'bg-white/92 border-[#15803D]/25 text-[#15803D]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-[#15803D] dark:text-emerald-400" />
                  {copy.chip2}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold ${
                    isDark
                      ? 'bg-amber-950/50 border-amber-500/35 text-amber-200'
                      : 'bg-white/92 border-amber-300/80 text-[#B45309]'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5 text-[#D97706] dark:text-amber-400" />
                  {copy.chip3}
                </span>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => openAuth('register')}
                  className="inline-flex items-center gap-2 bg-[#15803D] hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-sm transition cursor-pointer"
                >
                  {copy.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#library"
                  className={`font-bold px-5 py-3 rounded-xl text-sm border transition ${
                    isDark
                      ? 'bg-[#171A21]/90 border-slate-700 text-slate-100 hover:border-amber-500/50'
                      : 'bg-white/95 border-[#1E3A8A]/25 text-[#1E3A8A] hover:bg-blue-50/70'
                  }`}
                >
                  {copy.ctaSecondary}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT EDUBHARAT LMS */}
        <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6 study-rise study-rise-1">
          <div className="max-w-2xl text-left space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-400">
              <Bookmark className="w-3.5 h-3.5" />
              {copy.aboutEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">{copy.aboutTitle}</h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{copy.aboutSub}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-left">
            {copy.aboutPointers.map((item) => (
              <div key={item.num} className="pencil-card flex items-stretch min-h-[76px] drop-shadow-2xs">
                <div
                  className={`w-11 shrink-0 rounded-l-2xl ${item.eraser} text-white font-extrabold text-xs flex items-center justify-center`}
                >
                  {item.num}
                </div>

                <div
                  aria-hidden="true"
                  className={`w-2 shrink-0 border-y ${
                    isDark
                      ? 'bg-slate-600 border-slate-500'
                      : 'bg-slate-300 border-slate-400/60'
                  }`}
                />

                <div
                  className={`flex-1 px-4 py-3 border-y flex flex-col justify-center ${
                    isDark ? item.barrelDark : item.barrelLight
                  }`}
                >
                  <h3 className="font-extrabold text-sm leading-snug">{item.title}</h3>
                  <p className={`text-xs mt-0.5 leading-snug ${mutedText}`}>{item.desc}</p>
                </div>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 80"
                  preserveAspectRatio="none"
                  className="w-7 shrink-0 h-full"
                >
                  <polygon
                    points="0,0 36,40 0,80"
                    fill={isDark ? '#443627' : '#f3d9b1'}
                  />
                  <polygon
                    points="24,26.6 36,40 24,53.3"
                    fill={item.tipColor}
                  />
                </svg>
              </div>
            ))}
          </div>
        </section>

        {/* 3. COURSES & EXAMS */}
        <section id="exams" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 text-left">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                {copy.coursesEyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-0.5">{copy.coursesTitle}</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className={`flex items-center gap-1 p-1 rounded-xl border text-[11px] font-bold overflow-x-auto no-scrollbar ${insetSurface}`}>
                {['All', 'UPSC', 'SSC', 'Maharashtra', 'Banking', 'Railways', 'Defence', 'Teaching & NET'].map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setVerticalFilter(tab)}
                      className={`px-2.5 py-1 rounded-lg transition cursor-pointer whitespace-nowrap ${
                        verticalFilter === tab
                          ? 'bg-[#1E3A8A] text-white'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollCoursesStrip(-1)}
                  aria-label="Previous courses and exams"
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition cursor-pointer hover:border-[#1E3A8A] ${cardSurface}`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{copy.prevBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollCoursesStrip(1)}
                  aria-label="Next courses and exams"
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition cursor-pointer hover:border-[#1E3A8A] ${cardSurface}`}
                >
                  <span>{copy.nextBtn}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={horizontalStripRef}
            className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory text-left"
          >
            {visibleVerticals.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => openVerticalPopup(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openVerticalPopup(item);
                    }
                  }}
                  className={`snap-start shrink-0 w-[285px] sm:w-[305px] p-4 rounded-2xl border flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 cursor-pointer ${cardSurface} ${
                    isDark ? 'hover:border-blue-500/60' : 'hover:border-[#1E3A8A]/60'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${item.accent}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#15803D]/12 text-[#15803D] dark:text-emerald-400">
                        {item.vertical}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-extrabold text-sm leading-snug">{item.title}</h3>
                      <p className={`text-[11px] mt-0.5 line-clamp-1 ${mutedText}`}>{item.exams}</p>
                    </div>

                    <div className="space-y-1 pt-0.5">
                      {item.courses.map((course) => (
                        <div
                          key={course}
                          className={`flex items-center gap-1.5 text-[11px] font-medium px-2 py-1 rounded-md border ${insetSurface}`}
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#15803D] dark:text-emerald-400 shrink-0" />
                          <span className="truncate">{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between">
                    <span className={`text-[10px] font-bold ${mutedText}`}>
                      {item.examDetails.length} {copy.specificExams}
                    </span>
                    <span className="text-[11px] font-extrabold text-[#1E3A8A] dark:text-blue-400 inline-flex items-center gap-1">
                      {copy.exploreExams} <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. DIGITAL LIBRARY BOOKSHELF */}
        <section id="library" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className={`rounded-3xl border p-6 sm:p-8 space-y-7 ${cardSurface}`}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
              <div className="space-y-1.5 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400">
                  <BookMarked className="w-3.5 h-3.5" />
                  {copy.libraryEyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold">{copy.libraryTitle}</h2>
                <p className={`text-xs sm:text-sm ${mutedText}`}>{copy.librarySub}</p>
              </div>

              <div className={`flex p-1 rounded-xl border text-xs font-extrabold self-start ${insetSurface}`}>
                {[
                  { key: 'Books', label: copy.tabBooks, icon: BookOpen },
                  { key: 'Question Bank', label: copy.tabQuestionBank, icon: FileQuestion },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const isSelected = shelfCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => {
                        setShelfCategory(tab.key);
                        const nextList = SHELF_ITEMS.filter((b) => b.category === tab.key);
                        if (nextList.length > 0) setActiveShelfItem(nextList[0]);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? tab.key === 'Question Bank'
                            ? 'bg-[#B45309] text-white'
                            : 'bg-[#15803D] text-white'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div
                className={`grid grid-cols-2 sm:grid-cols-3 ${
                  visibleShelfItems.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'
                } gap-4 sm:gap-5 pt-2`}
              >
                {visibleShelfItems.map((book) => {
                  const isActive = activeShelfItem.id === book.id;
                  return (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => setActiveShelfItem(book)}
                      className={`library-book-cover relative text-left p-4 h-56 sm:h-60 flex flex-col justify-between text-white bg-gradient-to-br ${
                        book.coverGradient
                      } cursor-pointer ${
                        isActive ? 'ring-4 ring-amber-400/80 -translate-y-1.5' : 'opacity-95 hover:opacity-100'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-2.5 w-[1px] bg-white/25"
                      />

                      <div className="pl-2 space-y-2">
                        <span
                          className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${book.accentBadge}`}
                        >
                          {book.tag}
                        </span>
                        <h3 className="font-extrabold text-sm sm:text-base leading-snug">
                          {book.title}
                        </h3>
                        <p className="text-[11px] text-white/80 leading-tight">{book.subtitle}</p>
                      </div>

                      <div className="pl-2 pt-2 border-t border-white/20 flex items-center justify-between text-[10px] font-semibold text-white/85">
                        <span>{book.meta}</span>
                        <span>{book.languages}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                aria-hidden="true"
                className={`h-3 rounded-full border ${
                  isDark
                    ? 'bg-gradient-to-r from-amber-950/60 via-stone-800 to-amber-950/60 border-stone-700'
                    : 'bg-gradient-to-r from-amber-200/80 via-amber-100 to-amber-200/80 border-amber-300/80'
                }`}
              />
            </div>

            {activeShelfItem && (
              <div className={`p-5 sm:p-6 rounded-2xl border grid lg:grid-cols-12 gap-6 items-center text-left ${insetSurface}`}>
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md text-white ${
                        activeShelfItem.category === 'Question Bank' ? 'bg-[#B45309]' : 'bg-[#15803D]'
                      }`}
                    >
                      {activeShelfItem.tag}
                    </span>
                    <span className={`text-xs font-semibold ${mutedText}`}>
                      {activeShelfItem.meta} • {activeShelfItem.languages}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold">{activeShelfItem.title}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                    {activeShelfItem.overview}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => openAuth('login')}
                      className="inline-flex items-center gap-2 bg-[#1E3A8A] hover:bg-blue-800 text-white font-bold px-4 py-2 rounded-xl text-xs transition cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {copy.readInPortal}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                    {copy.insideLabel}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {activeShelfItem.chapters.map((ch, idx) => (
                      <div
                        key={ch}
                        className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2.5 ${cardSurface}`}
                      >
                        <span className="w-5 h-5 rounded-md bg-[#15803D]/15 text-[#15803D] dark:text-emerald-400 font-bold flex items-center justify-center shrink-0 text-[11px]">
                          0{idx + 1}
                        </span>
                        <span className="leading-snug">{ch}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5. NOTIFICATION CENTRE & COMPACT QUICK APPLY */}
        <section id="notifications" className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div
            className={`rounded-3xl border-2 overflow-hidden shadow-md ${
              isDark
                ? 'bg-[#171A21] border-amber-500/35'
                : 'bg-white border-amber-300/80'
            }`}
          >
            <div
              className={`px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
                isDark
                  ? 'bg-gradient-to-r from-amber-950/50 via-[#1B1F2A] to-blue-950/50 border-slate-800'
                  : 'bg-gradient-to-r from-amber-100/85 via-orange-50/70 to-blue-100/75 border-amber-200/80'
              }`}
            >
              <div className="flex items-center gap-3 text-left">
                <div className="relative w-10 h-10 rounded-2xl bg-[#B45309] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#15803D] ring-2 ring-white dark:ring-[#171A21] animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base sm:text-lg font-extrabold leading-tight">
                      {copy.notifTitle}
                    </h2>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[#15803D] text-white">
                      Live
                    </span>
                  </div>
                  <p className={`text-[11px] ${mutedText}`}>{copy.notifSub}</p>
                </div>
              </div>

              <div className={`flex flex-wrap p-1 rounded-xl border text-xs font-bold ${cardSurface}`}>
                {['All', 'Exams', 'Library', 'Live Classes'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNotifFilter(cat)}
                    className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                      notifFilter === cat
                        ? 'bg-[#B45309] text-white'
                        : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className={`p-5 sm:p-6 border-b text-left space-y-3 ${insetSurface}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400">
                  <UserCheck className="w-4 h-4" />
                  {copy.quickApplyHeading}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {QUICK_APPLY_EXAMS.map((qa) => {
                  const targetVertical = PDF_EXAM_VERTICALS.find((v) => v.id === qa.verticalId);
                  return (
                    <div
                      key={qa.id}
                      className={`p-3.5 rounded-2xl border flex flex-col justify-between space-y-2.5 ${cardSurface} ${qa.accent}`}
                    >
                      <div className="space-y-1">
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-300">
                          {qa.badge}
                        </span>
                        <h3 className="font-extrabold text-xs sm:text-sm leading-snug">
                          {qa.exam}
                        </h3>
                        <p className="text-[11px] font-bold text-[#15803D] dark:text-emerald-400 leading-snug">
                          {qa.ageLimit}
                        </p>
                        <p className={`text-[11px] ${mutedText}`}>{qa.qualification}</p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-200/70 dark:border-slate-800">
                        <a
                          href={qa.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 bg-[#15803D] hover:bg-emerald-700 text-white font-bold py-1 px-2.5 rounded-lg text-[11px] transition"
                        >
                          {copy.quickApplyBtn}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        {targetVertical && (
                          <button
                            type="button"
                            onClick={() => openVerticalPopup(targetVertical)}
                            className="text-[11px] font-extrabold text-[#1E3A8A] dark:text-blue-400 hover:underline cursor-pointer"
                          >
                            {copy.syllabusBtn} →
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
              {visibleNotifications.map((item) => {
                const isOpen = expandedNotifId === item.id;
                return (
                  <div key={item.id} className="px-6 py-4 text-left transition-colors hover:bg-amber-500/[0.04]">
                    <button
                      type="button"
                      onClick={() => setExpandedNotifId(isOpen ? null : item.id)}
                      className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer text-left"
                    >
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 sm:mt-0 ${item.pinColor}`} />
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border shrink-0 ${item.tagStyle}`}
                        >
                          {item.tag}
                        </span>
                        <span className="font-bold text-sm leading-snug">{item.title}</span>
                        {item.isNew && (
                          <span className="px-2 py-0.5 rounded bg-[#B45309] text-white text-[10px] font-extrabold uppercase shrink-0">
                            New
                          </span>
                        )}
                      </div>

                      <span className={`text-xs flex items-center gap-1.5 shrink-0 ${mutedText}`}>
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                    </button>

                    {isOpen && (
                      <div className={`mt-3 ml-5 p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${insetSurface}`}>
                        <p className={`text-xs leading-relaxed ${mutedText}`}>{item.summary}</p>
                        <button
                          type="button"
                          onClick={() => openAuth('login')}
                          className="shrink-0 bg-[#1E3A8A] hover:bg-blue-800 text-white font-bold px-3.5 py-1.5 rounded-lg text-xs cursor-pointer"
                        >
                          {copy.readInPortal}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. TEST SERIES & PRACTICE MORE */}
        <section id="practice" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-20">
          <div className={`rounded-3xl border overflow-hidden ${cardSurface}`}>
            <div
              className={`px-6 sm:px-8 py-5 border-b flex flex-wrap items-center justify-between gap-4 ${
                isDark
                  ? 'bg-gradient-to-r from-blue-950/60 via-[#171A21] to-emerald-950/50 border-slate-800'
                  : 'bg-gradient-to-r from-blue-50 via-white to-emerald-50 border-slate-200/80'
              }`}
            >
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-2xl bg-[#1E3A8A] text-white flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                    {copy.testEyebrow}
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold">{copy.testTitle}</h2>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-[#15803D]/15 text-[#15803D] dark:text-emerald-300 border border-[#15803D]/30">
                  {copy.scoreLabel}: {correctCount} / {PRACTICE_QUESTIONS.length}
                </span>
                {Object.keys(selectedAnswers).length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAnswers({});
                      setCurrentQIndex(0);
                    }}
                    className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl border cursor-pointer ${insetSurface}`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> {copy.resetLabel}
                  </button>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6 text-left">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {PRACTICE_QUESTIONS.map((q, idx) => {
                    const answered = selectedAnswers[q.id];
                    const isRight = answered === q.answer;
                    const active = idx === currentQIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentQIndex(idx)}
                        className={`px-3.5 py-1.5 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                          active
                            ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                            : answered
                              ? isRight
                                ? 'bg-[#15803D]/15 border-[#15803D]/40 text-[#15803D] dark:text-emerald-300'
                                : 'bg-rose-600/15 border-rose-500/40 text-rose-700 dark:text-rose-300'
                              : insetSurface
                        }`}
                      >
                        Q{idx + 1} • {q.subject}
                      </button>
                    );
                  })}
                </div>

                <span className="text-xs font-bold text-[#B45309] dark:text-amber-400">
                  {currentQuestion.examTag}
                </span>
              </div>

              <div className="space-y-4">
                <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                  Q{currentQIndex + 1}. {currentQuestion.question}
                </h3>

                <div className="grid sm:grid-cols-2 gap-3">
                  {currentQuestion.options.map((opt, i) => {
                    const letter = ['A', 'B', 'C', 'D'][i];
                    const isPicked = chosenOption === opt;
                    const isCorrect = opt === currentQuestion.answer;

                    let optionStyle = `${insetSurface} hover:border-[#1E3A8A]`;
                    if (chosenOption) {
                      if (isCorrect) {
                        optionStyle =
                          'bg-[#15803D]/15 border-[#15803D] text-emerald-950 dark:text-emerald-200';
                      } else if (isPicked) {
                        optionStyle =
                          'bg-rose-600/15 border-rose-500 text-rose-950 dark:text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [currentQuestion.id]: opt,
                          }))
                        }
                        className={`p-3.5 rounded-2xl border-2 text-left text-xs sm:text-sm font-bold flex items-center gap-3 transition cursor-pointer ${optionStyle}`}
                      >
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                            chosenOption && isCorrect
                              ? 'bg-[#15803D] text-white'
                              : chosenOption && isPicked
                                ? 'bg-rose-600 text-white'
                                : 'bg-[#1E3A8A]/12 text-[#1E3A8A] dark:text-blue-300'
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {chosenOption && (
                  <div
                    className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      chosenOption === currentQuestion.answer
                        ? 'bg-[#15803D]/10 border-[#15803D]/40'
                        : 'bg-amber-500/10 border-amber-500/40'
                    }`}
                  >
                    <p className="text-xs sm:text-sm leading-relaxed">
                      <strong className="font-extrabold">
                        {chosenOption === currentQuestion.answer
                          ? 'Correct! '
                          : `Correct Answer: ${currentQuestion.answer} — `}
                      </strong>
                      {currentQuestion.explanation}
                    </p>

                    {currentQIndex < PRACTICE_QUESTIONS.length - 1 && (
                      <button
                        type="button"
                        onClick={() => setCurrentQIndex((i) => i + 1)}
                        className="shrink-0 bg-[#1E3A8A] hover:bg-blue-800 text-white font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
                      >
                        Next Question →
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div
                className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDark
                    ? 'bg-gradient-to-r from-blue-950/50 via-[#12151B] to-amber-950/35 border-blue-500/30'
                    : 'bg-gradient-to-r from-blue-50/80 via-[#FAF8F3] to-amber-50/80 border-blue-200/80'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#B45309] text-white flex items-center justify-center shrink-0">
                    <CheckSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm">{copy.practiceMoreTitle}</h3>
                    <p className={`text-xs ${mutedText}`}>{copy.practiceMoreSub}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openAuth('login')}
                    className={`inline-flex items-center gap-1.5 font-bold px-3.5 py-2 rounded-xl text-xs border transition cursor-pointer ${
                      isDark
                        ? 'border-blue-500/40 text-blue-300 hover:bg-blue-950/60'
                        : 'border-[#1E3A8A]/25 text-[#1E3A8A] bg-white hover:bg-blue-50'
                    }`}
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    {copy.login}
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuth('register')}
                    className="inline-flex items-center gap-1.5 bg-[#15803D] hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-xs transition cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    {copy.practiceMoreBtn}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* EXPANDED & ANIMATED 2-LEVEL EXAM DOSSIER MODAL */}
      {modalVertical && (
        <div
          className="backdrop-fade fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={closeVerticalPopup}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`modal-pop w-full max-w-4xl rounded-3xl border overflow-hidden shadow-2xl max-h-[92vh] flex flex-col text-left ${
              isDark
                ? 'bg-[#171A21] border-slate-700 text-slate-100'
                : 'bg-white border-slate-200 text-[#0F172A]'
            }`}
          >
            {/* Modal Top Accent Bar */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[#D97706] via-[#1E3A8A] to-[#15803D] shrink-0"
            />

            {/* Header */}
            <div
              className={`px-6 sm:px-8 py-5 border-b flex items-start justify-between gap-4 shrink-0 ${
                isDark
                  ? 'bg-gradient-to-r from-blue-950/60 via-[#171A21] to-emerald-950/45 border-slate-800'
                  : 'bg-gradient-to-r from-blue-50/90 via-white to-emerald-50/80 border-slate-200/80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 mt-0.5 ${modalVertical.accent}`}>
                  <ModalIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400">
                    {modalVertical.vertical}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                    {modalVertical.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={closeVerticalPopup}
                aria-label="Close Exam Modal"
                className="p-2.5 rounded-xl bg-slate-500/10 hover:bg-slate-500/20 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              {!modalExam ? (
                /* LEVEL 1: COMMISSION OVERVIEW + ANIMATED EXAM CARDS */
                <>
                  <div
                    style={{ animationDelay: '0.03s' }}
                    className={`dossier-item p-5 rounded-2xl border space-y-3 ${insetSurface}`}
                  >
                    <p className="text-xs sm:text-sm leading-relaxed">{modalVertical.about}</p>
                    <div className="pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#1E3A8A] dark:text-blue-400">
                        General Eligibility:{' '}
                        <span className="font-semibold opacity-90">{modalVertical.eligibility}</span>
                      </span>
                      <a
                        href={modalVertical.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-extrabold text-[#15803D] dark:text-emerald-400 hover:underline shrink-0"
                      >
                        Official Commission Portal <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-400">
                        Examinations Covered Under {modalVertical.tab} ({modalVertical.examDetails.length})
                      </p>
                      <span className={`text-[11px] font-semibold ${mutedText}`}>
                        Select any exam card below for full point-wise guide
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {modalVertical.examDetails.map((examObj, index) => (
                        <button
                          key={examObj.id}
                          type="button"
                          onClick={() => selectSpecificExam(examObj)}
                          style={{ animationDelay: `${0.06 + index * 0.05}s` }}
                          className={`dossier-item group p-5 rounded-2xl border-2 text-left flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer ${
                            isDark
                              ? 'bg-[#12151B] border-slate-800 hover:border-emerald-500/60'
                              : 'bg-[#FAF8F3] border-slate-200/90 hover:border-[#1E3A8A]'
                          }`}
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg bg-[#1E3A8A] text-white">
                                Exam 0{index + 1}
                              </span>
                              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-md bg-[#15803D]/12 text-[#15803D] dark:text-emerald-300">
                                {examObj.stageSteps.length} Stages
                              </span>
                            </div>

                            <h4 className="font-extrabold text-base leading-snug">{examObj.name}</h4>

                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${cardSurface}`}>
                                {examObj.quickHighlights.education}
                              </span>
                              <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${cardSurface}`}>
                                {examObj.quickHighlights.age}
                              </span>
                            </div>
                          </div>

                          <div className="pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs font-extrabold text-[#1E3A8A] dark:text-blue-400">
                            <span>View Qualification, Stages &amp; Syllabus</span>
                            <ChevronRight className="w-4 h-4 text-[#15803D] dark:text-emerald-400 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* LEVEL 2: CLEAN POINT-WISE EXAM DOSSIER WITH STAGGERED ENTRANCE */
                <div key={modalExam.id} className="space-y-5">
                  {/* Navigation Breadcrumb + Quick Sibling Switcher */}
                  <div className="dossier-item flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setModalExam(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E3A8A] dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      All {modalVertical.tab} Exams
                    </button>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {modalVertical.examDetails.map((sibling, sIdx) => (
                        <button
                          key={sibling.id}
                          type="button"
                          onClick={() => selectSpecificExam(sibling)}
                          className={`px-3 py-1 rounded-lg text-[11px] font-extrabold border transition-all duration-200 cursor-pointer ${
                            sibling.id === modalExam.id
                              ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white shadow-2xs'
                              : `${insetSurface} hover:border-[#1E3A8A]`
                          }`}
                        >
                          0{sIdx + 1}. {sibling.shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Exam Header Card + 3 At-a-Glance Metric Pills */}
                  <div
                    style={{ animationDelay: '0.04s' }}
                    className={`dossier-item p-5 sm:p-6 rounded-2xl border space-y-4 ${insetSurface}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#B45309] text-white">
                        Verified Exam Dossier
                      </span>
                      <span className="text-xs font-bold text-[#15803D] dark:text-emerald-400">
                        {modalExam.conductingBody}
                      </span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-extrabold leading-snug">
                      {modalExam.name}
                    </h4>

                    <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                      {modalExam.overview}
                    </p>

                    {/* 3 Clean Snapshot Pills */}
                    <div className="grid sm:grid-cols-3 gap-2.5 pt-1">
                      <div className={`p-3 rounded-xl border transition-transform duration-200 hover:-translate-y-0.5 ${cardSurface}`}>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-400 block">
                          Qualification
                        </span>
                        <span className="text-xs font-extrabold mt-0.5 block">
                          {modalExam.quickHighlights.education}
                        </span>
                      </div>
                      <div className={`p-3 rounded-xl border transition-transform duration-200 hover:-translate-y-0.5 ${cardSurface}`}>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400 block">
                          Age Window
                        </span>
                        <span className="text-xs font-extrabold mt-0.5 block">
                          {modalExam.quickHighlights.age}
                        </span>
                      </div>
                      <div className={`p-3 rounded-xl border transition-transform duration-200 hover:-translate-y-0.5 ${cardSurface}`}>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400 block">
                          Key Rule
                        </span>
                        <span className="text-xs font-extrabold mt-0.5 block">
                          {modalExam.quickHighlights.attempts}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Section Filter Tabs (All / Qualification / Selection Stages / Syllabus) */}
                  <div
                    style={{ animationDelay: '0.08s' }}
                    className={`dossier-item flex flex-wrap p-1.5 rounded-xl border text-xs font-extrabold gap-1 ${insetSurface}`}
                  >
                    {[
                      { id: 'all', label: 'Complete Point-Wise View', icon: ListChecks },
                      { id: 'qualification', label: '01. Qualification', icon: BadgeCheck },
                      { id: 'stages', label: '02. Selection Stages', icon: GitBranch },
                      { id: 'syllabus', label: '03. Core Syllabus', icon: BookOpen },
                    ].map((sec) => {
                      const SecIcon = sec.icon;
                      const isSelected = modalSectionTab === sec.id;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => setModalSectionTab(sec.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? 'bg-[#1E3A8A] text-white shadow-2xs'
                              : 'opacity-75 hover:opacity-100'
                          }`}
                        >
                          <SecIcon className="w-3.5 h-3.5" />
                          <span>{sec.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* POINT-WISE SECTION 01: QUALIFICATION & ELIGIBILITY */}
                  {(modalSectionTab === 'all' || modalSectionTab === 'qualification') && (
                    <div
                      key={`qual-${modalExam.id}-${modalSectionTab}`}
                      style={{ animationDelay: '0.06s' }}
                      className={`dossier-item p-5 rounded-2xl border-l-4 border-l-[#D97706] border space-y-3 ${cardSurface}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-amber-500/15 text-[#B45309] dark:text-amber-400 font-extrabold text-xs flex items-center justify-center">
                          01
                        </span>
                        <h5 className="font-extrabold text-sm sm:text-base">
                          Educational Qualification &amp; Age Eligibility
                        </h5>
                      </div>
                      <ul className="space-y-2.5 pl-1">
                        {modalExam.qualificationPoints.map((pt) => {
                          const [lead, ...rest] = pt.split(':');
                          return (
                            <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                              <CheckCircle2 className="w-4 h-4 text-[#B45309] dark:text-amber-400 shrink-0 mt-0.5" />
                              <span>
                                {rest.length > 0 ? (
                                  <>
                                    <strong className="font-extrabold">{lead}:</strong>
                                    {rest.join(':')}
                                  </>
                                ) : (
                                  pt
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {/* POINT-WISE SECTION 02: STEP-BY-STEP SELECTION STAGES TIMELINE */}
                  {(modalSectionTab === 'all' || modalSectionTab === 'stages') && (
                    <div
                      key={`stages-${modalExam.id}-${modalSectionTab}`}
                      style={{ animationDelay: '0.1s' }}
                      className={`dossier-item p-5 rounded-2xl border-l-4 border-l-[#1E3A8A] border space-y-3.5 ${cardSurface}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-[#1E3A8A]/12 text-[#1E3A8A] dark:text-blue-300 font-extrabold text-xs flex items-center justify-center">
                          02
                        </span>
                        <h5 className="font-extrabold text-sm sm:text-base">
                          Selection Stages &amp; Exam Pattern (Step-by-Step)
                        </h5>
                      </div>

                      <div className="space-y-3">
                        {modalExam.stageSteps.map((st, idx) => (
                          <div
                            key={st.step}
                            className={`p-3.5 rounded-xl border flex items-start gap-3 transition-transform duration-200 hover:translate-x-1 ${insetSurface}`}
                          >
                            <span className="w-6 h-6 rounded-full bg-[#1E3A8A] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <div className="space-y-1">
                              <p className="font-extrabold text-xs sm:text-sm text-[#1E3A8A] dark:text-blue-300">
                                {st.step}
                              </p>
                              <p className={`text-xs sm:text-[13px] leading-relaxed ${mutedText}`}>{st.detail}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* POINT-WISE SECTION 03: CORE SYLLABUS CHECKLIST GRID */}
                  {(modalSectionTab === 'all' || modalSectionTab === 'syllabus') && (
                    <div
                      key={`syl-${modalExam.id}-${modalSectionTab}`}
                      style={{ animationDelay: '0.14s' }}
                      className={`dossier-item p-5 rounded-2xl border-l-4 border-l-[#15803D] border space-y-3 ${cardSurface}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-[#15803D]/15 text-[#15803D] dark:text-emerald-400 font-extrabold text-xs flex items-center justify-center">
                          03
                        </span>
                        <h5 className="font-extrabold text-sm sm:text-base">
                          Core Syllabus Topics Covered
                        </h5>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {modalExam.syllabusTopics.map((topic, tIdx) => (
                          <div
                            key={topic}
                            className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] font-bold flex items-center gap-2.5 transition-transform duration-200 hover:translate-x-1 ${insetSurface}`}
                          >
                            <span className="w-5 h-5 rounded-md bg-[#15803D]/15 text-[#15803D] dark:text-emerald-400 text-[10px] font-extrabold flex items-center justify-center shrink-0">
                              {tIdx + 1}
                            </span>
                            <span className="leading-snug">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Footer Actions + Prev/Next Exam Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <a
                        href={modalExam.officialSite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E3A8A] dark:text-blue-400 hover:underline"
                      >
                        Official Portal <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <div className="flex items-center gap-1 ml-2">
                        <button
                          type="button"
                          disabled={currentModalExamIdx <= 0}
                          onClick={() =>
                            selectSpecificExam(modalVertical.examDetails[currentModalExamIdx - 1])
                          }
                          className={`inline-flex items-center gap-0.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold disabled:opacity-40 cursor-pointer ${insetSurface}`}
                        >
                          <ChevronLeft className="w-3 h-3" /> {copy.prevBtn}
                        </button>
                        <button
                          type="button"
                          disabled={currentModalExamIdx >= modalVertical.examDetails.length - 1}
                          onClick={() =>
                            selectSpecificExam(modalVertical.examDetails[currentModalExamIdx + 1])
                          }
                          className={`inline-flex items-center gap-0.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold disabled:opacity-40 cursor-pointer ${insetSurface}`}
                        >
                          {copy.nextBtn} <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={closeVerticalPopup}
                        className={`px-4 py-2 rounded-xl border text-xs font-extrabold cursor-pointer ${insetSurface}`}
                      >
                        Close
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          closeVerticalPopup();
                          openAuth('register');
                        }}
                        className="inline-flex items-center gap-1.5 bg-[#15803D] hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-extrabold shadow-xs cursor-pointer"
                      >
                        Start {modalVertical.tab} Prep
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MULTI-COLUMN FOOTER */}
      <footer
        className={`border-t ${
          isDark
            ? 'bg-[#14171D] border-slate-800 text-slate-300'
            : 'bg-[#F2EFE8] border-slate-200/90 text-slate-800'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#1E3A8A] via-[#15803D] to-[#D97706] flex items-center justify-center text-white">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base">{t?.brand || copy.brand}</span>
            </div>
            <p className={`text-xs leading-relaxed ${mutedText}`}>{copy.footerDesc}</p>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400 mb-3">
              {copy.footerCol1}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:underline">{copy.nav.about}</a></li>
              <li><a href="#exams" className="hover:underline">{copy.nav.courses}</a></li>
              <li><a href="#library" className="hover:underline">{copy.nav.library}</a></li>
              <li><a href="#notifications" className="hover:underline">{copy.nav.notifications}</a></li>
              <li><a href="#practice" className="hover:underline">{copy.nav.testSeries}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#15803D] dark:text-emerald-400 mb-3">
              {copy.footerCol2}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setRole?.('STUDENT');
                    openAuth('login');
                  }}
                  className="hover:underline cursor-pointer"
                >
                  Student Dashboard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setRole?.('TEACHER');
                    openAuth('login');
                  }}
                  className="hover:underline cursor-pointer"
                >
                  Teacher Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setRole?.('ADMIN');
                    openAuth('login');
                  }}
                  className="hover:underline cursor-pointer"
                >
                  Admin Monitor
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#B45309] dark:text-amber-400 mb-3">
              {copy.footerCol3}
            </h4>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#15803D] dark:text-emerald-400" /> support@edubharat.in
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#15803D] dark:text-emerald-400" /> 1800-120-4589 (Toll Free)
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#15803D] dark:text-emerald-400" /> Maharashtra, India
            </p>
          </div>
        </div>

        <div
          className={`border-t py-4 px-4 sm:px-6 text-center text-xs ${
            isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200/80 text-slate-600'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[#15803D] dark:text-emerald-400" />
            © 2026 {t?.brand || copy.brand} • {copy.footerRights}
          </span>
        </div>
      </footer>
    </div>
  );
}