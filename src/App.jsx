import React, { useState, useEffect, Component } from 'react';
import {
  BookOpen,
  Globe,
  X,
  Bell,
  LogOut,
  Users,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import {
  TRANSLATIONS,
  SAMPLE_LECTURES,
  UPCOMING_ALERTS,
  INITIAL_ACCESS_LOGS,
} from './lmsData';
import HomePage from './HomePage';
import StudentDashboard from './StudentDashboard';
import StudentRegistrationForm from './StudentRegistrationForm';
import { TeacherDashboard, AdminDashboard } from './FacultyPortals';

const INITIAL_SHARED_LINKS = [
  {
    id: 101,
    title: 'MPSC Rajyaseva & Combine Official Syllabus + Booklist',
    url: 'https://mpsc.gov.in',
    track: 'Vertical 3 • Maharashtra (MPSC Rajyaseva, Combine, Talathi, Police)',
    chapterTag: 'Balbharati Class 6–12 + MPSC Portal',
    uploadedBy: 'Prof. Kulkarni',
    isFileUpload: false,
  },
  {
    id: 102,
    title: 'NCERT Class 11 Indian Constitution at Work (Official PDF)',
    url: 'https://ncert.nic.in/textbook.php',
    track: 'Vertical 1 • UPSC (CSE, IFoS, CAPF, EPFO)',
    chapterTag: 'NCERT Class 11 Polity Ch. 1–10',
    uploadedBy: 'Prof. Kulkarni',
    isFileUpload: false,
  },
  {
    id: 103,
    title: 'Maharashtra State Board Balbharati E-Books (Marathi & English)',
    url: 'https://books.ebalbharati.in/',
    track: 'Vertical 3 • Maharashtra (MPSC Rajyaseva, Combine, Talathi, Police)',
    chapterTag: 'Maharashtra History & Geography',
    uploadedBy: 'Prof. Kulkarni',
    isFileUpload: false,
  },
];

const INITIAL_CERTIFICATES = [
  {
    id: 'CERT-IN-9042',
    studentName: 'Aarav Sharma',
    studentId: 'STU-2026-1042',
    course: 'Indian Constitution & Polity Foundation',
    batch: 'UPSC Civil Services',
    issuedBy: 'Prof. Kulkarni',
    date: '08 Dec 2026',
    mode: '90% Watch-Time & Assessment Verified',
    fileUrl: '',
  },
];

function loadSavedState(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

class PortalErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected component render error.',
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('EduBharat Portal Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className={`rounded-3xl border-2 border-rose-500/40 p-6 sm:p-8 text-left space-y-4 ${
            this.props.darkMode
              ? 'bg-[#171a21] text-slate-100'
              : 'bg-white text-slate-900 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400">
            <AlertTriangle className="w-6 h-6 shrink-0" />
            <h2 className="text-lg font-extrabold">
              Section Temporarily Unavailable
            </h2>
          </div>
          <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
            A rendering error occurred in this module ({this.state.errorMessage}).
            The rest of your EduBharat portal remains safe.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, errorMessage: '' })}
            className="inline-flex items-center gap-2 bg-indigo-700 hover:bg-indigo-600 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl cursor-pointer transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reload Section
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('en');
  const [scrolled, setScrolled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  const [role, setRole] = useState('STUDENT');
  const [userName, setUserName] = useState('Aarav Sharma');
  const [studentProfile, setStudentProfile] = useState(() =>
    loadSavedState('edubharat_student_profile', null)
  );

  // Shared state synced across TeacherDashboard, AdminDashboard, and StudentDashboard
  const [lectures, setLectures] = useState(() =>
    loadSavedState('edubharat_lectures', SAMPLE_LECTURES)
  );
  const [alerts, setAlerts] = useState(() =>
    loadSavedState('edubharat_alerts', UPCOMING_ALERTS)
  );
  const [sharedLinks, setSharedLinks] = useState(() =>
    loadSavedState('edubharat_shared_links', INITIAL_SHARED_LINKS)
  );
  const [mockQuestions, setMockQuestions] = useState(() =>
    loadSavedState('edubharat_mock_questions', [])
  );
  const [adminTestSeries, setAdminTestSeries] = useState(() =>
    loadSavedState('edubharat_test_series', [])
  );
  const [certificates, setCertificates] = useState(() =>
    loadSavedState('edubharat_certificates', INITIAL_CERTIFICATES)
  );
  const [accessLogs, setAccessLogs] = useState(() =>
    loadSavedState('edubharat_access_logs', INITIAL_ACCESS_LOGS)
  );
  const [showAlerts, setShowAlerts] = useState(false);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    try {
      // Avoid persisting temporary session-only blob: URLs across full page reloads
      const persistableLectures = lectures.map((lec) =>
        typeof lec.videoUrl === 'string' && lec.videoUrl.startsWith('blob:')
          ? { ...lec, isSessionBlob: true }
          : lec
      );
      localStorage.setItem(
        'edubharat_lectures',
        JSON.stringify(persistableLectures)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [lectures]);

  useEffect(() => {
    try {
      localStorage.setItem('edubharat_alerts', JSON.stringify(alerts));
    } catch {}
  }, [alerts]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'edubharat_shared_links',
        JSON.stringify(sharedLinks)
      );
    } catch {}
  }, [sharedLinks]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'edubharat_mock_questions',
        JSON.stringify(mockQuestions)
      );
    } catch {}
  }, [mockQuestions]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'edubharat_test_series',
        JSON.stringify(adminTestSeries)
      );
    } catch {}
  }, [adminTestSeries]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'edubharat_certificates',
        JSON.stringify(certificates)
      );
    } catch {}
  }, [certificates]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'edubharat_access_logs',
        JSON.stringify(accessLogs)
      );
    } catch {}
  }, [accessLogs]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const openAuth = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const recordAccessLog = (activeName, activeRole, actionLabel) => {
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setAccessLogs((prev) => [
      {
        id: Date.now(),
        user: activeName || 'Learner',
        role: activeRole,
        action: actionLabel,
        time: now,
        ip: '103.21.44.19 (Maharashtra)',
      },
      ...prev,
    ]);
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    recordAccessLog(userName, role, authMode.toUpperCase());
    setShowAuthModal(false);
    setIsLoggedIn(true);
  };

  const handleStudentRegistrationComplete = (payload) => {
    const generatedUserId = `STU-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const completeProfile = {
      ...payload,
      user_id: generatedUserId,
      registered_at: new Date().toISOString(),
    };
    setStudentProfile(completeProfile);
    try {
      localStorage.setItem(
        'edubharat_student_profile',
        JSON.stringify(completeProfile)
      );
    } catch {}
    setUserName(payload.full_name || userName);
    setRole('STUDENT');
    recordAccessLog(
      payload.full_name,
      'STUDENT',
      `REGISTERED (${generatedUserId})`
    );
    setShowAuthModal(false);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    recordAccessLog(userName, role, 'LOGOUT');
    setIsLoggedIn(false);
  };

  const UtilityControls = () => {
    const langs = [
      { code: 'en', label: 'EN' },
      { code: 'hi', label: 'हिंदी' },
      { code: 'mr', label: 'मराठी' },
    ];
    const activeIndex = Math.max(
      0,
      langs.findIndex((l) => l.code === lang)
    );

    return (
      <div className="flex items-center gap-2">
        <div
          className={`relative flex items-center p-1 rounded-full border text-xs font-semibold ${
            darkMode
              ? 'bg-slate-900/90 border-slate-700 text-slate-300'
              : 'bg-amber-50/90 border-amber-200 text-slate-700'
          }`}
        >
          <Globe className="w-3.5 h-3.5 ml-2 mr-1 text-amber-600 shrink-0" />
          <div className="relative grid grid-cols-3 w-36">
            <span
              className="absolute top-0 bottom-0 w-1/3 rounded-full bg-emerald-600 transition-transform duration-300 ease-out shadow-xs"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            />
            {langs.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`relative z-10 py-1 text-center transition-colors duration-200 cursor-pointer ${
                  lang === item.code ? 'text-white font-bold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className={`p-2 rounded-full border transition-all duration-300 cursor-pointer ${
            darkMode
              ? 'bg-slate-900 border-slate-700 text-amber-400 hover:bg-slate-800'
              : 'bg-white/90 border-amber-200 text-amber-600 hover:bg-amber-50'
          }`}
        >
          <div
            className={`transition-transform duration-500 ${
              darkMode ? 'rotate-180' : 'rotate-0'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </div>
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          title={isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}
          className={`p-2 rounded-full border transition cursor-pointer ${
            darkMode
              ? 'bg-slate-900 border-slate-700 text-emerald-400 hover:bg-slate-800'
              : 'bg-white/90 border-amber-200 text-emerald-700 hover:bg-emerald-50'
          }`}
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4" />
          ) : (
            <Maximize2 className="w-4 h-4" />
          )}
        </button>
      </div>
    );
  };

  if (!isLoggedIn) {
    return (
      <>
        <HomePage
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode((prev) => !prev)}
          lang={lang === 'mr' ? 'mr' : 'en'}
          setLang={setLang}
          openAuth={openAuth}
          scrolled={scrolled}
          setRole={setRole}
          t={t}
        />

        {showAuthModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div
              className={`w-full ${
                authMode === 'register' && role === 'STUDENT'
                  ? 'max-w-3xl my-8 max-h-[90vh] overflow-y-auto'
                  : 'max-w-md'
              } rounded-2xl border-2 p-6 shadow-2xl relative text-left ${
                darkMode
                  ? 'bg-[#1c1a17] border-amber-500/40 text-slate-100'
                  : 'bg-white border-amber-300 text-slate-900'
              }`}
            >
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                className="absolute top-4 right-4 p-1.5 opacity-60 hover:opacity-100 cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div
                className={`grid grid-cols-2 p-1 rounded-xl mb-5 pr-8 ${
                  darkMode ? 'bg-slate-900' : 'bg-amber-50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                    authMode === 'login' ? 'bg-amber-600 text-white' : 'opacity-70'
                  }`}
                >
                  {t.loginTab}
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className={`py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                    authMode === 'register'
                      ? 'bg-emerald-600 text-white'
                      : 'opacity-70'
                  }`}
                >
                  {t.registerTab}
                </button>
              </div>

              {authMode === 'register' && role === 'STUDENT' ? (
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold">{t.createAccount}</h3>
                      <p className="text-xs opacity-65">
                        Student profile with eligibility stream, targeted exams, and masked ID compliance.
                      </p>
                    </div>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${
                        darkMode
                          ? 'bg-slate-900 border-slate-700'
                          : 'bg-amber-50 border-amber-200'
                      }`}
                    >
                      <option value="STUDENT">Student Registration</option>
                      <option value="TEACHER">Teacher Account</option>
                      <option value="ADMIN">Admin Account</option>
                    </select>
                  </div>

                  <StudentRegistrationForm
                    darkMode={darkMode}
                    onSubmit={handleStudentRegistrationComplete}
                  />
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-bold mb-1">
                    {authMode === 'login' ? t.welcomeBack : t.createAccount}
                  </h3>
                  <p className="text-xs opacity-65 mb-4">
                    Select a role below to open its dedicated dashboard.
                  </p>

                  <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold mb-1 opacity-80">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border-2 text-sm focus:outline-none ${
                          darkMode
                            ? 'bg-slate-900 border-slate-700'
                            : 'bg-amber-50/40 border-amber-200'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1 opacity-80">
                        Email or Mobile
                      </label>
                      <input
                        type="text"
                        required
                        defaultValue="learner@edubharat.in"
                        className={`w-full px-3.5 py-2.5 rounded-xl border-2 text-sm focus:outline-none ${
                          darkMode
                            ? 'bg-slate-900 border-slate-700'
                            : 'bg-amber-50/40 border-amber-200'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1 opacity-80">
                        {t.selectRole}
                      </label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border-2 text-sm font-bold focus:outline-none ${
                          darkMode
                            ? 'bg-slate-900 border-slate-700'
                            : 'bg-amber-50/40 border-amber-200'
                        }`}
                      >
                        <option value="STUDENT">Student Dashboard</option>
                        <option value="TEACHER">Teacher Dashboard</option>
                        <option value="ADMIN">Admin Dashboard</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-sm transition cursor-pointer mt-2"
                    >
                      {t.enterPortal}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </>
    );
  }

  if (role === 'STUDENT') {
    return (
      <PortalErrorBoundary darkMode={darkMode}>
        <StudentDashboard
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode((prev) => !prev)}
          lang={lang === 'mr' ? 'mr' : 'en'}
          setLang={setLang}
          lectures={lectures}
          setLectures={setLectures}
          adminTestSeries={adminTestSeries}
          sharedLinks={sharedLinks}
          alerts={alerts}
          certificates={certificates}
          userName={userName}
          studentId={studentProfile?.user_id || 'STU-2026-1042'}
          targetedExams={studentProfile?.targeted_exams || ['All Exams']}
          onSwitchRole={(nextRole) => setRole(nextRole)}
          onLogout={handleLogout}
        />
      </PortalErrorBoundary>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors ${
        darkMode ? 'bg-[#101216] text-slate-100' : 'bg-[#faf8f3] text-slate-900'
      }`}
    >
      <div className="pt-3 px-4 sm:px-6 sticky top-0 z-30">
        <header
          className={`max-w-6xl mx-auto rounded-2xl border-2 px-5 py-3 flex flex-wrap items-center justify-between gap-4 backdrop-blur-md ${
            darkMode
              ? 'bg-[#171a21]/92 border-slate-800'
              : 'bg-white/92 border-slate-200 shadow-xs'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 via-emerald-600 to-amber-500 flex items-center justify-center text-white">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-lg">{t.brand}</span>

            <div
              className={`flex items-center gap-1.5 border px-2.5 py-1 rounded-xl ${
                darkMode
                  ? 'bg-slate-900 border-slate-700'
                  : 'bg-amber-50 border-amber-200'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-emerald-600" />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-transparent text-xs font-bold focus:outline-none cursor-pointer"
              >
                <option value="STUDENT" className="text-slate-900">
                  Student Portal
                </option>
                <option value="TEACHER" className="text-slate-900">
                  Teacher Portal
                </option>
                <option value="ADMIN" className="text-slate-900">
                  Admin Portal
                </option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <UtilityControls />

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowAlerts(!showAlerts)}
                className={`p-2 rounded-full border relative cursor-pointer ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700'
                    : 'bg-white border-amber-200'
                }`}
              >
                <Bell className="w-4 h-4 text-amber-600" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {alerts.length}
                </span>
              </button>

              {showAlerts && (
                <div
                  className={`absolute right-0 mt-2 w-80 rounded-2xl border-2 p-4 shadow-lg z-40 text-left ${
                    darkMode
                      ? 'bg-[#171a21] border-slate-700'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex justify-between pb-2 mb-2 border-b border-slate-200/20">
                    <span className="font-bold text-xs text-amber-600">
                      Upcoming Lectures
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAlerts(false)}
                      className="text-xs opacity-60 cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {alerts.map((a) => (
                      <div
                        key={a.id}
                        className="text-xs border-l-2 border-emerald-600 pl-2.5"
                      >
                        <p className="font-semibold">{a.title}</p>
                        <p className="opacity-65">
                          {a.time} • {a.host}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-rose-600 border border-rose-500/40 px-3 py-1.5 rounded-full text-xs font-bold hover:bg-rose-500/10 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t.logout}
            </button>
          </div>
        </header>
      </div>

      <main className="max-w-6xl mx-auto p-6">
        <PortalErrorBoundary darkMode={darkMode} key={`${role}-${lang}`}>
          {role === 'TEACHER' && (
            <TeacherDashboard
              alerts={alerts}
              darkMode={darkMode}
              lectures={lectures}
              setAlerts={setAlerts}
              setLectures={setLectures}
              sharedLinks={sharedLinks}
              setSharedLinks={setSharedLinks}
              mockQuestions={mockQuestions}
              setMockQuestions={setMockQuestions}
              adminTestSeries={adminTestSeries}
              setAdminTestSeries={setAdminTestSeries}
              certificates={certificates}
              setCertificates={setCertificates}
              userName={userName}
              lang={lang === 'mr' ? 'mr' : 'en'}
            />
          )}
          {role === 'ADMIN' && (
            <AdminDashboard
              accessLogs={accessLogs}
              setAccessLogs={setAccessLogs}
              alerts={alerts}
              darkMode={darkMode}
              lectures={lectures}
              sharedLinks={sharedLinks}
              adminTestSeries={adminTestSeries}
              setAdminTestSeries={setAdminTestSeries}
              userName={userName}
            />
          )}
        </PortalErrorBoundary>
      </main>
    </div>
  );
}