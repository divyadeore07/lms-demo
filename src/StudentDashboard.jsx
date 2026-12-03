import React, { useState, useEffect } from 'react';
import {
  LayoutGrid, Play, FileText, Landmark, Cpu, Megaphone, ClipboardList,
  Newspaper, BarChart3, Lock, CheckCircle, CreditCard, Clock, BookOpen,
  Award, Bot, Send
} from 'lucide-react';
import {
  DIGITAL_LIBRARY_ITEMS,
  QUESTION_BANK,
  AWARENESS_MODULES,
  CURRENT_AFFAIRS_LIST
} from './lmsData';

export default function StudentDashboard({ lectures, setLectures, userName, darkMode = false }) {
  const [tab, setTab] = useState('overview');
  const [paidUnlocked, setPaidUnlocked] = useState({});
  const [selectedBook, setSelectedBook] = useState(null);

  // Test Series State
  const [testStarted, setTestStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // AI Policy & Study Doubt Assistant
  const [aiQuery, setAiQuery] = useState('');
  const [aiReply, setAiReply] = useState(
    'Namaste! Ask me about any Indian Constitution Article, MPSC/UPSC syllabus topic, or AI prompt technique.'
  );

  useEffect(() => {
    if (!testStarted || submitted) return;
    const t = setInterval(() => setTimeLeft((p) => (p > 0 ? p - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [testStarted, submitted]);

  const simulateWatch = (id) => {
    setLectures((prev) =>
      prev.map((l) => (l.id === id ? { ...l, progress: Math.min(100, l.progress + 30) } : l))
    );
  };

  const unlockPaidLecture = (lec) => {
    if (window.confirm(`Payment Gateway:\nCourse: ${lec.title}\nFee: ₹${lec.price}\n\nProceed with payment?`)) {
      setPaidUnlocked((prev) => ({ ...prev, [lec.id]: true }));
    }
  };

  const handleAskAI = (e) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    const q = aiQuery.toLowerCase();
    if (q.includes('32') || q.includes('writ')) {
      setAiReply('Article 32 (Right to Constitutional Remedies) allows citizens to move the Supreme Court directly for enforcement of Fundamental Rights via 5 writs.');
    } else if (q.includes('mpsc') || q.includes('syllabus')) {
      setAiReply('MPSC Rajyaseva & Combine require Maharashtra State Board (Balbharati) books + NCERTs for Prelims, followed by descriptive Mains papers.');
    } else {
      setAiReply(`Verified Study Summary for "${aiQuery}": Refer to Digital Library Module 1 & attempt the Question Bank mock test to reinforce this concept.`);
    }
    setAiQuery('');
  };

  const score = QUESTION_BANK.reduce((acc, q) => (answers[q.id] === q.answer ? acc + 1 : acc), 0);

  const TABS = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutGrid },
    { id: 'library', label: 'Digital Library', icon: BookOpen },
    { id: 'courses', label: 'Lectures (90% Gate)', icon: Play },
    { id: 'exams', label: 'UPSC / MPSC Hub', icon: Landmark },
    { id: 'ai', label: 'AI Study Assistant', icon: Cpu },
    { id: 'awareness', label: 'Public Awareness', icon: Megaphone },
    { id: 'tests', label: 'Test Series', icon: ClipboardList },
    { id: 'affairs', label: 'Current Affairs', icon: Newspaper },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'attendance', label: 'Attendance & Grades', icon: BarChart3 },
  ];

  // Minimalist Study Surface Tokens
  const surface = darkMode
    ? 'bg-[#1a1917] border-stone-800 text-stone-100'
    : 'bg-white border-stone-200/90 text-stone-800 shadow-2xs';

  const subtleBox = darkMode
    ? 'bg-[#141312] border-stone-800 text-stone-300'
    : 'bg-[#faf9f6] border-stone-200/80 text-stone-700';

  const mutedText = darkMode ? 'text-stone-400' : 'text-stone-500';

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start">
      {/* LEFT VERTICAL CURVED SIDEBAR */}
      <aside
        className={`w-full lg:w-64 shrink-0 rounded-3xl border p-3.5 lg:sticky lg:top-24 transition-colors ${surface}`}
      >
        <div className="px-3 py-2 mb-2 border-b border-stone-200/60 dark:border-stone-800">
          <p className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
            Study Workspace
          </p>
          <p className="text-sm font-bold truncate mt-0.5">{userName}</p>
        </div>

        <nav className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
          {TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer text-left ${
                  active
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : darkMode
                      ? 'text-stone-300 hover:bg-stone-800/70'
                      : 'text-stone-600 hover:bg-stone-100/80 hover:text-stone-900'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-emerald-700 dark:text-emerald-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* RIGHT MAIN CONTENT AREA */}
      <div className="flex-1 w-full min-w-0 space-y-6">
        {/* OVERVIEW + SEQUENTIAL LECTURES */}
        {(tab === 'overview' || tab === 'courses') && (
          <div className="space-y-6">
            {/* Minimalist Stat Cards */}
            <div className="grid sm:grid-cols-4 gap-4">
              {[
                { label: 'Learner ID', val: 'EDU-8841', sub: 'Active Batch' },
                { label: 'Attendance', val: '92%', sub: '23 / 25 Sessions' },
                { label: 'Mock Score', val: '86%', sub: 'Rank #14' },
                { label: 'Certificates', val: '2 Earned', sub: 'Verified' },
              ].map((s, i) => (
                <div key={i} className={`p-4 rounded-2xl border ${surface}`}>
                  <p className={`text-xs font-medium ${mutedText}`}>{s.label}</p>
                  <p className="text-xl font-bold mt-1">{s.val}</p>
                  <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 mt-1">{s.sub}</p>
                </div>
              ))}
            </div>

            {/* Sequential Video Lectures */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-bold text-base">
                  Sequential Lectures (90% Watch-Time Gate)
                </h2>
                <span className={`border text-[11px] px-3 py-1 rounded-full font-medium ${subtleBox}`}>
                  Required: ≥ 90% Watch-Time
                </span>
              </div>

              {lectures.map((lec, idx) => {
                const prevDone = idx === 0 ? 100 : lectures[idx - 1].progress;
                const seqLocked = prevDone < 90;
                const payLocked = lec.isPaid && !paidUnlocked[lec.id];

                return (
                  <div key={lec.id} className={`p-4 rounded-2xl border ${surface}`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        {seqLocked || payLocked ? (
                          <Lock className={`w-4 h-4 mt-1 ${mutedText}`} />
                        ) : lec.progress >= 90 ? (
                          <CheckCircle className="w-4 h-4 text-emerald-600 mt-1" />
                        ) : (
                          <Play className="w-4 h-4 text-emerald-700 mt-1" />
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${subtleBox}`}>
                              {lec.category}
                            </span>
                            <h3 className="font-semibold text-sm">{lec.title}</h3>
                            {lec.isPaid && (
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                                ₹{lec.price}
                              </span>
                            )}
                          </div>
                          <p className={`text-xs mt-1 ${mutedText}`}>
                            {lec.instructor} • {lec.duration} • Progress: <strong className="font-semibold">{lec.progress}%</strong>
                          </p>
                          {seqLocked && (
                            <p className="text-xs text-rose-500 mt-1">
                              Complete 90% of Lecture #{idx} to unlock.
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        {payLocked ? (
                          <button
                            onClick={() => unlockPaidLecture(lec)}
                            className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 dark:bg-stone-200 dark:text-stone-900 text-white font-semibold px-3.5 py-1.5 rounded-xl text-xs cursor-pointer"
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            Unlock ₹{lec.price}
                          </button>
                        ) : !seqLocked ? (
                          <button
                            onClick={() => simulateWatch(lec.id)}
                            className="bg-emerald-700 hover:bg-emerald-600 text-white font-semibold px-3.5 py-1.5 rounded-xl text-xs cursor-pointer"
                          >
                            Watch (+30%)
                          </button>
                        ) : null}
                      </div>
                    </div>

                    <div className={`w-full h-1.5 rounded-full mt-3 overflow-hidden ${darkMode ? 'bg-stone-800' : 'bg-stone-100'}`}>
                      <div
                        className="h-full bg-emerald-600 transition-all"
                        style={{ width: `${lec.progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* DIGITAL LIBRARY */}
        {tab === 'library' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base">Digital Library & NCERT E-Books</h2>
              <span className={`text-xs ${mutedText}`}>{DIGITAL_LIBRARY_ITEMS.length} Verified Resources</span>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {DIGITAL_LIBRARY_ITEMS.map((book) => (
                <div key={book.id} className={`p-5 rounded-2xl border flex flex-col justify-between ${surface}`}>
                  <div>
                    <div className="flex justify-between items-center">
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border ${subtleBox}`}>
                        {book.category}
                      </span>
                      <span className={`text-xs ${mutedText}`}>
                        {book.pages} • {book.lang}
                      </span>
                    </div>
                    <h3 className="font-bold text-base mt-3">{book.title}</h3>
                    <p className={`text-xs mt-1.5 leading-relaxed ${mutedText}`}>{book.summary}</p>
                  </div>

                  <button
                    onClick={() => setSelectedBook(book)}
                    className="mt-4 w-fit flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Read E-Book
                  </button>
                </div>
              ))}
            </div>

            {selectedBook && (
              <div className={`p-5 rounded-2xl border ${subtleBox}`}>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-sm">Reader: {selectedBook.title}</h4>
                  <button onClick={() => setSelectedBook(null)} className="text-xs font-semibold text-rose-500 cursor-pointer">
                    Close
                  </button>
                </div>
                <p className="text-xs leading-relaxed">
                  {selectedBook.summary} Formatted for distraction-free desktop and mobile reading.
                </p>
              </div>
            )}
          </div>
        )}

        {/* UPSC / MPSC HUB */}
        {tab === 'exams' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div className={`p-6 rounded-2xl border ${surface}`}>
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">STATE PUBLIC SERVICE</span>
              <h3 className="font-bold text-lg mt-1">MPSC Rajyaseva & Combine</h3>
              <ul className={`text-xs space-y-2 mt-3 ${mutedText}`}>
                <li>• Prelims Paper I (GS) & Paper II (CSAT) Bilingual Tests</li>
                <li>• Maharashtra History, Geography & Polity Notes</li>
                <li>• Daily Marathi + English Current Affairs Digest</li>
              </ul>
              <button onClick={() => setTab('tests')} className="mt-5 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer">
                Start MPSC Mock Test
              </button>
            </div>
            <div className={`p-6 rounded-2xl border ${surface}`}>
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">UNION PUBLIC SERVICE</span>
              <h3 className="font-bold text-lg mt-1">UPSC Civil Services Foundation</h3>
              <ul className={`text-xs space-y-2 mt-3 ${mutedText}`}>
                <li>• Class 6–12 NCERT Integrated Video Lectures</li>
                <li>• GS Paper I–IV Mains Answer Writing & Ethics Notes</li>
                <li>• Timed Question Bank Practice</li>
              </ul>
              <button onClick={() => setTab('library')} className="mt-5 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer">
                Open NCERT Books
              </button>
            </div>
          </div>
        )}

        {/* AI USE TRAINING + BUILT-IN AI DOUBT ASSISTANT */}
        {tab === 'ai' && (
          <div className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div className={`p-5 rounded-2xl border ${surface}`}>
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border ${subtleBox}`}>MODULE A • ₹499</span>
                <h3 className="font-bold text-base mt-3">Prompt Engineering & Study Assistants</h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${mutedText}`}>
                  Summarize NCERT chapters safely, generate flashcards, and verify facts accurately.
                </p>
                <button onClick={() => setTab('courses')} className="mt-4 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer">
                  Open Lecture
                </button>
              </div>
              <div className={`p-5 rounded-2xl border ${surface}`}>
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border ${subtleBox}`}>MODULE B • ₹799</span>
                <h3 className="font-bold text-base mt-3">AI Model Training & RAG Basics</h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${mutedText}`}>
                  Hands-on dataset preparation, Retrieval-Augmented Generation, and model evaluation.
                </p>
                <button onClick={() => setTab('courses')} className="mt-4 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer">
                  Open Workshop
                </button>
              </div>
            </div>

            <div className={`p-5 rounded-2xl border space-y-3 ${surface}`}>
              <div className="flex items-center gap-2 font-bold text-sm">
                <Bot className="w-4 h-4 text-emerald-600" />
                <span>AI Study Doubt Assistant</span>
              </div>
              <div className={`p-3.5 rounded-xl border text-xs leading-relaxed ${subtleBox}`}>
                {aiReply}
              </div>
              <form onSubmit={handleAskAI} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask e.g. 'What is Article 32?' or 'MPSC syllabus'"
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  className={`flex-1 px-3.5 py-2 rounded-xl border text-xs focus:outline-none ${
                    darkMode ? 'bg-stone-900 border-stone-700 text-stone-100' : 'bg-white border-stone-300 text-stone-900'
                  }`}
                />
                <button type="submit" className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded-xl text-xs cursor-pointer">
                  <Send className="w-3.5 h-3.5" />
                  Ask
                </button>
              </form>
            </div>
          </div>
        )}

        {/* PUBLIC AWARENESS */}
        {tab === 'awareness' && (
          <div className="grid md:grid-cols-3 gap-4">
            {AWARENESS_MODULES.map((m) => (
              <div key={m.id} className={`p-5 rounded-2xl border ${surface}`}>
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border ${subtleBox}`}>
                  {m.tag} • {m.duration}
                </span>
                <h3 className="font-bold text-sm mt-3">{m.title}</h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${mutedText}`}>{m.points}</p>
              </div>
            ))}
          </div>
        )}

        {/* TEST SERIES */}
        {tab === 'tests' && (
          <div className={`p-6 rounded-2xl border ${surface}`}>
            {!testStarted ? (
              <div className="text-center py-6">
                <Clock className="w-9 h-9 text-emerald-700 mx-auto mb-2" />
                <h3 className="font-bold text-lg">Question Bank Mock Test</h3>
                <p className={`text-xs mt-1 mb-4 ${mutedText}`}>
                  Timed MCQ evaluation covering Polity, State Policy & AI Literacy.
                </p>
                <button
                  onClick={() => { setTestStarted(true); setSubmitted(false); setAnswers({}); setTimeLeft(600); }}
                  className="bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  Start Timed Test
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex justify-between items-center border-b border-stone-200 dark:border-stone-800 pb-3">
                  <span className="font-bold text-sm">Question Bank • {QUESTION_BANK.length} MCQs</span>
                  <span className={`border font-mono text-xs font-semibold px-3 py-1 rounded-lg ${subtleBox}`}>
                    {Math.floor(timeLeft / 60)}:{timeLeft % 60 < 10 ? '0' : ''}{timeLeft % 60}
                  </span>
                </div>

                {QUESTION_BANK.map((q, i) => (
                  <div key={q.id} className="space-y-2">
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Q{i + 1} • {q.subject}</p>
                    <p className="text-sm font-semibold">{q.question}</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <label
                          key={opt}
                          className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-medium cursor-pointer ${
                            answers[q.id] === opt
                              ? 'border-emerald-600 bg-emerald-500/10'
                              : darkMode ? 'border-stone-800' : 'border-stone-200'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${q.id}`}
                            disabled={submitted}
                            checked={answers[q.id] === opt}
                            onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                    {submitted && (
                      <p className={`text-xs p-2.5 rounded-xl ${
                        answers[q.id] === q.answer ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-500'
                      }`}>
                        {answers[q.id] === q.answer ? 'Correct.' : `Correct Answer: ${q.answer}.`} {q.explanation}
                      </p>
                    )}
                  </div>
                ))}

                {!submitted ? (
                  <button
                    onClick={() => setSubmitted(true)}
                    className="bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
                  >
                    Submit Test
                  </button>
                ) : (
                  <div className="p-4 rounded-xl bg-emerald-700 text-white flex items-center justify-between">
                    <span className="font-semibold text-sm">Score: {score} / {QUESTION_BANK.length}</span>
                    <button onClick={() => setTestStarted(false)} className="text-xs font-semibold underline cursor-pointer">
                      Retake
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* CURRENT AFFAIRS */}
        {tab === 'affairs' && (
          <div className="space-y-3">
            {CURRENT_AFFAIRS_LIST.map((item) => (
              <div key={item.id} className={`p-5 rounded-2xl border ${surface}`}>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">{item.tag}</span>
                  <span className={mutedText}>• {item.date}</span>
                </div>
                <h3 className="font-bold text-base mt-1">{item.title}</h3>
                <p className={`text-xs mt-1 ${mutedText}`}>{item.detail}</p>
              </div>
            ))}
          </div>
        )}

        {/* CERTIFICATES */}
        {tab === 'certificates' && (
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { id: "CERT-IN-9042", course: "Indian Constitution & Polity Foundation (90% Watch Verified)", date: "Dec 2026" },
              { id: "CERT-AI-3319", course: "Public Cyber Hygiene & UPI Fraud Awareness Certification", date: "Nov 2026" },
            ].map((cert) => (
              <div key={cert.id} className={`p-6 rounded-2xl border ${surface}`}>
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${subtleBox}`}>
                      VERIFIED CREDENTIAL
                    </span>
                    <h3 className="font-bold text-base mt-2.5">{cert.course}</h3>
                    <p className={`text-xs mt-1 ${mutedText}`}>Awarded to: <strong>{userName}</strong></p>
                    <p className={`text-[11px] font-mono mt-1 ${mutedText}`}>ID: {cert.id} • {cert.date}</p>
                  </div>
                  <Award className="w-8 h-8 text-emerald-700 shrink-0" />
                </div>
                <button
                  onClick={() => window.print()}
                  className="mt-4 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer"
                >
                  Download / Print Certificate
                </button>
              </div>
            ))}
          </div>
        )}

        {/* ATTENDANCE & PERFORMANCE */}
        {tab === 'attendance' && (
          <div className={`p-6 rounded-2xl border space-y-4 ${surface}`}>
            <h3 className="font-bold text-base">Attendance & Performance Summary</h3>
            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              <div className={`p-4 rounded-2xl border ${subtleBox}`}>
                <p className={mutedText}>Live Class Attendance</p>
                <p className="text-2xl font-bold mt-1">92%</p>
                <p className="mt-1 text-emerald-700 dark:text-emerald-400">23 of 25 sessions attended</p>
              </div>
              <div className={`p-4 rounded-2xl border ${subtleBox}`}>
                <p className={mutedText}>Watch-Time Compliance</p>
                <p className="text-2xl font-bold mt-1">90%+</p>
                <p className="mt-1 text-emerald-700 dark:text-emerald-400">Sequential threshold met</p>
              </div>
              <div className={`p-4 rounded-2xl border ${subtleBox}`}>
                <p className={mutedText}>Question Bank Accuracy</p>
                <p className="text-2xl font-bold mt-1">86%</p>
                <p className="mt-1 text-emerald-700 dark:text-emerald-400">Top 10% in batch</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}