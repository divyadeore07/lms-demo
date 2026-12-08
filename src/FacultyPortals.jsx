import React, { useState, useEffect } from 'react';
import {
  Video,
  Bell,
  Link2,
  Plus,
  Trash2,
  Shield,
  Users,
  Activity,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  ClipboardList,
  UploadCloud,
  Award,
  IndianRupee,
  Image as ImageIcon,
  FileText,
  Megaphone,
  Printer,
  GraduationCap,
  Layers,
  Check,
  Globe,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  LogOut,
  UserCheck,
  Filter,
} from 'lucide-react';
import BatchAttendancePanel from './BatchAttendancePanel';

// Exact Exam Tracks matching the Student Registration Form
const REGISTRATION_EXAM_TRACKS = [
  'All Exams',
  'UPSC Civil Services',
  'MPSC Rajyaseva & Combine',
  'SSC CGL & CHSL',
  'IBPS / SBI Banking',
  'RRB Railways',
  'NDA / CDS Defence',
  'CTET / MAHA-TET / UGC NET',
];

const INITIAL_REGISTERED_STUDENTS = [
  {
    id: 'STU-2026-1042',
    name: 'Aarav Sharma',
    selectedExam: 'All Exams',
    enrolledCourses: [
      'Indian Constitution & Polity Foundation',
      'MPSC Rajyaseva & Polity Paid Masterclass',
      'Quantitative Aptitude Speed Track',
    ],
    attendancePct: 92,
    watchTimePct: 88,
    status: 'Present',
  },
  {
    id: 'STU-2026-1089',
    name: 'Sneha Deshmukh',
    selectedExam: 'MPSC Rajyaseva & Combine',
    enrolledCourses: [
      'Maharashtra Geography & Balbharati Core',
      'MPSC Rajyaseva & Polity Paid Masterclass',
    ],
    attendancePct: 95,
    watchTimePct: 91,
    status: 'Present',
  },
  {
    id: 'STU-2026-1104',
    name: 'Rohan Kulkarni',
    selectedExam: 'UPSC Civil Services',
    enrolledCourses: [
      'Indian Constitution & Polity Foundation',
      'NCERT Class 6–12 Economy & Governance',
    ],
    attendancePct: 86,
    watchTimePct: 81,
    status: 'Present',
  },
  {
    id: 'STU-2026-1127',
    name: 'Priya Nair',
    selectedExam: 'All Exams',
    enrolledCourses: [
      'Indian Constitution & Polity Foundation',
      'IBPS PO & SBI Clerk Reasoning Drill',
      'RRB General Science Foundation',
    ],
    attendancePct: 89,
    watchTimePct: 84,
    status: 'Present',
  },
  {
    id: 'STU-2026-1153',
    name: 'Vikramaditya Patil',
    selectedExam: 'MPSC Rajyaseva & Combine',
    enrolledCourses: [
      'Maharashtra Geography & Balbharati Core',
      'Marathi & English Grammar Mastery',
    ],
    attendancePct: 78,
    watchTimePct: 74,
    status: 'Absent',
  },
  {
    id: 'STU-2026-1190',
    name: 'Ananya Joshi',
    selectedExam: 'SSC CGL & CHSL',
    enrolledCourses: [
      'Quantitative Aptitude Speed Track',
      'SSC Tier-I & II General Awareness',
    ],
    attendancePct: 91,
    watchTimePct: 87,
    status: 'Present',
  },
  {
    id: 'STU-2026-1215',
    name: 'Siddharth Jadhav',
    selectedExam: 'IBPS / SBI Banking',
    enrolledCourses: [
      'IBPS PO & SBI Clerk Reasoning Drill',
      'Banking & RBI Monetary Awareness',
    ],
    attendancePct: 84,
    watchTimePct: 79,
    status: 'Present',
  },
  {
    id: 'STU-2026-1248',
    name: 'Meera Gokhale',
    selectedExam: 'All Exams',
    enrolledCourses: [
      'Indian Constitution & Polity Foundation',
      'Maharashtra Geography & Balbharati Core',
      'CTET Child Development & Pedagogy',
    ],
    attendancePct: 96,
    watchTimePct: 93,
    status: 'Present',
  },
  {
    id: 'STU-2026-1276',
    name: 'Aditya Sawant',
    selectedExam: 'RRB Railways',
    enrolledCourses: ['RRB General Science Foundation'],
    attendancePct: 75,
    watchTimePct: 70,
    status: 'Absent',
  },
  {
    id: 'STU-2026-1302',
    name: 'Kavita Chavan',
    selectedExam: 'NDA / CDS Defence',
    enrolledCourses: ['NDA & CDS Mathematics + GAT'],
    attendancePct: 88,
    watchTimePct: 85,
    status: 'Present',
  },
  {
    id: 'STU-2026-1339',
    name: 'Pratiksha Shinde',
    selectedExam: 'CTET / MAHA-TET / UGC NET',
    enrolledCourses: ['CTET Child Development & Pedagogy'],
    attendancePct: 90,
    watchTimePct: 86,
    status: 'Present',
  },
];

const UI_COPY = {
  en: {
    brandSub: 'Central & Maharashtra Exam Portal',
    badge: 'FACULTY ACADEMIC STUDIO',
    welcome: 'Faculty Desk',
    subtitle:
      'Manage batch lectures, NCERT & Balbharati references, assessments, student rosters, and verified credentials synced to the Student Dashboard.',
    logout: 'Logout',
    tabs: {
      lectures: 'Course Videos',
      content: 'Library & Notes',
      testSeries: 'Test Series',
      attendance: 'Batches & Roster',
      certificates: 'Certificates',
      alerts: 'Live Alerts',
    },
    uploadVideoHeading: 'Publish Video Lecture',
    targetBatch: 'Target Exam Batch',
    accessType: 'Course Access & Fee',
    freeLabel: 'Free (Open)',
    paidLabel: 'Paid Track',
    feeLabel: 'Course Fee (₹ INR)',
    lecTitle: 'Lecture Title',
    subject: 'Subject',
    duration: 'Duration',
    streamUrl: 'YouTube / Stream Link',
    localVideo: 'Or Upload Video File (.mp4 / .webm)',
    publishBtn: 'Publish to Student Portal',
    publishedHeading: 'Published Syllabus Modules',
    publishedSub: 'Live on Student Study Desk',
    booksHeading: 'Upload Books, Notes & Civic Guides',
    materialType: 'Material Category',
    fileUploadLabel: 'Upload File (PDF, Book, PNG/JPG)',
    officialUrlLabel: 'Or Official E-Book / Portal Link',
    publishMaterialBtn: 'Publish to Digital Library',
    repoHeading: 'Library & Study Repository',
    testHeading: 'Create Test Series & Question Bank',
    testTitlePlaceholder: 'Test Series Title (e.g., MPSC Polity Mock #01)',
    addMcqHeading: 'Add MCQ to Question Bank & Draft',
    saveMcqBtn: '+ Add to Q-Bank & Draft',
    publishTestBtn: 'Publish Test Series Live',
    certHeading: 'Issue or Upload Credential',
    studentName: 'Student Full Name',
    learnerId: 'Learner ID',
    completedCourse: 'Completed Paid Course',
    certFileLabel: 'Optional: Upload Signed Certificate (PDF / Image)',
    issueCertBtn: 'Issue Verified Certificate',
    issuedCertHeading: 'Issued Course Certificates',
    batchStrengthHeading: 'Batch-Wise Enrollment, Courses & Attendance',
  },
  mr: {
    brandSub: 'केंद्रीय व महाराष्ट्र परीक्षा पोर्टल',
    badge: 'एज्युभारत प्राध्यापक कक्ष',
    welcome: 'प्राध्यापक अभ्यास कक्ष',
    subtitle:
      'बॅचनुसार व्हिडिओ लेक्चर्स, NCERT आणि बालभारती पुस्तके, चाचण्या, विद्यार्थी हजेरी आणि प्रमाणपत्रे व्यवस्थापित करा.',
    logout: 'बाहेर पडा (Logout)',
    tabs: {
      lectures: 'कोर्स व्हिडिओ',
      content: 'ग्रंथालय व नोट्स',
      testSeries: 'टेस्ट सिरीज',
      attendance: 'बॅच व हजेरी',
      certificates: 'प्रमाणपत्रे',
      alerts: 'लाईव्ह सूचना',
    },
    uploadVideoHeading: 'नवीन व्हिडिओ लेक्चर प्रकाशित करा',
    targetBatch: 'परीक्षा बॅच निवडा (UPSC / MPSC / SSC)',
    accessType: 'कोर्स प्रकार (मोफत / सशुल्क)',
    freeLabel: 'मोफत (Free)',
    paidLabel: 'सशुल्क (Paid)',
    feeLabel: 'कोर्स शुल्क (₹ रुपये)',
    lecTitle: 'लेक्चरचे शीर्षक',
    subject: 'विषय',
    duration: 'कालावधी',
    streamUrl: 'YouTube / व्हिडिओ लिंक',
    localVideo: 'किंवा व्हिडिओ फाईल अपलोड करा (.mp4)',
    publishBtn: 'स्टुडंट पोर्टलवर प्रकाशित करा',
    publishedHeading: 'प्रकाशित अभ्यासक्रम मॉड्यूल्स',
    publishedSub: 'विद्यार्थी पोर्टलशी थेट जोडलेले लेक्चर्स',
    booksHeading: 'पुस्तके, नोट्स आणि मार्गदर्शक अपलोड करा',
    materialType: 'साहित्याचा प्रकार',
    fileUploadLabel: 'फाईल अपलोड करा (PDF, पुस्तक, फोटो)',
    officialUrlLabel: 'किंवा अधिकृत ई-बुक लिंक पेस्ट करा',
    publishMaterialBtn: 'विद्यार्थी ग्रंथालयात प्रकाशित करा',
    repoHeading: 'अपलोड केलेली पुस्तके आणि अभ्यास साहित्य',
    testHeading: 'टेस्ट सिरीज आणि प्रश्नपेढी तयार करा',
    testTitlePlaceholder: 'टेस्ट सिरीजचे नाव (उदा. MPSC राज्यशास्त्र सराव चाचणी #०१)',
    addMcqHeading: 'प्रश्नपेढी व ड्राफ्टमध्ये प्रश्न जोडा',
    saveMcqBtn: '+ प्रश्नपेढीत जतन करा',
    publishTestBtn: 'टेस्ट सिरीज लाईव्ह प्रकाशित करा',
    certHeading: 'कोर्स प्रमाणपत्र तयार किंवा अपलोड करा',
    studentName: 'विद्यार्थ्याचे पूर्ण नाव',
    learnerId: 'विद्यार्थी आयडी',
    completedCourse: 'पूर्ण केलेला सशुल्क कोर्स',
    certFileLabel: 'ऐच्छिक: स्वाक्षरी केलेले प्रमाणपत्र अपलोड करा',
    issueCertBtn: 'प्रमाणपत्र जारी करा',
    issuedCertHeading: 'जारी केलेली कोर्स प्रमाणपत्रे',
    batchStrengthHeading: 'बॅचनिहाय विद्यार्थी संख्या, कोर्सेस आणि हजेरी',
  },
};

