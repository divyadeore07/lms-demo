import React, { useState } from 'react';
import {
  BookOpen, ArrowRight, Landmark, Megaphone, Cpu,
  Play, FileText, Sparkles, CheckCircle2, Mail, Phone, MapPin
} from 'lucide-react';

const TRACKS = [
  {
    id: 'library',
    label: '01. Digital Library',
    icon: BookOpen,
    accent: 'text-amber-600 bg-amber-500/15 border-amber-500/40',
    heading: 'NCERT Class 6–12 & State Board E-Books',
    desc: 'Structured bilingual chapter PDFs, mind-maps, and offline-ready revision notes without distractions.',
    sample: 'Indian Constitution at Work (Class 11) • 240 Pages',
    cta: 'Browse Digital Library'
  },
  {
    id: 'exams',
    label: '02. UPSC / MPSC',
    icon: Landmark,
    accent: 'text-emerald-600 bg-emerald-500/15 border-emerald-500/40',
    heading: 'Rajyaseva, Combine & UPSC Foundation',
    desc: 'Sequential video lectures with a 90% watch-time rule, daily current affairs, and timed Question Bank tests.',
    sample: 'Live Batch: Polity & Economy Foundation • 5:00 PM',
    cta: 'Explore Exam Track'
  },
  {
    id: 'awareness',
    label: '03. Public Awareness',
    icon: Megaphone,
    accent: 'text-teal-600 bg-teal-500/15 border-teal-500/40',
    heading: 'Cyber Safety, RTI & Citizen Literacy',
    desc: 'Practical 15-minute modules on UPI fraud prevention, filing online RTIs, and safe personal finance.',
    sample: 'Module: Cyber Hygiene & Deepfake Prevention',
    cta: 'Start Awareness Module'
  },
  {
    id: 'ai',
    label: '04. AI Use Training',
    icon: Cpu,
    accent: 'text-orange-600 bg-orange-500/15 border-orange-500/40',
    heading: 'Practical AI Models & Prompt Engineering',
    desc: 'Hands-on training in prompt workflows, RAG study assistants, and ethical AI usage for learners.',
    sample: 'Workshop: Prompt Engineering & LLM Fundamentals',
    cta: 'View AI Courses'
  }
];

