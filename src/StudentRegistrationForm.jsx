import React, { useState } from 'react';
import {
  User, ShieldCheck, GraduationCap, Target,
  Eye, EyeOff, CheckCircle2, AlertCircle
} from 'lucide-react';

const MAIN_EXAM_TRACKS = [
  'UPSC (Civil Services & Central)',
  'SSC (CGL, CHSL, MTS, GD, JE)',
  'MPSC & Maharashtra State Exams',
  'Banking & Insurance (IBPS, SBI, RBI, LIC)',
  'RRB Railways (NTPC, Group D, ALP, JE)',
  'Defence & Armed Forces (NDA, CDS, AFCAT)',
  'Teaching & Eligibility (CTET, MAHA-TET, NET)',
  'GATE & Technical PSUs (ISRO, DRDO, BARC)'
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

  const isAllExamsSelected =
    MAIN_EXAM_TRACKS.length > 0 &&
    formData.targeted_exams.length === MAIN_EXAM_TRACKS.length;

  const handleSelectAllExams = (checked) => {
    setErrorMsg('');
    setFormData((prev) => ({
      ...prev,
      targeted_exams: checked ? [...MAIN_EXAM_TRACKS] : [],
    }));
  };

  const toggleExam = (exam) => {
    setErrorMsg('');
    setFormData((prev) => {
      const exists = prev.targeted_exams.includes(exam);
      return {
        ...prev,
        targeted_exams: exists
          ? prev.targeted_exams.filter((item) => item !== exam)
          : [...prev.targeted_exams, exam],
      };
    });
  };

  const getMaskedAadhaar = (rawDigits) => {
    if (rawDigits.length !== 12) return '';
    return `[Aadhaar Redacted] XXXX-XXXX-${rawDigits.slice(-4)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isPasswordValid) {
      setErrorMsg('Password must contain at least 8 characters, 1 uppercase letter, 1 number, and 1 special character.');
      return;
    }

    if (formData.aadhaar_number && formData.aadhaar_number.length !== 12) {
      setErrorMsg('Please enter all 12 digits for your Aadhaar number, or leave the field blank.');
      return;
    }

    if (formData.targeted_exams.length === 0) {
      setErrorMsg('Please select at least one targeted exam track or choose "All Exams".');
      return;
    }

    if (!formData.dpdp_consent) {
      setErrorMsg('Please accept the data privacy and compliance declaration before registering.');
      return;
    }

    const maskedValue = getMaskedAadhaar(formData.aadhaar_number);

    const dbPayload = {
      full_name: formData.full_name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone,
      password: formData.password,
      dob: formData.dob,
      gender: formData.gender,
      aadhaar_masked: maskedValue || null,
      social_category: formData.social_category,
      highest_qualification: formData.highest_qualification,
      stream: formData.stream,
      targeted_exams: isAllExamsSelected ? ['All Exams', ...formData.targeted_exams] : formData.targeted_exams,
      dpdp_consent: formData.dpdp_consent,
    };

    onSubmit?.(dbPayload);
  };

  const sectionCardClass = `rounded-2xl border p-4 sm:p-5 space-y-4 ${
    darkMode
      ? 'bg-stone-900/60 border-stone-800'
      : 'bg-amber-50/30 border-amber-200/80'
  }`;

  const labelClass = 'block text-xs font-bold tracking-wide';
  const subLabelClass = 'block text-[11px] opacity-65 mb-1.5';

  const inputClass = `w-full px-3.5 py-2.5 rounded-xl border text-sm transition focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${ darkMode ? 'bg-stone-950 border-stone-700 text-stone-100 placeholder:text-stone-500' : 'bg-white border-stone-300 text-stone-900 placeholder:text-stone-400' }`;  return ( <form onSubmit={handleSubmit} className="space-y-5"> {errorMsg && ( <div className="flex items-start gap-2.5 p-3.5 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-600 text-xs font-medium"> <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> <span>{errorMsg}</span> </div> )}  {/* Section 1: Account Credentials */} <div className={sectionCardClass}> <div className="flex items-center gap-2 border-b pb-2.5 border-stone-500/15"> <User className="w-4 h-4 text-emerald-600" /> <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400"> 1. Account & Login Credentials </h4> </div>  <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> <div> <label className={labelClass}>Full Name *</label> <span className={subLabelClass}>Enter your full name exactly as printed on your Class 10 marksheet</span> <input name="full_name" placeholder="e.g., Aarav Rajesh Sharma" value={formData.full_name} onChange={handleChange} required className={inputClass} /> </div>  <div> <label className={labelClass}>Email Address *</label> <span className={subLabelClass}>Used for portal login, OTP verification, and exam alerts</span> <input type="email" name="email" placeholder="e.g., aarav.sharma@example.com" value={formData.email} onChange={handleChange} required className={inputClass} /> </div>  <div> <label className={labelClass}>Mobile Number *</label> <span className={subLabelClass}>Enter a valid 10-digit Indian mobile number</span> <input type="tel" name="phone" placeholder="e.g., 9876543210" pattern="[6-9][0-9]{9}" value={formData.phone} onChange={handleChange} required className={inputClass} /> </div>  <div> <label className={labelClass}>Create Password *</label> <span className={subLabelClass}>Must include uppercase, number & special character</span> <div className="relative"> <input type={showPassword ? 'text' : 'password'} name="password" placeholder="e.g., EduBharat@2026" value={formData.password} onChange={handleChange} required className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 cursor-pointer"
                title={showPassword ? 'Hide Password' : 'Show Password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Live Password Strength Indicators */}
            <div className="grid grid-cols-2 gap-1 mt-2 text-[11px]">
              <span className={passwordChecks.length ? 'text-emerald-600 font-semibold' : 'opacity-55'}>
                {passwordChecks.length ? '✓' : '•'} Min 8 characters
              </span>
              <span className={passwordChecks.uppercase ? 'text-emerald-600 font-semibold' : 'opacity-55'}>
                {passwordChecks.uppercase ? '✓' : '•'} 1 Uppercase (A–Z)
              </span>
              <span className={passwordChecks.number ? 'text-emerald-600 font-semibold' : 'opacity-55'}>
                {passwordChecks.number ? '✓' : '•'} 1 Number (0–9)
              </span>
              <span className={passwordChecks.special ? 'text-emerald-600 font-semibold' : 'opacity-55'}>
                {passwordChecks.special ? '✓' : '•'} 1 Special (@#$%&*)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Personal Identity & Category */}
      <div className={sectionCardClass}>
        <div className="flex items-center gap-2 border-b pb-2.5 border-stone-500/15">
          <ShieldCheck className="w-4 h-4 text-amber-600" />
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            2. Personal Identity & Reservation Category
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Date of Birth *</label>
            <span className={subLabelClass}>Used to calculate exam age eligibility</span>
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
            <span className={subLabelClass}>Choose your gender as per official records</span>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="" disabled>-- Choose Gender --</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Transgender">Transgender</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Social Category *</label>
            <span className={subLabelClass}>Choose your reservation category</span>
            <select
              name="social_category"
              value={formData.social_category}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="" disabled>-- Choose Category --</option>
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
              <option value="SEBC">SEBC (Socially & Educationally Backward)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div>
            <label className={labelClass}>Aadhaar Number (Optional)</label>
            <span className={subLabelClass}>Enter 12 digits; only the masked reference is stored</span>
            <input
              type="text"
              name="aadhaar_number"
              placeholder="Enter 12-digit Aadhaar number"
              value={formData.aadhaar_number}
              onChange={handleAadhaarChange}
              maxLength={12}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Masked Aadhaar Reference</label>
            <span className={subLabelClass}>Auto-generated privacy-safe display format</span>
            <input
              type="text"
              readOnly
              value={getMaskedAadhaar(formData.aadhaar_number)}
              placeholder="Auto-generated upon 12-digit entry"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono opacity-80 ${
                darkMode
                  ? 'bg-stone-900 border-stone-700 text-stone-300'
                  : 'bg-stone-100 border-stone-200 text-stone-600'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Section 3: Academic Qualification & Stream */}
      <div className={sectionCardClass}>
        <div className="flex items-center gap-2 border-b pb-2.5 border-stone-500/15">
          <GraduationCap className="w-4 h-4 text-emerald-600" />
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            3. Academic Qualification & Stream
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Highest Qualification *</label>
            <span className={subLabelClass}>Choose your highest completed or final-year education level</span>
            <select
              name="highest_qualification"
              value={formData.highest_qualification}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="" disabled>-- Choose Highest Qualification --</option>
              <option value="10th (SSC)">Class 10 (SSC / Matriculation)</option>
              <option value="12th (HSC)">Class 12 (HSC / 10+2)</option>
              <option value="ITI">ITI / Vocational Trade</option>
              <option value="Engineering Diploma">Engineering Diploma (Polytechnic)</option>
              <option value="Graduate">Bachelor's Degree (Graduate)</option>
              <option value="Postgraduate">Master's Degree (Postgraduate)</option>
              <option value="Ph.D.">Doctorate (Ph.D.)</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Academic Stream / Discipline *</label>
            <span className={subLabelClass}>Filters technical, science, law, and teaching exam eligibility</span>
            <select
              name="stream"
              value={formData.stream}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="" disabled>-- Choose Academic Stream --</option>
              <option value="Arts">Arts / Humanities</option>
              <option value="Commerce">Commerce / Management</option>
              <option value="Science (PCM)">Science (Physics, Chemistry, Maths)</option>
              <option value="Science (PCB)">Science (Physics, Chemistry, Biology)</option>
              <option value="Engineering">Engineering / Technology (B.E. / B.Tech)</option>
              <option value="Agriculture">Agriculture / Forestry</option>
              <option value="Law">Law (LLB)</option>
              <option value="Medical">Medical / Pharmacy / Nursing</option>
              <option value="Education">Education (D.El.Ed / B.Ed)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section 4: Targeted Exam Tracks */}
      <div className={sectionCardClass}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 border-stone-500/15">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-amber-600" />
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                4. Select Targeted Exam Categories *
              </h4>
              <p className="text-[11px] opacity-65">
                Choose one or more exam tracks, or select "All Exams" to unlock every track
              </p>
            </div>
          </div>

          {/* All Exams Master Toggle */}
          <label
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition ${
              isAllExamsSelected
                ? 'bg-emerald-600 text-white border-emerald-600'
                : darkMode
                ? 'bg-stone-950 border-stone-700 hover:border-emerald-500'
                : 'bg-white border-amber-300 hover:border-emerald-500'
            }`}
          >
            <input
              type="checkbox"
              checked={isAllExamsSelected}
              onChange={(e) => handleSelectAllExams(e.target.checked)}
              className="accent-emerald-600"
            />
            <span>All Exams</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          {MAIN_EXAM_TRACKS.map((exam) => {
            const checked = formData.targeted_exams.includes(exam);
            return (
              <label
                key={exam}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${
                  checked
                    ? darkMode
                      ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-200 font-semibold'
                      : 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                    : darkMode
                    ? 'bg-stone-950/60 border-stone-800 hover:border-stone-600'
                    : 'bg-white border-stone-200 hover:border-amber-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleExam(exam)}
                  className="accent-emerald-600"
                />
                <span>{exam}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Section 5: DPDP Compliance Declaration */}
      <div
        className={`rounded-2xl border p-4 ${
          darkMode ? 'bg-stone-900/40 border-stone-800' : 'bg-stone-50 border-stone-200'
        }`}
      >
        <label className="flex items-start gap-2.5 text-xs cursor-pointer">
          <input
            type="checkbox"
            name="dpdp_consent"
            checked={formData.dpdp_consent}
            onChange={handleChange}
            required
            className="mt-0.5 accent-emerald-600"
          />
          <span className="leading-relaxed opacity-85">
            <strong>Compliance & Privacy Declaration *:</strong> I hereby consent to the collection and processing of my personal, educational, and masked Aadhaar reference details for LMS account creation, syllabus personalization, and government exam eligibility matching in accordance with DPDP Act guidelines.
          </span>
        </label>
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition cursor-pointer"
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>Complete Student Registration</span>
      </button>
    </form>
  );
}