const FONT_STYLE_BLOCK = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .edubharat-bilingual-font {
    font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', system-ui, -apple-system, sans-serif;
    font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  }
  @keyframes studioFadeUp {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .studio-enter {
    animation: studioFadeUp 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
`;

export function TeacherDashboard({
  alerts = [],
  darkMode: externalDarkMode,
  toggleDarkMode,
  lectures = [],
  setAlerts,
  setLectures,
  sharedLinks = [],
  setSharedLinks,
  mockQuestions = [],
  setMockQuestions,
  adminTestSeries = [],
  setAdminTestSeries,
  certificates = [],
  setCertificates,
  registeredStudents = [],
  userName = 'Prof. Kulkarni',
  lang = 'en',
  setLang,
  onLogout,
}) {
  const [internalDarkMode, setInternalDarkMode] = useState(
    Boolean(externalDarkMode)
  );
  const [localLang, setLocalLang] = useState(lang);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showAlertsPopover, setShowAlertsPopover] = useState(false);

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

  const handleLogoutClick = () => {
    if (typeof onLogout === 'function') {
      onLogout();
    } else {
      window.location.hash = '';
      window.location.reload();
    }
  };

  const t = UI_COPY[activeLang === 'mr' ? 'mr' : 'en'];

  const [activeTab, setActiveTab] = useState('lectures');
  const [statusBanner, setStatusBanner] = useState('');

  // 1. Lecture / Video Upload Form State
  const [lecTitle, setLecTitle] = useState('');
  const [lecBatch, setLecBatch] = useState('MPSC Rajyaseva & Combine');
  const [lecSubject, setLecSubject] = useState('Indian Polity');
  const [lecDuration, setLecDuration] = useState('45 min');
  const [lecUrl, setLecUrl] = useState('');
  const [uploadedVideoName, setUploadedVideoName] = useState('');
  const [isPaidCourse, setIsPaidCourse] = useState(false);
  const [coursePrice, setCoursePrice] = useState(499);

  // 2. Books, Notes, Images & Public Awareness Upload State
  const [resourceCategory, setResourceCategory] = useState('Book / PDF');
  const [resourceTitle, setResourceTitle] = useState('');
  const [resourceBatch, setResourceBatch] = useState('MPSC Rajyaseva & Combine');
  const [resourceSubject, setResourceSubject] = useState('Indian Polity & NCERT');
  const [resourceUrl, setResourceUrl] = useState('');
  const [resourceFileName, setResourceFileName] = useState('');
  const [isFileUpload, setIsFileUpload] = useState(false);

  // 3. Test Series & Question Bank State
  const [tsTitle, setTsTitle] = useState('');
  const [tsBatch, setTsBatch] = useState('UPSC Civil Services');
  const [tsDuration, setTsDuration] = useState(15);
  const [tsDesc, setTsDesc] = useState('');
  const [tsDraftQuestions, setTsDraftQuestions] = useState([]);

  const [qSubject, setQSubject] = useState('Indian Polity');
  const [qText, setQText] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctOpt, setCorrectOpt] = useState('A');

  // 4. Certificate Generation & Upload State
  const [certStudentName, setCertStudentName] = useState('Aarav Sharma');
  const [certStudentId, setCertStudentId] = useState('STU-2026-1042');
  const [certCourseName, setCertCourseName] = useState(
    'MPSC Rajyaseva & Polity Paid Masterclass'
  );
  const [certBatch, setCertBatch] = useState('MPSC Rajyaseva & Combine');
  const [certFileName, setCertFileName] = useState('');
  const [certFileDataUrl, setCertFileDataUrl] = useState('');
  const [localCertificates, setLocalCertificates] = useState([
    {
      id: 'CERT-IN-9042',
      studentName: 'Aarav Sharma',
      studentId: 'STU-2026-1042',
      course: 'Indian Constitution & Polity Paid Track',
      batch: 'UPSC Civil Services',
      issuedBy: userName,
      date: '08 Dec 2026',
      mode: 'Auto-Generated (90% Verified)',
      fileUrl: '',
    },
  ]);

  // 5. Alert Form State
  const [alertTitle, setAlertTitle] = useState('');
  const [alertTime, setAlertTime] = useState('Tomorrow • 5:00 PM');

  // 6. Batch Strength & Student Organizer State
  const [selectedBatchFilter, setSelectedBatchFilter] = useState('All Exams');
  const [studentsRoster, setStudentsRoster] = useState(() =>
    registeredStudents.length > 0
      ? registeredStudents
      : INITIAL_REGISTERED_STUDENTS
  );
  const [newStuName, setNewStuName] = useState('');
  const [newStuExam, setNewStuExam] = useState('All Exams');
  const [newStuCourse, setNewStuCourse] = useState(
    'Indian Constitution & Polity Foundation'
  );

  const getStudentsForBatch = (batchName) => {
    if (batchName === 'All Exams') {
      return studentsRoster;
    }
    return studentsRoster.filter(
      (stu) =>
        stu.selectedExam === 'All Exams' || stu.selectedExam === batchName
    );
  };

  const visibleBatchStudents = getStudentsForBatch(selectedBatchFilter);

  const handleToggleStudentStatus = (stuId) => {
    setStudentsRoster((prev) =>
      prev.map((s) =>
        s.id === stuId
          ? { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' }
          : s
      )
    );
  };

  const handleReassignStudentBatch = (stuId, nextExam) => {
    setStudentsRoster((prev) =>
      prev.map((s) => (s.id === stuId ? { ...s, selectedExam: nextExam } : s))
    );
    notifyFaculty(`Updated student registration track to "${nextExam}".`);
  };

  const handleEnrollStudentQuick = (e) => {
    e.preventDefault();
    if (!newStuName.trim()) return;
    const created = {
      id: `STU-2026-${Math.floor(1400 + Math.random() * 8500)}`,
      name: newStuName.trim(),
      selectedExam: newStuExam,
      enrolledCourses: [
        newStuCourse.trim() || 'Indian Constitution & Polity Foundation',
      ],
      attendancePct: 100,
      watchTimePct: 0,
      status: 'Present',
    };
    setStudentsRoster((prev) => [created, ...prev]);
    setNewStuName('');
    notifyFaculty(
      `Added ${created.name} (${created.selectedExam}) to batch roster.`
    );
  };

  const issuedCertificates =
    certificates.length > 0 ? certificates : localCertificates;

  const notifyFaculty = (msg) => {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(''), 4000);
  };

  // Explicit theme-bound surfaces (prevents OS dark-mode borders from bleeding into Light Mode)
  const pageBg = isDark
    ? 'bg-[#101216] text-slate-100'
    : 'bg-[#FAF8F3] text-[#0F172A]';

  const cardSurface = isDark
    ? 'bg-[#171A21] border-slate-800 text-slate-100'
    : 'bg-white border-slate-200/90 text-[#0F172A] shadow-xs';

  const insetSurface = isDark
    ? 'bg-[#12151B] border-slate-800 text-slate-200'
    : 'bg-[#F4F1EA] border-slate-200/80 text-[#0F172A]';

  const inputSurface = isDark
    ? 'bg-[#12151B] border-slate-700 text-slate-100 focus:border-blue-500'
    : 'bg-white border-slate-300/90 text-[#0F172A] focus:border-[#1E3A8A]';

  const dividerBorder = isDark ? 'border-slate-800' : 'border-slate-200/80';

  const badgePillSurface = isDark
    ? 'bg-slate-800 border-slate-700 text-slate-300'
    : 'bg-[#F4F1EA] border-slate-200/80 text-slate-700';

  const mutedText = isDark ? 'text-slate-400' : 'text-slate-600';

  const handleVideoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setLecUrl(blobUrl);
    setUploadedVideoName(file.name);
    if (!lecTitle.trim()) {
      setLecTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleAddLecture = (e) => {
    e.preventDefault();
    if (!lecTitle.trim() || !setLectures) return;
    const cleanTitle = lecTitle.trim();
    setLectures((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: cleanTitle,
        batch: lecBatch,
        category: `${lecBatch} • ${lecSubject}`,
        subject: lecSubject,
        instructor: userName,
        duration: lecDuration,
        videoUrl:
          lecUrl.trim() || 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        fileName: uploadedVideoName || '',
        progress: 0,
        isPaid: isPaidCourse,
        price: isPaidCourse ? Number(coursePrice) || 499 : 0,
      },
    ]);
    setLecTitle('');
    setLecUrl('');
    setUploadedVideoName('');
    notifyFaculty(
      `Published "${cleanTitle}" (${
        isPaidCourse ? `Paid ₹${coursePrice}` : 'Free'
      }) for ${lecBatch}.`
    );
  };

  const handleResourceFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setResourceFileName(file.name);
    setIsFileUpload(true);
    if (!resourceTitle.trim()) {
      setResourceTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setResourceUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddResource = (e) => {
    e.preventDefault();
    if (!resourceTitle.trim() || !resourceUrl.trim() || !setSharedLinks) return;
    const cleanRes = resourceTitle.trim();
    setSharedLinks((prev) => [
      {
        id: Date.now(),
        title: cleanRes,
        url: resourceUrl.trim(),
        track: resourceBatch,
        chapterTag: `${resourceCategory} • ${resourceSubject}`,
        resourceType: resourceCategory,
        uploadedBy: userName,
        fileName: resourceFileName || '',
        isFileUpload,
      },
      ...prev,
    ]);
    setResourceTitle('');
    setResourceUrl('');
    setResourceFileName('');
    setIsFileUpload(false);
    notifyFaculty(
      `Uploaded ${resourceCategory}: "${cleanRes}" for ${resourceBatch}.`
    );
  };

  const buildQuestionObject = () => {
    const options = [
      optA.trim(),
      optB.trim(),
      optC.trim() || 'None of the above',
      optD.trim() || 'All of the above',
    ];
    const answerIndex = { A: 0, B: 1, C: 2, D: 3 }[correctOpt] ?? 0;
    return {
      id: `Q-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subject: qSubject.trim() || 'General Studies',
      batch: tsBatch,
      question: qText.trim(),
      options,
      answer: options[answerIndex],
      explanation: `Verified key: ${options[answerIndex]} (${tsBatch}).`,
      createdBy: userName,
    };
  };

  const handleAddToQuestionBank = (e) => {
    e.preventDefault();
    if (!qText.trim() || !optA.trim() || !optB.trim()) return;
    const qObj = buildQuestionObject();
    if (setMockQuestions) {
      setMockQuestions((prev) => [qObj, ...prev]);
    }
    setTsDraftQuestions((prev) => [...prev, qObj]);
    setQText('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    notifyFaculty('Saved MCQ to Faculty Question Bank & current Test Draft.');
  };

  const handlePublishFacultyTestSeries = () => {
    if (!tsTitle.trim() || tsDraftQuestions.length === 0) return;
    const newPaper = {
      id: `TS-FAC-${Date.now()}`,
      title: tsTitle.trim(),
      examTrack: tsBatch,
      durationMins: Number(tsDuration) || 15,
      description:
        tsDesc.trim() ||
        `Faculty Test Series for ${tsBatch} uploaded by ${userName}.`,
      uploadedDate: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      questions: tsDraftQuestions,
    };

    if (setAdminTestSeries) {
      setAdminTestSeries((prev) => [newPaper, ...prev]);
    }
    setTsTitle('');
    setTsDesc('');
    setTsDraftQuestions([]);
    notifyFaculty(
      `Test Series "${newPaper.title}" is now live on Student Dashboard.`
    );
  };

  const handleCertFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCertFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCertFileDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleIssueCertificate = (e) => {
    e.preventDefault();
    if (!certStudentName.trim() || !certCourseName.trim()) return;
    const newCert = {
      id: `CERT-IN-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName: certStudentName.trim(),
      studentId: certStudentId.trim() || 'STU-2026-1042',
      course: certCourseName.trim(),
      batch: certBatch,
      issuedBy: userName,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      mode: certFileDataUrl
        ? `Uploaded File (${certFileName})`
        : 'Auto-Generated Paid Credential',
      fileUrl: certFileDataUrl || '',
    };

    if (setCertificates) {
      setCertificates((prev) => [newCert, ...prev]);
    } else {
      setLocalCertificates((prev) => [newCert, ...prev]);
    }

    setCertFileName('');
    setCertFileDataUrl('');
    notifyFaculty(
      `Certificate ${newCert.id} issued to ${newCert.studentName}.`
    );
  };

  const handleAddAlert = (e) => {
    e.preventDefault();
    if (!alertTitle.trim() || !setAlerts) return;
    setAlerts((prev) => [
      {
        id: Date.now(),
        title: alertTitle.trim(),
        time: alertTime.trim() || 'Upcoming',
        host: userName,
      },
      ...prev,
    ]);
    setAlertTitle('');
    notifyFaculty('Live alert broadcasted to enrolled students.');
  };

  const workspaceSections = [
    {
      id: 'lectures',
      label: t.tabs.lectures,
      icon: Video,
      count: lectures.length,
    },
    {
      id: 'content',
      label: t.tabs.content,
      icon: BookOpen,
      count: sharedLinks.length,
    },
    {
      id: 'test-series',
      label: t.tabs.testSeries,
      icon: ClipboardList,
      count: adminTestSeries.length,
    },
    {
      id: 'attendance',
      label: t.tabs.attendance,
      icon: Users,
      count: studentsRoster.length,
    },
    {
      id: 'certificates',
      label: t.tabs.certificates,
      icon: Award,
      count: issuedCertificates.length,
    },
    {
      id: 'alerts',
      label: t.tabs.alerts,
      icon: Bell,
      count: alerts.length,
    },
  ];

  return (
    <div
      className={`edubharat-bilingual-font min-h-screen flex flex-col transition-colors duration-300 ${pageBg}`}
    >
      <style>{FONT_STYLE_BLOCK}</style>

      {/* CIVIC TRICOLOR TOP ACCENT BAR */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-[#D97706] via-[#1E3A8A] to-[#15803D]"
      />

      {/* CLEAN HOMEPAGE-MATCHED FLOATING NAVBAR */}
      <div className="fixed top-3.5 left-0 right-0 z-40 px-4 sm:px-6">
        <header
          className={`max-w-7xl mx-auto rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4 border transition-all duration-300 ${
            isDark
              ? 'bg-[#171A21]/95 backdrop-blur-md border-slate-800 shadow-xl shadow-black/30'
              : 'bg-white/95 backdrop-blur-md border-slate-200/90 shadow-md shadow-slate-900/5'
          }`}
        >
          {/* Left: EduBharat Brand */}
          <button
            type="button"
            onClick={() => setActiveTab('lectures')}
            className="flex items-center gap-2.5 shrink-0 group cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E3A8A] via-[#15803D] to-[#D97706] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="leading-none">
              <span className="font-extrabold text-base sm:text-lg tracking-tight block">
                {activeLang === 'mr' ? 'एज्युभारत (EduBharat)' : 'EduBharat'}
              </span>
              <span
                className={`text-[10px] font-semibold tracking-wide hidden sm:block ${mutedText}`}
              >
                {t.brandSub}
              </span>
            </div>
          </button>

          {/* Right: Utility Controls + Always-Visible Logout Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowAlertsPopover((prev) => !prev)}
                title="Live Alerts"
                aria-label="Notifications"
                className={`relative p-2 rounded-xl border transition cursor-pointer ${
                  isDark
                    ? 'bg-slate-900 border-slate-700 text-amber-400 hover:bg-slate-800'
                    : 'bg-amber-50/80 border-amber-200 text-[#B45309] hover:bg-amber-100/80'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span
                  className={`absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#15803D] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ${
                    isDark ? 'ring-[#171A21]' : 'ring-white'
                  } tabular-nums`}
                >
                  {alerts.length}
                </span>
              </button>

              {showAlertsPopover && (
                <div
                  className={`absolute right-0 mt-2 w-80 rounded-2xl border p-4 shadow-xl z-50 text-left ${cardSurface}`}
                >
                  <div
                    className={`flex items-center justify-between pb-2 mb-2 border-b ${dividerBorder}`}
                  >
                    <span className="font-extrabold text-xs text-[#B45309]">
                      Broadcasted Alerts ({alerts.length})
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
                        No active alerts scheduled.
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
                  ? 'bg-slate-900 border-slate-700'
                  : 'bg-slate-100 border-slate-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5 mx-1 text-[#1E3A8A] hidden sm:block" />
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                  activeLang === 'en'
                    ? 'bg-[#1E3A8A] text-white'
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
                    ? 'bg-[#15803D] text-white'
                    : `${mutedText} hover:text-[#15803D]`
                }`}
              >
                मराठी
              </button>
            </div>

            {/* Light & Dark Mode Toggle */}
            <button
              type="button"
              onClick={handleDarkToggle}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-amber-400 hover:bg-slate-800'
                  : 'bg-slate-100 border-slate-200 text-[#1E3A8A] hover:bg-blue-50'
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

            {/* Always-Visible Logout Button */}
            <button
              type="button"
              onClick={handleLogoutClick}
              title={t.logout}
              aria-label={t.logout}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                isDark
                  ? 'bg-rose-950/40 border-rose-800/70 text-rose-300 hover:bg-rose-900/60'
                  : 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
              }`}
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>{t.logout}</span>
            </button>
          </div>
        </header>
      </div>

      {/* MAIN PAGE CONTENT BELOW NAVBAR */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-24 pb-16 space-y-6 text-left">
        {/* 1. FACULTY HEADER CARD */}
        <section
          className={`rounded-3xl border px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 studio-enter ${cardSurface}`}
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-[#1E3A8A] text-white">
                {t.badge}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold border ${badgePillSurface}`}
              >
                ID: FAC-2026-0412
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-[#15803D]/12 text-[#15803D]">
                <Layers className="w-3 h-3" />
                {REGISTRATION_EXAM_TRACKS.length - 1} Exam Batches
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {t.welcome} — {userName}
            </h1>
            <p className={`text-xs max-w-2xl leading-relaxed ${mutedText}`}>
              {t.subtitle}
            </p>
          </div>

          {/* Crisp Metric Strip */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div
              className={`px-4 py-3 rounded-2xl border border-l-4 border-l-[#1E3A8A] ${insetSurface}`}
            >
              <p className={`text-[10px] font-extrabold uppercase ${mutedText}`}>
                Modules
              </p>
              <p className="text-xl font-extrabold tabular-nums mt-0.5 text-[#1E3A8A]">
                {lectures.length}
              </p>
            </div>
            <div
              className={`px-4 py-3 rounded-2xl border border-l-4 border-l-[#15803D] ${insetSurface}`}
            >
              <p className={`text-[10px] font-extrabold uppercase ${mutedText}`}>
                Students
              </p>
              <p className="text-xl font-extrabold tabular-nums mt-0.5 text-[#15803D]">
                {studentsRoster.length}
              </p>
            </div>
            <div
              className={`px-4 py-3 rounded-2xl border border-l-4 border-l-[#D97706] ${insetSurface}`}
            >
              <p className={`text-[10px] font-extrabold uppercase ${mutedText}`}>
                Issued
              </p>
              <p className="text-xl font-extrabold tabular-nums mt-0.5 text-[#B45309]">
                {issuedCertificates.length}
              </p>
            </div>
          </div>
        </section>

        {/* 2. DEDICATED WORKSPACE SECTION BAR */}
        <section
          aria-label="Faculty Workspace Navigation"
          className={`rounded-2xl border p-2 flex items-center gap-1.5 overflow-x-auto ${cardSurface}`}
        >
          {workspaceSections.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-[#1E3A8A] text-white shadow-xs'
                    : isDark
                    ? 'text-slate-300 hover:bg-slate-800/80'
                    : 'text-slate-700 hover:bg-[#F4F1EA] hover:text-[#0F172A]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-amber-300' : 'text-[#15803D]'
                  }`}
                />
                <span>{tab.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold tabular-nums ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-[#15803D]/12 text-[#15803D]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </section>

        {/* Live Toast Feedback */}
        {statusBanner && (
          <div className="px-4 py-3 rounded-2xl bg-[#15803D]/12 border border-[#15803D]/35 text-[#15803D] text-xs font-extrabold flex items-center gap-2 studio-enter">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusBanner}</span>
          </div>
        )}

        {/* 3. ACTIVE SECTION WORKSPACE */}
        <div key={activeTab} className="space-y-6 studio-enter">
          {/* 1. COURSE VIDEOS */}
          {activeTab === 'lectures' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleAddLecture}
                className={`lg:col-span-5 rounded-3xl border border-t-4 border-t-[#15803D] p-6 space-y-4 ${cardSurface}`}
              >
                <div
                  className={`flex items-center gap-2.5 border-b ${dividerBorder} pb-3.5`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#15803D]/12 text-[#15803D] flex items-center justify-center shrink-0">
                    <Video className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-base">
                      {t.uploadVideoHeading}
                    </h2>
                    <p className={`text-[11px] ${mutedText}`}>
                      Assign batch, access tier, and video source
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.targetBatch} *
                    </label>
                    <select
                      value={lecBatch}
                      onChange={(e) => setLecBatch(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none ${inputSurface}`}
                    >
                      {REGISTRATION_EXAM_TRACKS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.accessType} *
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setIsPaidCourse(false)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold transition cursor-pointer ${
                          !isPaidCourse
                            ? 'bg-[#15803D] border-[#15803D] text-white'
                            : insetSurface
                        }`}
                      >
                        {t.freeLabel}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPaidCourse(true)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold transition cursor-pointer flex items-center justify-center gap-1 ${
                          isPaidCourse
                            ? 'bg-[#D97706] border-[#D97706] text-white'
                            : insetSurface
                        }`}
                      >
                        <IndianRupee className="w-3.5 h-3.5" />
                        {t.paidLabel}
                      </button>
                    </div>
                  </div>

                  {isPaidCourse && (
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {t.feeLabel} *
                      </label>
                      <input
                        type="number"
                        min={49}
                        max={25000}
                        required
                        value={coursePrice}
                        onChange={(e) => setCoursePrice(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none ${inputSurface}`}
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.lecTitle} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Fundamental Rights (Articles 12–35)"
                      value={lecTitle}
                      onChange={(e) => setLecTitle(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {t.subject}
                      </label>
                      <input
                        type="text"
                        value={lecSubject}
                        onChange={(e) => setLecSubject(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {t.duration}
                      </label>
                      <input
                        type="text"
                        value={lecDuration}
                        onChange={(e) => setLecDuration(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.streamUrl}
                    </label>
                    <input
                      type="text"
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={lecUrl}
                      onChange={(e) => {
                        setLecUrl(e.target.value);
                        setUploadedVideoName('');
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.localVideo}
                    </label>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoFileChange}
                      className={`w-full px-3.5 py-2 rounded-xl border text-xs cursor-pointer ${inputSurface}`}
                    />
                    {uploadedVideoName && (
                      <p className="text-[11px] font-semibold text-[#15803D] mt-1">
                        Attached: {uploadedVideoName}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1E3A8A] hover:bg-blue-800 text-white font-extrabold py-3 rounded-xl text-xs cursor-pointer transition flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    {t.publishBtn}
                  </button>
                </div>
              </form>

              <div
                className={`lg:col-span-7 rounded-3xl border p-6 space-y-4 ${cardSurface}`}
              >
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b ${dividerBorder} pb-3.5`}
                >
                  <div>
                    <h2 className="font-extrabold text-base">
                      {t.publishedHeading} ({lectures.length})
                    </h2>
                    <p className={`text-[11px] ${mutedText}`}>
                      {t.publishedSub}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-extrabold tabular-nums">
                    <span className="px-2.5 py-1 rounded-lg bg-[#15803D]/12 text-[#15803D]">
                      Free: {lectures.filter((l) => !l.isPaid).length}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-[#B45309]">
                      Paid: {lectures.filter((l) => l.isPaid).length}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {lectures.map((lec, idx) => (
                    <div
                      key={lec.id}
                      className={`p-4 rounded-2xl border border-l-4 ${
                        lec.isPaid
                          ? 'border-l-[#D97706]'
                          : 'border-l-[#15803D]'
                      } flex items-start justify-between gap-3 ${insetSurface}`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#1E3A8A]/10 text-[#1E3A8A]">
                            Module {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded border ${badgePillSurface}`}
                          >
                            {lec.batch || lec.category || 'All Exams'}
                          </span>
                          {lec.isPaid ? (
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-500/20 text-[#B45309] tabular-nums">
                              PAID • ₹{lec.price || 499}
                            </span>
                          ) : (
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#15803D]/15 text-[#15803D]">
                              FREE
                            </span>
                          )}
                        </div>

                        <p className="font-extrabold text-sm">{lec.title}</p>
                        <p className={`text-[11px] ${mutedText}`}>
                          {lec.instructor || userName} • {lec.duration}
                          {lec.fileName ? ` • ${lec.fileName}` : ''}
                        </p>
                      </div>

                      {setLectures && (
                        <button
                          type="button"
                          onClick={() =>
                            setLectures((prev) =>
                              prev.filter((item) => item.id !== lec.id)
                            )
                          }
                          className="p-2 rounded-xl text-rose-600 hover:bg-rose-500/10 cursor-pointer shrink-0"
                          title="Delete Module"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. BOOKS, NOTES & PUBLIC AWARENESS */}
          {activeTab === 'content' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleAddResource}
                className={`lg:col-span-5 rounded-3xl border border-t-4 border-t-[#1E3A8A] p-6 space-y-4 ${cardSurface}`}
              >
                <div
                  className={`flex items-center gap-2.5 border-b ${dividerBorder} pb-3.5`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A] flex items-center justify-center shrink-0">
                    <UploadCloud className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-base">
                      {t.booksHeading}
                    </h2>
                    <p className={`text-[11px] ${mutedText}`}>
                      NCERT, Balbharati PDFs, diagrams &amp; awareness guides
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.materialType} *
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Book / PDF', icon: BookOpen },
                        { label: 'Subject Notes', icon: FileText },
                        { label: 'Image / Diagram', icon: ImageIcon },
                        { label: 'Public Awareness', icon: Megaphone },
                      ].map((type) => {
                        const TypeIcon = type.icon;
                        return (
                          <button
                            key={type.label}
                            type="button"
                            onClick={() => setResourceCategory(type.label)}
                            className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition ${
                              resourceCategory === type.label
                                ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                                : insetSurface
                            }`}
                          >
                            <TypeIcon className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{type.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.targetBatch} *
                    </label>
                    <select
                      value={resourceBatch}
                      onChange={(e) => setResourceBatch(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none ${inputSurface}`}
                    >
                      {REGISTRATION_EXAM_TRACKS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.lecTitle} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Balbharati Class 11 History Map"
                      value={resourceTitle}
                      onChange={(e) => setResourceTitle(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.subject}
                    </label>
                    <input
                      type="text"
                      value={resourceSubject}
                      onChange={(e) => setResourceSubject(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.fileUploadLabel}
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.txt,image/*"
                      onChange={handleResourceFileChange}
                      className={`w-full px-3.5 py-2 rounded-xl border text-xs cursor-pointer ${inputSurface}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.officialUrlLabel}
                    </label>
                    <input
                      type="text"
                      required={!isFileUpload}
                      placeholder="https://books.ebalbharati.in/..."
                      value={isFileUpload ? resourceFileName : resourceUrl}
                      onChange={(e) => {
                        setIsFileUpload(false);
                        setResourceFileName('');
                        setResourceUrl(e.target.value);
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1E3A8A] hover:bg-blue-800 text-white font-extrabold py-3 rounded-xl text-xs cursor-pointer"
                  >
                    {t.publishMaterialBtn}
                  </button>
                </div>
              </form>

              <div
                className={`lg:col-span-7 rounded-3xl border p-6 space-y-4 ${cardSurface}`}
              >
                <div className={`border-b ${dividerBorder} pb-3.5`}>
                  <h2 className="font-extrabold text-base">
                    {t.repoHeading} ({sharedLinks.length})
                  </h2>
                </div>
                <div className="space-y-3">
                  {sharedLinks.map((item) => (
                    <div
                      key={item.id}
                      className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${insetSurface}`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#15803D]/15 text-[#15803D]">
                            {item.chapterTag}
                          </span>
                          {item.track && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#1E3A8A]/10 text-[#1E3A8A]">
                              {item.track}
                            </span>
                          )}
                        </div>
                        <p className="font-extrabold text-sm truncate">
                          {item.title}
                        </p>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          download={
                            item.isFileUpload
                              ? item.fileName || item.title
                              : undefined
                          }
                          className="text-[11px] font-semibold text-[#1E3A8A] inline-flex items-center gap-1 hover:underline truncate max-w-full"
                        >
                          <span className="truncate">
                            {item.isFileUpload
                              ? `File: ${item.fileName || item.title}`
                              : item.url}
                          </span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </div>
                      {setSharedLinks && (
                        <button
                          type="button"
                          onClick={() =>
                            setSharedLinks((prev) =>
                              prev.filter((l) => l.id !== item.id)
                            )
                          }
                          className="p-2 rounded-xl text-rose-600 hover:bg-rose-500/10 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. TEST SERIES & QUESTION BANK */}
          {activeTab === 'test-series' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div
                className={`lg:col-span-6 rounded-3xl border border-t-4 border-t-[#15803D] p-6 space-y-4 ${cardSurface}`}
              >
                <h2 className="font-extrabold text-base flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-[#15803D]" />
                  {t.testHeading}
                </h2>

                <div
                  className={`p-4 rounded-2xl border space-y-3 ${insetSurface}`}
                >
                  <input
                    type="text"
                    placeholder={t.testTitlePlaceholder}
                    value={tsTitle}
                    onChange={(e) => setTsTitle(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                  />
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <select
                      value={tsBatch}
                      onChange={(e) => setTsBatch(e.target.value)}
                      className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none ${inputSurface}`}
                    >
                      {REGISTRATION_EXAM_TRACKS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={5}
                      max={180}
                      value={tsDuration}
                      onChange={(e) => setTsDuration(e.target.value)}
                      placeholder="Duration (Minutes)"
                      className={`px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Syllabus / instructions (optional)"
                    value={tsDesc}
                    onChange={(e) => setTsDesc(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                  />
                </div>

                <form
                  onSubmit={handleAddToQuestionBank}
                  className={`p-4 rounded-2xl border space-y-3 ${insetSurface}`}
                >
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                    {t.addMcqHeading} ({tsDraftQuestions.length})
                  </p>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      value={qSubject}
                      onChange={(e) => setQSubject(e.target.value)}
                      placeholder="Subject"
                      className={`px-3.5 py-2 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                    <input
                      type="text"
                      required
                      value={qText}
                      onChange={(e) => setQText(e.target.value)}
                      placeholder="Enter MCQ question *"
                      className={`sm:col-span-2 px-3.5 py-2 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      placeholder="Option A *"
                      value={optA}
                      onChange={(e) => setOptA(e.target.value)}
                      className={`px-3.5 py-2 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                    <input
                      type="text"
                      required
                      placeholder="Option B *"
                      value={optB}
                      onChange={(e) => setOptB(e.target.value)}
                      className={`px-3.5 py-2 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                    <input
                      type="text"
                      placeholder="Option C"
                      value={optC}
                      onChange={(e) => setOptC(e.target.value)}
                      className={`px-3.5 py-2 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                    <input
                      type="text"
                      placeholder="Option D"
                      value={optD}
                      onChange={(e) => setOptD(e.target.value)}
                      className={`px-3.5 py-2 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>
                  <div className="flex items-center gap-2.5">
                    <select
                      value={correctOpt}
                      onChange={(e) => setCorrectOpt(e.target.value)}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-bold outline-none ${inputSurface}`}
                    >
                      <option value="A">Correct: A</option>
                      <option value="B">Correct: B</option>
                      <option value="C">Correct: C</option>
                      <option value="D">Correct: D</option>
                    </select>
                    <button
                      type="submit"
                      className="flex-1 bg-[#1E3A8A] hover:bg-blue-800 text-white font-extrabold py-2.5 rounded-xl text-xs cursor-pointer"
                    >
                      {t.saveMcqBtn}
                    </button>
                  </div>
                </form>

                {tsDraftQuestions.length > 0 && (
                  <button
                    type="button"
                    disabled={!tsTitle.trim()}
                    onClick={handlePublishFacultyTestSeries}
                    className="w-full bg-[#15803D] hover:bg-emerald-700 disabled:opacity-45 text-white font-extrabold py-3 rounded-xl text-xs cursor-pointer flex items-center justify-center gap-2"
                  >
                    <UploadCloud className="w-4 h-4" />
                    {t.publishTestBtn} ({tsDraftQuestions.length} Qs)
                  </button>
                )}
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div
                  className={`rounded-3xl border p-6 space-y-3 ${cardSurface}`}
                >
                  <h2 className="font-extrabold text-base">
                    Published Test Series ({adminTestSeries.length})
                  </h2>
                  {adminTestSeries.length === 0 ? (
                    <p className={`text-xs ${mutedText}`}>
                      No test series uploaded yet. Create a paper on the left to sync with Student Dashboard.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {adminTestSeries.map((ts) => (
                        <div
                          key={ts.id}
                          className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 ${insetSurface}`}
                        >
                          <div>
                            <span className="text-[10px] font-extrabold uppercase text-[#15803D]">
                              {ts.examTrack}
                            </span>
                            <p className="font-extrabold text-sm">{ts.title}</p>
                            <p className={`text-[11px] ${mutedText}`}>
                              {ts.questions.length} Questions •{' '}
                              {ts.durationMins} Mins
                            </p>
                          </div>
                          {setAdminTestSeries && (
                            <button
                              type="button"
                              onClick={() =>
                                setAdminTestSeries((prev) =>
                                  prev.filter((item) => item.id !== ts.id)
                                )
                              }
                              className="p-2 text-rose-600 hover:bg-rose-500/10 rounded-xl cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  className={`rounded-3xl border p-6 space-y-3 ${cardSurface}`}
                >
                  <h2 className="font-extrabold text-base">
                    Faculty Question Bank ({mockQuestions.length})
                  </h2>
                  {mockQuestions.length === 0 ? (
                    <p className={`text-xs ${mutedText}`}>
                      Saved MCQs appear here for reuse across mock papers.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {mockQuestions.map((q, idx) => (
                        <div
                          key={q.id}
                          className={`p-3 rounded-2xl border space-y-1 ${insetSurface}`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-extrabold text-[#1E3A8A]">
                            <span>
                              Q{idx + 1} • {q.subject || 'General'}
                            </span>
                            <span>{q.batch || 'All Exams'}</span>
                          </div>
                          <p className="font-bold text-xs">{q.question}</p>
                          <p className="text-[11px] text-[#15803D] font-semibold">
                            Correct: {q.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 4. BATCHES, STUDENT ROSTER & ATTENDANCE */}
          {activeTab === 'attendance' && (
            <div className="space-y-6">
              {/* Batch Selector Cards */}
              <div
                className={`rounded-3xl border p-6 space-y-4 ${cardSurface}`}
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803D]">
                    Registration-Synced Batch Strength &amp; Course Roster
                  </span>
                  <h2 className="font-extrabold text-lg">
                    {t.batchStrengthHeading}
                  </h2>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    Students registered under <strong>“All Exams”</strong> automatically appear in the <strong>All Exams</strong> roster as well as inside every individual batch (UPSC, MPSC, SSC, Banking, Railways, Defence, Teaching).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {REGISTRATION_EXAM_TRACKS.map((track) => {
                    const batchStudents = getStudentsForBatch(track);
                    const isSelected = selectedBatchFilter === track;
                    const allAccessCount = batchStudents.filter(
                      (s) => s.selectedExam === 'All Exams'
                    ).length;

                    return (
                      <button
                        key={track}
                        type="button"
                        onClick={() => setSelectedBatchFilter(track)}
                        className={`min-w-0 w-full p-4 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between gap-2.5 overflow-hidden ${
                          isSelected
                            ? isDark
                              ? 'border-[#1E3A8A] bg-blue-950/30 shadow-2xs'
                              : 'border-[#1E3A8A] bg-[#1E3A8A]/6 shadow-2xs'
                            : `${insetSurface} hover:border-[#1E3A8A]/40`
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 min-w-0">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E3A8A] truncate">
                            {track === 'All Exams'
                              ? 'Master Roster'
                              : 'Exam Batch'}
                          </span>
                          <GraduationCap className="w-4 h-4 text-[#15803D] shrink-0" />
                        </div>

                        <p className="font-extrabold text-xs leading-snug line-clamp-1">
                          {track}
                        </p>

                        <div
                          className={`flex items-center justify-between gap-2 pt-2 border-t ${dividerBorder} min-w-0`}
                        >
                          <span className="text-xl font-extrabold tabular-nums leading-none shrink-0">
                            {batchStudents.length}
                          </span>

                          {track !== 'All Exams' && allAccessCount > 0 ? (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-[#B45309] truncate">
                              +{allAccessCount} All-Access
                            </span>
                          ) : (
                            <span
                              className={`text-[10px] font-semibold truncate ${mutedText}`}
                            >
                              Enrolled
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Add / Organize Student Quick Bar */}
              <form
                onSubmit={handleEnrollStudentQuick}
                className={`rounded-3xl border p-5 flex flex-col lg:flex-row items-stretch lg:items-end gap-3.5 ${cardSurface}`}
              >
                <div className="flex-1 min-w-0">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider mb-1 text-[#1E3A8A]">
                    Organize / Enroll Student Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Tanvi Kulkarni"
                    value={newStuName}
                    onChange={(e) => setNewStuName(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                  />
                </div>

                <div className="lg:w-60 shrink-0">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider mb-1">
                    Registration Exam Track
                  </label>
                  <select
                    value={newStuExam}
                    onChange={(e) => setNewStuExam(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none ${inputSurface}`}
                  >
                    {REGISTRATION_EXAM_TRACKS.map((track) => (
                      <option key={track} value={track}>
                        {track}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 min-w-0">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider mb-1">
                    Assigned Course
                  </label>
                  <input
                    type="text"
                    value={newStuCourse}
                    onChange={(e) => setNewStuCourse(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#15803D] hover:bg-emerald-700 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs cursor-pointer shrink-0"
                >
                  + Add to Batch
                </button>
              </form>

              {/* Filtered Student Roster Table */}
              <div
                className={`rounded-3xl border p-6 space-y-4 ${cardSurface}`}
              >
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b ${dividerBorder} pb-3.5`}
                >
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-[#1E3A8A]" />
                    <h3 className="font-extrabold text-base">
                      {selectedBatchFilter} — Student Attendance &amp; Courses (
                      {visibleBatchStudents.length})
                    </h3>
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-[#15803D]/12 text-[#15803D] tabular-nums">
                    Present:{' '}
                    {
                      visibleBatchStudents.filter(
                        (s) => s.status === 'Present'
                      ).length
                    }{' '}
                    / {visibleBatchStudents.length}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr
                        className={`border-b ${dividerBorder} text-[11px] uppercase tracking-wider opacity-75`}
                      >
                        <th className="py-3 pr-3 font-extrabold">
                          Student &amp; ID
                        </th>
                        <th className="py-3 px-3 font-extrabold">
                          Registered Track (Organize)
                        </th>
                        <th className="py-3 px-3 font-extrabold">
                          Enrolled Courses
                        </th>
                        <th className="py-3 px-3 font-extrabold">
                          Watch / Attendance
                        </th>
                        <th className="py-3 pl-3 font-extrabold text-right">
                          Today’s Attendance
                        </th>
                      </tr>
                    </thead>
                    <tbody
                      className={`divide-y ${
                        isDark ? 'divide-slate-800' : 'divide-slate-200/70'
                      }`}
                    >
                      {visibleBatchStudents.map((stu) => (
                        <tr key={stu.id}>
                          <td className="py-3.5 pr-3">
                            <p className="font-extrabold">{stu.name}</p>
                            <p
                              className={`text-[11px] font-mono ${mutedText}`}
                            >
                              {stu.id}
                            </p>
                          </td>

                          <td className="py-3.5 px-3">
                            <div className="flex flex-col gap-1">
                              <select
                                value={stu.selectedExam}
                                onChange={(e) =>
                                  handleReassignStudentBatch(
                                    stu.id,
                                    e.target.value
                                  )
                                }
                                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-extrabold outline-none cursor-pointer ${
                                  stu.selectedExam === 'All Exams'
                                    ? 'bg-amber-500/15 border-amber-500/40 text-[#B45309]'
                                    : inputSurface
                                }`}
                              >
                                {REGISTRATION_EXAM_TRACKS.map((tr) => (
                                  <option key={tr} value={tr}>
                                    {tr}
                                  </option>
                                ))}
                              </select>
                              {stu.selectedExam === 'All Exams' && (
                                <span className="text-[10px] font-bold text-[#15803D]">
                                  Synced across All + Every Batch
                                </span>
                              )}
                            </div>
                          </td>

                          <td className="py-3.5 px-3">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {(stu.enrolledCourses || []).map((course) => (
                                <span
                                  key={course}
                                  className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#1E3A8A]/10 text-[#1E3A8A]"
                                >
                                  {course}
                                </span>
                              ))}
                            </div>
                          </td>

                          <td className="py-3.5 px-3 font-mono font-extrabold tabular-nums">
                            <span className="text-[#15803D]">
                              {stu.attendancePct}% Att.
                            </span>
                            <span
                              className={`block text-[10px] font-normal ${mutedText}`}
                            >
                              {stu.watchTimePct}% Video Watch
                            </span>
                          </td>

                          <td className="py-3.5 pl-3 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleStudentStatus(stu.id)
                              }
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-extrabold transition cursor-pointer ${
                                stu.status === 'Present'
                                  ? 'bg-[#15803D] text-white'
                                  : 'bg-rose-600/15 text-rose-700 border border-rose-500/30'
                              }`}
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              {stu.status}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <BatchAttendancePanel darkMode={isDark} userName={userName} />
            </div>
          )}

          {/* 5. CERTIFICATES */}
          {activeTab === 'certificates' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleIssueCertificate}
                className={`lg:col-span-5 rounded-3xl border border-t-4 border-t-[#D97706] p-6 space-y-4 ${cardSurface}`}
              >
                <div
                  className={`flex items-center gap-2.5 border-b ${dividerBorder} pb-3.5`}
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-[#B45309] flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-base">
                      {t.certHeading}
                    </h2>
                    <p className={`text-[11px] ${mutedText}`}>
                      Issue completion credentials for verified learners
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {t.studentName} *
                      </label>
                      <input
                        type="text"
                        required
                        value={certStudentName}
                        onChange={(e) => setCertStudentName(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {t.learnerId}
                      </label>
                      <input
                        type="text"
                        value={certStudentId}
                        onChange={(e) => setCertStudentId(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.completedCourse} *
                    </label>
                    <input
                      type="text"
                      required
                      value={certCourseName}
                      onChange={(e) => setCertCourseName(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.targetBatch}
                    </label>
                    <select
                      value={certBatch}
                      onChange={(e) => setCertBatch(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none ${inputSurface}`}
                    >
                      {REGISTRATION_EXAM_TRACKS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.certFileLabel}
                    </label>
                    <input
                      type="file"
                      accept=".pdf,image/*"
                      onChange={handleCertFileUpload}
                      className={`w-full px-3.5 py-2 rounded-xl border text-xs cursor-pointer ${inputSurface}`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1E3A8A] hover:bg-blue-800 text-white font-extrabold py-3 rounded-xl text-xs cursor-pointer"
                  >
                    {t.issueCertBtn}
                  </button>
                </div>
              </form>

              <div
                className={`lg:col-span-7 rounded-3xl border p-6 space-y-4 ${cardSurface}`}
              >
                <div
                  className={`flex items-center justify-between border-b ${dividerBorder} pb-3.5`}
                >
                  <h2 className="font-extrabold text-base">
                    {t.issuedCertHeading} ({issuedCertificates.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1E3A8A] text-white text-xs font-extrabold cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print
                  </button>
                </div>

                <div className="space-y-3">
                  {issuedCertificates.map((cert) => (
                    <div
                      key={cert.id}
                      className={`p-4 rounded-2xl border border-l-4 border-l-[#D97706] flex flex-wrap items-center justify-between gap-3 ${insetSurface}`}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-mono font-extrabold px-2 py-0.5 rounded bg-amber-500/15 text-[#B45309]">
                            {cert.id}
                          </span>
                          <span className="text-[10px] font-extrabold text-[#15803D]">
                            {cert.batch}
                          </span>
                        </div>
                        <p className="font-extrabold text-sm">
                          {cert.studentName}{' '}
                          <span className={`font-normal ${mutedText}`}>
                            ({cert.studentId})
                          </span>
                        </p>
                        <p className="text-xs font-semibold">{cert.course}</p>
                        <p className={`text-[11px] ${mutedText}`}>
                          {cert.mode} • {cert.date} • {cert.issuedBy}
                        </p>
                      </div>

                      {cert.fileUrl && (
                        <a
                          href={cert.fileUrl}
                          download={`${cert.id}-${cert.studentName}`}
                          className="px-3.5 py-1.5 rounded-xl bg-[#15803D] text-white text-xs font-extrabold"
                        >
                          Download
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 6. LIVE ALERTS */}
          {activeTab === 'alerts' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleAddAlert}
                className={`lg:col-span-5 rounded-3xl border border-t-4 border-t-[#D97706] p-6 space-y-4 ${cardSurface}`}
              >
                <h2 className="font-extrabold text-base flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#D97706]" />
                  Schedule Live Class / Exam Alert
                </h2>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Announcement Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., MPSC Combine CSAT Live Doubt Session"
                      value={alertTitle}
                      onChange={(e) => setAlertTitle(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Date &amp; Time
                    </label>
                    <input
                      type="text"
                      value={alertTime}
                      onChange={(e) => setAlertTime(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none ${inputSurface}`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#1E3A8A] hover:bg-blue-800 text-white font-extrabold py-3 rounded-xl text-xs cursor-pointer"
                  >
                    Broadcast Alert
                  </button>
                </div>
              </form>

              <div
                className={`lg:col-span-7 rounded-3xl border p-6 space-y-3 ${cardSurface}`}
              >
                <h2 className="font-extrabold text-base">
                  Active Bell Notifications ({alerts.length})
                </h2>
                <div className="space-y-2.5">
                  {alerts.map((a) => (
                    <div
                      key={a.id}
                      className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${insetSurface}`}
                    >
                      <div>
                        <p className="font-extrabold text-sm">{a.title}</p>
                        <p className={`text-[11px] ${mutedText}`}>
                          {a.time} • {a.host}
                        </p>
                      </div>
                      {setAlerts && (
                        <button
                          type="button"
                          onClick={() =>
                            setAlerts((prev) =>
                              prev.filter((item) => item.id !== a.id)
                            )
                          }
                          className="p-2 rounded-xl text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export function AdminDashboard({
  accessLogs = [],
  setAccessLogs,
  darkMode,
  lectures = [],
  sharedLinks = [],
  adminTestSeries = [],
  setAdminTestSeries,
  userName = 'Portal Admin',
}) {
  const [adminTab, setAdminTab] = useState('test-series');
  const [testTitle, setTestTitle] = useState('');
  const [examTrack, setExamTrack] = useState('All Exams');
  const [durationMins, setDurationMins] = useState(15);
  const [testDesc, setTestDesc] = useState('');
  const [draftQuestions, setDraftQuestions] = useState([]);
  const [qSubject, setQSubject] = useState('Indian Polity');
  const [qPrompt, setQPrompt] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [opt4, setOpt4] = useState('');
  const [correctIdx, setCorrectIdx] = useState('0');
  const [qExplanation, setQExplanation] = useState('');
  const [publishNotice, setPublishNotice] = useState('');

  const pageShell = darkMode
    ? 'bg-[#101216] text-slate-100'
    : 'bg-[#FAF8F3] text-[#0F172A]';

  const cardSurface = darkMode
    ? 'bg-[#171A21] border-slate-800 text-slate-100'
    : 'bg-white border-slate-200/90 text-[#0F172A] shadow-xs';

  const insetSurface = darkMode
    ? 'bg-[#12151B] border-slate-800 text-slate-300'
    : 'bg-[#F4F1EA] border-slate-200/80 text-slate-800';

  const dividerBorder = darkMode ? 'border-slate-800' : 'border-slate-200/80';

  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';

  const handleAddDraftQuestion = (e) => {
    e.preventDefault();
    if (!qPrompt.trim() || !opt1.trim() || !opt2.trim()) return;

    const options = [
      opt1.trim(),
      opt2.trim(),
      opt3.trim() || 'None of the above',
      opt4.trim() || 'All of the above',
    ];
    const chosenAnswer = options[Number(correctIdx)] || options[0];

    setDraftQuestions((prev) => [
      ...prev,
      {
        id: `Q-${Date.now()}-${prev.length + 1}`,
        subject: qSubject.trim() || 'General Studies',
        question: qPrompt.trim(),
        options,
        answer: chosenAnswer,
        explanation:
          qExplanation.trim() ||
          `Verified official answer key: ${chosenAnswer}.`,
      },
    ]);

    setQPrompt('');
    setOpt1('');
    setOpt2('');
    setOpt3('');
    setOpt4('');
    setQExplanation('');
  };

  const handlePublishTestSeries = () => {
    if (!testTitle.trim() || draftQuestions.length === 0 || !setAdminTestSeries)
      return;

    const newTest = {
      id: `TS-${Date.now()}`,
      title: testTitle.trim(),
      examTrack,
      durationMins: Number(durationMins) || 15,
      description:
        testDesc.trim() ||
        `Official ${examTrack} mock paper published by ${userName}.`,
      uploadedDate: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      questions: draftQuestions,
    };

    setAdminTestSeries((prev) => [newTest, ...prev]);

    if (setAccessLogs) {
      const now = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      setAccessLogs((prev) => [
        {
          id: Date.now(),
          user: userName,
          role: 'ADMIN',
          action: `PUBLISHED TEST SERIES (${newTest.title})`,
          time: now,
          ip: '103.21.44.19 (Admin Console)',
        },
        ...prev,
      ]);
    }

    setTestTitle('');
    setTestDesc('');
    setDraftQuestions([]);
    setPublishNotice(
      `"${newTest.title}" is now live on the Student Dashboard!`
    );
    setTimeout(() => setPublishNotice(''), 4000);
  };

  return (
    <div
      className={`edubharat-bilingual-font rounded-3xl p-4 sm:p-6 space-y-6 text-left transition-colors ${pageShell}`}
    >
      <style>{FONT_STYLE_BLOCK}</style>

      {/* Civic Admin Header */}
      <div
        className={`rounded-3xl border px-6 py-5 flex flex-wrap items-center justify-between gap-4 ${cardSurface}`}
      >
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#1E3A8A] text-white flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803D]">
              System Governance &amp; Assessment Publishing
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold">
              Admin Control Console
            </h1>
            <p className={`text-xs ${mutedText}`}>
              Signed in as {userName} • Publish Test Series &amp; Monitor Audit Logs
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAdminTab('test-series')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
              adminTab === 'test-series'
                ? 'bg-[#15803D] border-[#15803D] text-white'
                : `${cardSurface} opacity-85 hover:opacity-100`
            }`}
          >
            <UploadCloud className="w-4 h-4" />
            Upload Test Series ({adminTestSeries.length})
          </button>
          <button
            type="button"
            onClick={() => setAdminTab('audit')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
              adminTab === 'audit'
                ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                : `${cardSurface} opacity-85 hover:opacity-100`
            }`}
          >
            <Activity className="w-4 h-4" />
            Audit Logs ({accessLogs.length})
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Published Test Series',
            value: adminTestSeries.length,
            icon: ClipboardList,
            accent: 'border-l-4 border-l-[#15803D]',
            color: 'text-[#15803D]',
          },
          {
            label: 'Active Modules',
            value: lectures.length,
            icon: BookOpen,
            accent: 'border-l-4 border-l-[#1E3A8A]',
            color: 'text-[#1E3A8A]',
          },
          {
            label: 'Shared Library Links',
            value: sharedLinks.length,
            icon: Link2,
            accent: 'border-l-4 border-l-[#D97706]',
            color: 'text-[#B45309]',
          },
          {
            label: 'Audit Log Entries',
            value: accessLogs.length,
            icon: Activity,
            accent: 'border-l-4 border-l-[#1E3A8A]',
            color: 'text-[#1E3A8A]',
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={`rounded-2xl border p-4 flex items-center justify-between ${stat.accent} ${cardSurface}`}
            >
              <div>
                <p className={`text-[11px] font-bold ${mutedText}`}>
                  {stat.label}
                </p>
                <p className="text-xl font-extrabold tabular-nums mt-0.5">
                  {stat.value}
                </p>
              </div>
              <Icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          );
        })}
      </div>

      {adminTab === 'test-series' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div
            className={`lg:col-span-7 rounded-3xl border p-6 space-y-4 ${cardSurface}`}
          >
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803D]">
                Direct Student Portal Sync
              </span>
              <h2 className="font-extrabold text-base sm:text-lg mt-0.5">
                Create &amp; Upload New Test Series Paper
              </h2>
            </div>

            {publishNotice && (
              <div className="p-3 rounded-2xl bg-[#15803D]/15 border border-[#15803D]/40 text-[#15803D] text-xs font-extrabold flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>{publishNotice}</span>
              </div>
            )}

            <div className={`p-4 rounded-2xl border space-y-3 ${insetSurface}`}>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                Step 1 • Test Series Details
              </p>

              <div className="grid sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">
                    Test Series Title *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., MPSC Combine Prelims Full Mock #01"
                    value={testTitle}
                    onChange={(e) => setTestTitle(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Duration (Mins)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={durationMins}
                    onChange={(e) => setDurationMins(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Exam Vertical Track
                  </label>
                  <select
                    value={examTrack}
                    onChange={(e) => setExamTrack(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${cardSurface}`}
                  >
                    {REGISTRATION_EXAM_TRACKS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Syllabus / Instructions
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Covers Polity Ch. 1–10 & Current Affairs"
                    value={testDesc}
                    onChange={(e) => setTestDesc(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                  />
                </div>
              </div>
            </div>

            <form
              onSubmit={handleAddDraftQuestion}
              className={`p-4 rounded-2xl border space-y-3 ${insetSurface}`}
            >
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                Step 2 • Add Questions to Paper ({draftQuestions.length} Added)
              </p>

              <div className="grid sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Subject (e.g., Polity)"
                  value={qSubject}
                  onChange={(e) => setQSubject(e.target.value)}
                  className={`px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                />
                <input
                  type="text"
                  required
                  placeholder="Enter MCQ question text *"
                  value={qPrompt}
                  onChange={(e) => setQPrompt(e.target.value)}
                  className={`sm:col-span-2 px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Option A *"
                  value={opt1}
                  onChange={(e) => setOpt1(e.target.value)}
                  className={`px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                />
                <input
                  type="text"
                  required
                  placeholder="Option B *"
                  value={opt2}
                  onChange={(e) => setOpt2(e.target.value)}
                  className={`px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                />
                <input
                  type="text"
                  placeholder="Option C"
                  value={opt3}
                  onChange={(e) => setOpt3(e.target.value)}
                  className={`px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                />
                <input
                  type="text"
                  placeholder="Option D"
                  value={opt4}
                  onChange={(e) => setOpt4(e.target.value)}
                  className={`px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-2">
                <select
                  value={correctIdx}
                  onChange={(e) => setCorrectIdx(e.target.value)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold ${cardSurface}`}
                >
                  <option value="0">Correct: Option A</option>
                  <option value="1">Correct: Option B</option>
                  <option value="2">Correct: Option C</option>
                  <option value="3">Correct: Option D</option>
                </select>
                <input
                  type="text"
                  placeholder="Solution explanation (optional)"
                  value={qExplanation}
                  onChange={(e) => setQExplanation(e.target.value)}
                  className={`sm:col-span-2 px-3 py-2 rounded-xl border text-xs ${cardSurface}`}
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[#1E3A8A] hover:bg-blue-800 text-white font-extrabold px-4 py-2 rounded-xl text-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Question to Draft Paper
              </button>
            </form>

            {draftQuestions.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-extrabold">
                  Draft Questions Ready ({draftQuestions.length}):
                </p>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {draftQuestions.map((dq, idx) => (
                    <div
                      key={dq.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-2 text-xs ${insetSurface}`}
                    >
                      <div className="min-w-0">
                        <p className="font-bold truncate">
                          Q{idx + 1}. {dq.question}
                        </p>
                        <p className="text-[11px] text-[#15803D] font-semibold">
                          Ans: {dq.answer}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDraftQuestions((prev) =>
                            prev.filter((item) => item.id !== dq.id)
                          )
                        }
                        className="p-1.5 text-rose-600 hover:bg-rose-500/10 rounded-lg cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={!testTitle.trim()}
                  onClick={handlePublishTestSeries}
                  className="w-full bg-[#15803D] hover:bg-emerald-700 disabled:opacity-45 text-white font-extrabold py-2.5 rounded-xl text-xs shadow-sm transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <UploadCloud className="w-4 h-4" />
                  Publish Test Series to Student Dashboard
                </button>
              </div>
            )}
          </div>

          <div
            className={`lg:col-span-5 rounded-3xl border p-6 space-y-4 ${cardSurface}`}
          >
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                Live on Student Portal
              </span>
              <h2 className="font-extrabold text-base">
                Published Test Series ({adminTestSeries.length})
              </h2>
            </div>

            {adminTestSeries.length === 0 ? (
              <div
                className={`p-6 rounded-2xl border text-center space-y-2 ${insetSurface}`}
              >
                <ClipboardList className="w-7 h-7 mx-auto text-[#1E3A8A] opacity-75" />
                <p className="text-xs font-bold">No Test Series Published Yet</p>
                <p className={`text-[11px] ${mutedText}`}>
                  Fill in the test title and add at least one question on the left to publish it directly to the Student Dashboard.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {adminTestSeries.map((ts) => (
                  <div
                    key={ts.id}
                    className={`p-4 rounded-2xl border flex items-start justify-between gap-3 ${insetSurface}`}
                  >
                    <div className="space-y-1">
                      <span className="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#15803D]/15 text-[#15803D]">
                        {ts.examTrack}
                      </span>
                      <h3 className="font-extrabold text-sm">{ts.title}</h3>
                      <p className={`text-[11px] ${mutedText}`}>
                        {ts.questions.length} Questions • {ts.durationMins} Mins •{' '}
                        {ts.uploadedDate}
                      </p>
                    </div>
                    {setAdminTestSeries && (
                      <button
                        type="button"
                        onClick={() =>
                          setAdminTestSeries((prev) =>
                            prev.filter((item) => item.id !== ts.id)
                          )
                        }
                        title="Delete Test Series"
                        className="p-2 rounded-xl text-rose-600 hover:bg-rose-500/10 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {adminTab === 'audit' && (
        <div
          className={`rounded-3xl border p-6 space-y-4 ${cardSurface}`}
        >
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#1E3A8A]" />
              Recent Portal Access &amp; Registration Audit Logs
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#15803D]">
              <CheckCircle2 className="w-3.5 h-3.5" /> DPDP Masked ID Active
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className={`border-b ${dividerBorder} opacity-75`}>
                  <th className="py-2.5 pr-4">User</th>
                  <th className="py-2.5 pr-4">Role</th>
                  <th className="py-2.5 pr-4">Action</th>
                  <th className="py-2.5 pr-4">Time</th>
                  <th className="py-2.5">Origin</th>
                </tr>
              </thead>
              <tbody
                className={`divide-y ${
                  darkMode ? 'divide-slate-800' : 'divide-slate-200/70'
                }`}
              >
                {accessLogs.map((log) => (
                  <tr key={log.id} className={`hover:opacity-90 ${insetSurface}`}>
                    <td className="py-2.5 pr-4 font-bold">{log.user}</td>
                    <td className="py-2.5 pr-4">
                      <span className="px-2 py-0.5 rounded bg-[#1E3A8A]/10 text-[#1E3A8A] font-bold text-[10px]">
                        {log.role}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 font-semibold">{log.action}</td>
                    <td className={`py-2.5 pr-4 ${mutedText}`}>{log.time}</td>
                    <td className={`py-2.5 ${mutedText}`}>{log.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}