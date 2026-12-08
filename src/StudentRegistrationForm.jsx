import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  GraduationCap,
  Target,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Lock,
  Sparkles,
  Check,
} from 'lucide-react';

const MAIN_EXAM_TRACKS = [
  {
    id: 'upsc',
    label: 'UPSC (Civil Services & Central)',
    tag: 'Vertical 1 • Central',
  },
  {
    id: 'ssc',
    label: 'SSC (CGL, CHSL, MTS, GD, JE)',
    tag: 'Vertical 2 • Central',
  },
  {
    id: 'mpsc',
    label: 'MPSC & Maharashtra State Exams',
    tag: 'Vertical 3 • State',
  },
  {
    id: 'banking',
    label: 'Banking & Insurance (IBPS, SBI, RBI, LIC)',
    tag: 'Vertical 4 • Banking',
  },
  {
    id: 'rrb',
    label: 'RRB Railways (NTPC, Group D, ALP, JE)',
    tag: 'Vertical 5 • Railways',
  },
  {
    id: 'defence',
    label: 'Defence & Armed Forces (NDA, CDS, AFCAT)',
    tag: 'Vertical 6 • Defence',
  },
  {
    id: 'teaching',
    label: 'Teaching & Eligibility (CTET, MAHA-TET, NET)',
    tag: 'Vertical 7 • Teaching',
  },
  {
    id: 'gate',
    label: 'GATE & Technical PSUs (ISRO, DRDO, BARC)',
    tag: 'Vertical 7 • PSU',
  },
];