export default function HomePage({
  t,
  darkMode,
  scrolled,
  UtilityControls,
  openAuth,
  setRole
}) {
  const [selectedTrack, setSelectedTrack] = useState(TRACKS[0]);
  const [quickQuizAnswer, setQuickQuizAnswer] = useState(null);
  const ActiveTrackIcon = selectedTrack.icon;

  return (
    <div
      id="home"
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        darkMode ? 'bg-[#121110] text-stone-100' : 'bg-[#fdfbf7] text-stone-900'
      }`}
    >
      {/* Floating Curved Transparent Navbar */}
      <div className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6">
        <header
          className={`max-w-6xl mx-auto rounded-2xl px-5 h-16 flex items-center justify-between gap-4 border transition-all duration-300 ${
            scrolled
              ? darkMode
                ? 'bg-[#1c1a17]/80 backdrop-blur-md border-amber-500/30 shadow-lg'
                : 'bg-white/75 backdrop-blur-md border-amber-300/70 shadow-md'
              : darkMode
                ? 'bg-transparent border-stone-700/60'
                : 'bg-transparent border-amber-300/60'
          }`}
        >
          <a href="#home" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center text-white shadow-xs">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-lg tracking-tight">{t.brand}</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
            <a href="#home" className="hover:text-amber-600 transition">Home</a>
            <a href="#about" className="hover:text-amber-600 transition">About</a>
            <a href="#library-tracks" className="hover:text-emerald-600 transition">Digital Library</a>
            <a href="#practice" className="hover:text-amber-600 transition">Mock Practice</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <UtilityControls />
            <button
              onClick={() => openAuth('login')}
              className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-2 rounded-full text-xs sm:text-sm shadow-xs transition cursor-pointer"
            >
              {t.loginBtn}
            </button>
          </div>
        </header>
      </div>

      {/* Left-Aligned Split Hero */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-6 pt-32 pb-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 text-left space-y-5">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border ${
                  darkMode
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                    : 'bg-amber-100/80 border-amber-300 text-amber-800'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Digital Library • UPSC/MPSC • Awareness • AI Training</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
                {t.heroTitle}
              </h1>

              <p className={`text-base sm:text-lg max-w-xl leading-relaxed ${
                darkMode ? 'text-stone-400' : 'text-stone-600'
              }`}>
                {t.heroSub}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => openAuth('register')}
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-sm transition cursor-pointer"
                >
                  Start Learning Free
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => openAuth('login')}
                  className={`font-bold px-6 py-3 rounded-xl text-sm border-2 transition cursor-pointer ${
                    darkMode
                      ? 'bg-stone-900 border-amber-500/40 hover:border-amber-400 text-amber-300'
                      : 'bg-white border-amber-400 hover:bg-amber-50 text-amber-900'
                  }`}
                >
                  Role Demo Login
                </button>
              </div>

              <div className={`pt-6 border-t grid grid-cols-3 gap-4 max-w-lg ${ darkMode ? 'border-stone-800' : 'border-amber-200/80' }`}> <div> <p className="text-lg font-extrabold text-amber-600">NCERT 6–12</p> <p className={`text-xs ${darkMode ? 'text-stone-400' : 'text-stone-500'}`}>Digital E-Books</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-emerald-600">90% Gate</p>
                  <p className={`text-xs ${darkMode ? 'text-stone-400' : 'text-stone-500'}`}>Watch Discipline</p> </div> <div> <p className="text-lg font-extrabold text-orange-600">4 Portals</p> <p className={`text-xs ${darkMode ? 'text-stone-400' : 'text-stone-500'}`}>Role-Based Access</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <div className="lg:col-span-5">
              <div
                className={`rounded-2xl border-2 p-6 shadow-sm space-y-5 ${
                  darkMode ? 'bg-[#1c1a17] border-amber-500/30' : 'bg-white border-amber-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-65">
                    Interactive Catalog Preview
                  </span>
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Live Demo
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {TRACKS.map((tr) => (
                    <button
                      key={tr.id}
                      onClick={() => setSelectedTrack(tr)}
                      className={`p-2.5 rounded-xl border-2 text-left text-xs font-bold transition cursor-pointer ${
                        selectedTrack.id === tr.id
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-2xs'
                          : darkMode
                            ? 'bg-stone-900 border-stone-700 text-stone-300 hover:border-amber-500/50'
                            : 'bg-amber-50/50 border-amber-200 text-stone-700 hover:border-amber-400'
                      }`}
                    >
                      {tr.label}
                    </button>
                  ))}
                </div>

                <div className={`p-4 rounded-xl border space-y-3 ${
                  darkMode ? 'bg-stone-900/90 border-stone-700' : 'bg-[#fdfbf7] border-amber-200'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${selectedTrack.accent}`}>
                      <ActiveTrackIcon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-sm">{selectedTrack.heading}</h3>
                  </div>

                  <p className={`text-xs leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    {selectedTrack.desc}
                  </p>

                  <div className={`flex items-center gap-2 text-[11px] font-semibold px-3 py-2 rounded-lg border ${ darkMode ? 'bg-[#121110] border-stone-700 text-stone-300' : 'bg-white border-emerald-200 text-stone-700' }`}> <FileText className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> <span className="truncate">{selectedTrack.sample}</span> </div> </div>  <button onClick={() => openAuth('login')} className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-bold py-2.5 rounded-xl text-xs transition cursor-pointer" > <Play className="w-3.5 h-3.5" /> {selectedTrack.cta} </button> </div> </div> </div> </section>  {/* About & 4 Bordered Use Case Cards */} <section id="about" className="max-w-6xl mx-auto px-6 py-12"> <div id="library-tracks" className="mb-8 text-left max-w-2xl"> <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600"> About The Platform </span> <h2 className="text-2xl sm:text-3xl font-extrabold mt-1"> One Unified Portal for Books, Exams, Awareness & AI </h2> <p className={`text-sm mt-2 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
              Built to combine a structured digital library with disciplined video learning, live faculty batches, and trilingual accessibility.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRACKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className={`p-6 rounded-2xl border-2 text-left transition ${
                    darkMode
                      ? 'bg-[#1c1a17] border-stone-700 hover:border-amber-500/60'
                      : 'bg-white border-amber-200/90 hover:border-emerald-500 shadow-2xs'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${item.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base mb-1.5">{item.heading}</h3>
                  <p className={`text-xs leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Practice Card */}
        <section id="practice" className="max-w-6xl mx-auto px-6 pb-20">
          <div
            className={`rounded-2xl border-2 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
              darkMode
                ? 'bg-[#1c1a17] border-emerald-500/30'
                : 'bg-white border-emerald-300 shadow-2xs'
            }`}
          >
            <div className="space-y-2 max-w-xl text-left">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-500/15 px-2.5 py-1 rounded-md">
                Quick Practice Question
              </span>
              <h3 className="text-base sm:text-lg font-bold pt-1">
                Which Article of the Indian Constitution grants the Right to Constitutional Remedies?
              </h3>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Article 19', 'Article 21', 'Article 32', 'Article 44'].map((opt) => {
                  const isPicked = quickQuizAnswer === opt;
                  const isCorrect = opt === 'Article 32';
                  return (
                    <button
                      key={opt}
                      onClick={() => setQuickQuizAnswer(opt)}
                      className={`px-3.5 py-1.5 rounded-lg border-2 text-xs font-bold transition cursor-pointer ${
                        isPicked
                          ? isCorrect
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-rose-600 text-white border-rose-600'
                          : darkMode
                            ? 'bg-stone-900 border-stone-700 text-stone-300 hover:border-amber-500'
                            : 'bg-amber-50/60 border-amber-200 text-stone-800 hover:border-amber-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quickQuizAnswer && (
                <p className={`text-xs font-semibold pt-1 ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                  {quickQuizAnswer === 'Article 32'
                    ? 'Correct! Log in to access full timed UPSC & MPSC Question Bank mock tests.'
                    : 'Incorrect — the right answer is Article 32. Log in to practice full mock tests.'}
                </p>
              )}
            </div>

            <button
              onClick={() => openAuth('register')}
              className="shrink-0 text-xs font-bold text-amber-600 hover:underline flex items-center gap-1.5 cursor-pointer"
            >
              Open Full Question Bank
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      </main>

      {/* Multi-Column Footer */}
      <footer
        className={`border-t-2 ${
          darkMode
            ? 'bg-[#1c1a17] border-stone-800 text-stone-300'
            : 'bg-amber-50/70 border-amber-200 text-stone-700'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center text-white">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base">{t.brand}</span>
            </div>
            <p className="text-xs opacity-75 leading-relaxed">
              Trilingual Digital Library, Competitive Exam Preparation, Citizen Awareness & AI Skill Training Portal.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-amber-600 mb-3">Core Modules</h4>
            <ul className="space-y-2 text-xs opacity-80">
              <li><a href="#library-tracks" className="hover:underline">NCERT Digital Library</a></li>
              <li><a href="#library-tracks" className="hover:underline">UPSC & MPSC Foundation</a></li>
              <li><a href="#library-tracks" className="hover:underline">Public Awareness Drives</a></li>
              <li><a href="#library-tracks" className="hover:underline">AI Use Training Models</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-600 mb-3">Portal Access</h4>
            <ul className="space-y-2 text-xs opacity-80">
              <li><button onClick={() => { setRole('STUDENT'); openAuth('login'); }} className="hover:underline cursor-pointer">Student Dashboard</button></li>
              <li><button onClick={() => { setRole('TEACHER'); openAuth('login'); }} className="hover:underline cursor-pointer">Teacher Portal</button></li>
              <li><button onClick={() => { setRole('GUEST_LECTURER'); openAuth('login'); }} className="hover:underline cursor-pointer">Guest Lecturer Access</button></li>
              <li><button onClick={() => { setRole('ADMIN'); openAuth('login'); }} className="hover:underline cursor-pointer">Admin Monitor</button></li>
            </ul>
          </div>

          <div className="space-y-2 text-xs opacity-80">
            <h4 className="font-bold text-xs uppercase tracking-wider text-amber-600 mb-3">Helpdesk & Support</h4>
            <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-emerald-600" /> support@edubharat.in</p>
            <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-emerald-600" /> 1800-120-4589 (Toll Free)</p>
            <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-emerald-600" /> Maharashtra, India</p>
          </div>
        </div>

        <div className={`border-t py-4 px-6 text-center text-xs opacity-70 ${
          darkMode ? 'border-stone-800' : 'border-amber-200/80'
        }`}>
          © 2026 {t.brand}. All Rights Reserved • Available in English, हिंदी & मराठी
        </div>
      </footer>
    </div>
  );
}