export default function StudentRegistrationForm({ darkMode = false, onSubmit }) {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    dob: '',
    gender: '',
    aadhaar_number: '',
    social_category: '',
    highest_qualification: '',
    stream: '',
    targeted_exams: [],
    dpdp_consent: false,
  });

  // Password validation rules
  const passwordChecks = {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    number: /[0-9]/.test(formData.password),
    special: /[!@#$%^&*(),.?":{}|<>_\-\\[\]/~`+=;]/.test(formData.password),
  };
  const isPasswordValid = Object.values(passwordChecks).every(Boolean);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setErrorMsg('');
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleAadhaarChange = (e) => {
    setErrorMsg('');
    const digits = e.target.value.replace(/\D/g, '').slice(0, 12);
    setFormData((prev) => ({ ...prev, aadhaar_number: digits }));
  };

  const allTrackLabels = MAIN_EXAM_TRACKS.map((t) => t.label);
  const isAllExamsSelected =
    allTrackLabels.length > 0 &&
    formData.targeted_exams.length === allTrackLabels.length;

  const handleSelectAllExams = (checked) => {
    setErrorMsg('');
    setFormData((prev) => ({
      ...prev,
      targeted_exams: checked ? [...allTrackLabels] : [],
    }));
  };

  const toggleExam = (examLabel) => {
    setErrorMsg('');
    setFormData((prev) => {
      const exists = prev.targeted_exams.includes(examLabel);
      return {
        ...prev,
        targeted_exams: exists
          ? prev.targeted_exams.filter((item) => item !== examLabel)
          : [...prev.targeted_exams, examLabel],
      };
    });
  };

  const getMaskedAadhaar = (rawDigits) => {
    if (rawDigits.length !== 12) return '';
    return `XXXX-XXXX-${rawDigits.slice(-4)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isPasswordValid) {
      setErrorMsg(
        'Password must contain at least 8 characters, 1 uppercase letter, 1 number, and 1 special character.'
      );
      return;
    }

    if (formData.aadhaar_number.length !== 12) {
      setErrorMsg('Please enter a valid 12-digit Aadhaar number.');
      return;
    }

    if (formData.targeted_exams.length === 0) {
      setErrorMsg(
        'Please select at least one targeted exam track or choose "All Exams".'
      );
      return;
    }

    if (!formData.dpdp_consent) {
      setErrorMsg(
        'Please accept the data privacy and compliance declaration before registering.'
      );
      return;
    }

    const dbPayload = {
      full_name: formData.full_name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone,
      password: formData.password,
      dob: formData.dob,
      gender: formData.gender,
      aadhaar_masked: getMaskedAadhaar(formData.aadhaar_number),
      social_category: formData.social_category,
      highest_qualification: formData.highest_qualification,
      stream: formData.stream,
      targeted_exams: isAllExamsSelected
        ? ['All Exams', ...formData.targeted_exams]
        : formData.targeted_exams,
      dpdp_consent: formData.dpdp_consent,
    };

    onSubmit?.(dbPayload);
  };

  // EduBharat HomePage-Aligned Civic Theme Tokens
  const cardSurface = darkMode
    ? 'bg-[#171A21] border-slate-800 text-slate-100'
    : 'bg-white border-slate-200/90 text-[#0F172A] shadow-2xs';

  const insetSurface = darkMode
    ? 'bg-[#12151B] border-slate-800 text-slate-300'
    : 'bg-[#F4F1EA] border-slate-200/80 text-slate-800';

  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';

  const labelClass = 'block text-xs font-extrabold tracking-tight';
  const subLabelClass = `block text-[11px] mb-1.5 ${mutedText}`;

  const inputClass = `w-full px-3.5 py-2.5 rounded-xl border text-sm transition focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] ${
    darkMode
      ? 'bg-[#12151B] border-slate-700 text-slate-100 placeholder:text-slate-500'
      : 'bg-[#FAF8F3]/80 border-slate-300/90 text-[#0F172A] placeholder:text-slate-400 focus:bg-white'
  }`;

  return (
    <form
      onSubmit={handleSubmit}
      className="edubharat-bilingual-font space-y-5 text-left"
    >
      {/* Civic Tricolor Top Accent Strip */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#D97706] via-[#1E3A8A] to-[#15803D]"
      />

      {/* Top Form Header Banner */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          darkMode
            ? 'bg-gradient-to-r from-[#171D2B] via-[#14201C] to-[#231B14] border-slate-800'
            : 'bg-gradient-to-r from-[#EEF2FF] via-[#EFF7F1] to-[#FDF5EB] border-amber-200/80'
        }`}
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706] dark:text-amber-400" />
            <span>EduBharat Student Onboarding</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold leading-snug">
            Create Your Personalized Exam &amp; Digital Library Account
          </h3>
          <p className={`text-xs ${mutedText}`}>
            Unlock NCERT &amp; Balbharati bookshelves, mock drills, and tailored
            exam eligibility alerts.
          </p>
        </div>

        <span
          className={`shrink-0 self-start sm:self-center px-3 py-1.5 rounded-xl border text-[11px] font-extrabold ${
            darkMode
              ? 'bg-emerald-950/55 border-emerald-500/35 text-emerald-200'
              : 'bg-white/90 border-[#15803D]/30 text-[#15803D]'
          }`}
        >
          4 Quick Sections
        </span>
      </div>

      {/* Validation Error Alert */}
      {errorMsg && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Section 01: Account & Login Credentials */}
      <div className={`rounded-2xl border p-5 space-y-4 ${cardSurface}`}>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#1E3A8A]/10 border border-[#1E3A8A]/30 text-[#1E3A8A] dark:text-blue-300 flex items-center justify-center">
              <User className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                01. Account &amp; Login Credentials
              </h4>
              <p className={`text-[11px] ${mutedText}`}>
                Official student profile &amp; secure portal sign-in details
              </p>
            </div>
          </div>
          <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-300">
            Required
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Full Name *</label>
            <span className={subLabelClass}>
              As printed on your Class 10 (SSC) marksheet
            </span>
            <input
              name="full_name"
              placeholder="e.g., Aarav Rajesh Sharma"
              value={formData.full_name}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Email Address *</label>
            <span className={subLabelClass}>
              Used for portal login, OTP verification &amp; exam alerts
            </span>
            <input
              type="email"
              name="email"
              placeholder="e.g., aarav.sharma@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Mobile Number *</label>
            <span className={subLabelClass}>
              Valid 10-digit Indian mobile number
            </span>
            <input
              type="tel"
              name="phone"
              placeholder="e.g., 9876543210"
              pattern="[6-9][0-9]{9}"
              value={formData.phone}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Create Password *</label>
            <span className={subLabelClass}>
              Include uppercase, number &amp; special character
            </span>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="e.g., EduBharat@2026"
                value={formData.password}
                onChange={handleChange}
                required
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 opacity-65 hover:opacity-100 cursor-pointer"
                title={showPassword ? 'Hide Password' : 'Show Password'}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Live Password Strength Indicators */}
            <div className="grid grid-cols-2 gap-1.5 mt-2.5 text-[11px]">
              {[
                { ok: passwordChecks.length, text: 'Min 8 characters' },
                { ok: passwordChecks.uppercase, text: '1 Uppercase (A–Z)' },
                { ok: passwordChecks.number, text: '1 Number (0–9)' },
                { ok: passwordChecks.special, text: '1 Special (@#$%&*)' },
              ].map((rule) => (
                <span
                  key={rule.text}
                  className={`inline-flex items-center gap-1 ${
                    rule.ok
                      ? 'text-[#15803D] dark:text-emerald-400 font-bold'
                      : mutedText
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full inline-flex items-center justify-center text-[9px] ${
                      rule.ok
                        ? 'bg-[#15803D] text-white'
                        : 'bg-slate-400/20'
                    }`}
                  >
                    {rule.ok ? <Check className="w-2.5 h-2.5" /> : '•'}
                  </span>
                  {rule.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 02: Personal Identity & Reservation Category */}
      <div className={`rounded-2xl border p-5 space-y-4 ${cardSurface}`}>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#15803D]/12 border border-[#15803D]/30 text-[#15803D] dark:text-emerald-300 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#15803D] dark:text-emerald-400">
                02. Personal Identity &amp; Reservation Category
              </h4>
              <p className={`text-[11px] ${mutedText}`}>
                Used for Central &amp; Maharashtra age-limit and category
                eligibility checks
              </p>
            </div>
          </div>
          <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-[#15803D]/12 text-[#15803D] dark:text-emerald-300">
            Required
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Date of Birth *</label>
            <span className={subLabelClass}>Calculates exam age eligibility</span>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Gender *</label>
            <span className={subLabelClass}>As per official records</span>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="" disabled>
                -- Choose Gender --
              </option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Transgender">Transgender</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Social Category *</label>
            <span className={subLabelClass}>
              Central &amp; Maharashtra categories
            </span>
            <select
              name="social_category"
              value={formData.social_category}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="" disabled>
                -- Choose Category --
              </option>
              <option value="Open">General / Open</option>
              <option value="EWS">EWS (Economically Weaker Section)</option>
              <option value="OBC">OBC (Other Backward Class)</option>
              <option value="SC">SC (Scheduled Caste)</option>
              <option value="ST">ST (Scheduled Tribe)</option>
              <option value="VJ-A">VJ-A (Vimukta Jati - A)</option>
              <option value="NT-B">NT-B (Nomadic Tribe - B)</option>
              <option value="NT-C">NT-C (Nomadic Tribe - C)</option>
              <option value="NT-D">NT-D (Nomadic Tribe - D)</option>
              <option value="SBC">SBC (Special Backward Class)</option>
              <option value="SEBC">
                SEBC (Socially &amp; Educationally Backward)
              </option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div>
            <label className={labelClass}>Aadhaar Number (12 Digits) *</label>
            <span className={subLabelClass}>
              Required for candidate verification; full digits are never stored
            </span>
            <input
              type="text"
              inputMode="numeric"
              name="aadhaar_number"
              placeholder="Enter 12-digit Aadhaar number"
              value={formData.aadhaar_number}
              onChange={handleAadhaarChange}
              maxLength={12}
              pattern="[0-9]{12}"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Masked Aadhaar Reference</label>
            <span className={subLabelClass}>
              Privacy-safe format saved to your profile
            </span>
            <div className="relative">
              <input
                type="text"
                readOnly
                value={getMaskedAadhaar(formData.aadhaar_number)}
                placeholder="Auto-generated upon 12-digit entry"
                className={`w-full px-3.5 py-2.5 pr-9 rounded-xl border text-sm font-mono ${insetSurface}`}
              />
              <Lock className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[#15803D] dark:text-emerald-400 opacity-75" />
            </div>
          </div>
        </div>
      </div>

      {/* Section 03: Academic Qualification & Stream */}
      <div className={`rounded-2xl border p-5 space-y-4 ${cardSurface}`}>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-amber-500/12 border border-amber-600/30 text-[#B45309] dark:text-amber-300 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#B45309] dark:text-amber-400">
                03. Academic Qualification &amp; Stream
              </h4>
              <p className={`text-[11px] ${mutedText}`}>
                Matches you with eligible 10th, 12th, Diploma, Graduate &amp; PG
                exams
              </p>
            </div>
          </div>
          <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-amber-500/12 text-[#B45309] dark:text-amber-300">
            Required
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Highest Qualification *</label>
            <span className={subLabelClass}>
              Completed or final-year education level
            </span>
            <select
              name="highest_qualification"
              value={formData.highest_qualification}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="" disabled>
                -- Choose Highest Qualification --
              </option>
              <option value="10th (SSC)">Class 10 (SSC / Matriculation)</option>
              <option value="12th (HSC)">Class 12 (HSC / 10+2)</option>
              <option value="ITI">ITI / Vocational Trade</option>
              <option value="Engineering Diploma">
                Engineering Diploma (Polytechnic)
              </option>
              <option value="Graduate">
                Bachelor&apos;s Degree (Graduate)
              </option>
              <option value="Postgraduate">
                Master&apos;s Degree (Postgraduate)
              </option>
              <option value="Ph.D.">Doctorate (Ph.D.)</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>
              Academic Stream / Discipline *
            </label>
            <span className={subLabelClass}>
              Filters technical, science, law &amp; teaching verticals
            </span>
            <select
              name="stream"
              value={formData.stream}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="" disabled>
                -- Choose Academic Stream --
              </option>
              <option value="Arts">Arts / Humanities</option>
              <option value="Commerce">Commerce / Management</option>
              <option value="Science (PCM)">
                Science (Physics, Chemistry, Maths)
              </option>
              <option value="Science (PCB)">
                Science (Physics, Chemistry, Biology)
              </option>
              <option value="Engineering">
                Engineering / Technology (B.E. / B.Tech)
              </option>
              <option value="Agriculture">Agriculture / Forestry</option>
              <option value="Law">Law (LLB)</option>
              <option value="Medical">Medical / Pharmacy / Nursing</option>
              <option value="Education">Education (D.El.Ed / B.Ed)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section 04: Targeted Exam Verticals */}
      <div className={`rounded-2xl border p-5 space-y-4 ${cardSurface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/70 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#1E3A8A]/10 border border-[#1E3A8A]/30 text-[#1E3A8A] dark:text-blue-300 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
                04. Select Targeted Exam Verticals *
              </h4>
              <p className={`text-[11px] ${mutedText}`}>
                Pick one or more exam tracks, or toggle &ldquo;All Exams&rdquo;
              </p>
            </div>
          </div>

          {/* All Exams Master Toggle */}
          <label
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer transition ${
              isAllExamsSelected
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-2xs'
                : `${insetSurface} hover:border-[#1E3A8A]`
            }`}
          >
            <input
              type="checkbox"
              checked={isAllExamsSelected}
              onChange={(e) => handleSelectAllExams(e.target.checked)}
              className="accent-[#1E3A8A]"
            />
            <span>All Exams ({MAIN_EXAM_TRACKS.length})</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {MAIN_EXAM_TRACKS.map((exam) => {
            const checked = formData.targeted_exams.includes(exam.label);
            return (
              <label
                key={exam.id}
                className={`flex items-center justify-between gap-2.5 p-3 rounded-xl border cursor-pointer transition ${
                  checked
                    ? darkMode
                      ? 'bg-emerald-950/45 border-emerald-500/60 text-emerald-200'
                      : 'bg-emerald-50/90 border-[#15803D] text-emerald-950'
                    : `${insetSurface} hover:border-[#1E3A8A]/60`
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleExam(exam.label)}
                    className="accent-[#15803D] shrink-0"
                  />
                  <span className="text-xs font-bold leading-snug truncate">
                    {exam.label}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded shrink-0 ${
                    checked
                      ? 'bg-[#15803D] text-white'
                      : 'bg-[#1E3A8A]/10 text-[#1E3A8A] dark:text-blue-300'
                  }`}
                >
                  {exam.tag.split('•')[1]?.trim()}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Section 05: DPDP Compliance Declaration */}
      <div className={`rounded-2xl border p-4 ${insetSurface}`}>
        <label className="flex items-start gap-2.5 text-xs cursor-pointer">
          <input
            type="checkbox"
            name="dpdp_consent"
            checked={formData.dpdp_consent}
            onChange={handleChange}
            required
            className="mt-0.5 accent-[#15803D] shrink-0"
          />
          <span className="leading-relaxed">
            <strong className="font-extrabold">
              Compliance &amp; Privacy Declaration *:
            </strong>{' '}
            I consent to the collection and processing of my personal,
            educational, and masked Aadhaar reference details for EduBharat LMS
            account creation, NCERT/Balbharati study mapping, and exam
            eligibility matching in accordance with DPDP Act guidelines.
          </span>
        </label>
      </div>

      {/* Submit CTA */}
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-[#15803D] hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-sm shadow-sm transition cursor-pointer"
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>Complete Student Registration</span>
      </button>
    </form>
  );
}