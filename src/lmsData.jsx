export const TRANSLATIONS = {
  en: {
    brand: "EduBharat LMS",
    loginBtn: "Login / Register",
    heroBadge: "Trilingual Digital Library • UPSC/MPSC • Awareness • AI Training",
    heroTitle: "Next-Gen Learning Management System for Bharat",
    heroSub: "Structured video courses with 90% watch-time discipline, NCERT E-books, Question Bank Test Series, Live Lecture Alerts, and Role-Based Portals in English, Hindi & Marathi.",
    launchBtn: "Enter Demo Portal",
    useCasesHeading: "4 Core Platform Use Cases",
    logout: "Logout",
    settings: "SETTINGS",
    welcomeBack: "Sign In to EduBharat",
    createAccount: "Register New Account",
    loginTab: "Login",
    registerTab: "Register",
    selectRole: "Choose Portal Role",
    enterPortal: "Access Dashboard",
  },
  hi: {
    brand: "एडुभारत एलएमएस",
    loginBtn: "लॉगिन / रजिस्टर",
    heroBadge: "त्रिभाषी डिजिटल लाइब्रेरी • UPSC/MPSC • जन जागरूकता • AI प्रशिक्षण",
    heroTitle: "भारत का आधुनिक लर्निंग मैनेजमेंट सिस्टम",
    heroSub: "90% वॉच-टाइम नियम, NCERT ई-बुक्स, प्रश्न बैंक टेस्ट सीरीज, आगामी लेक्चर अलर्ट और अलग-अलग डैशबोर्ड अब अंग्रेजी, हिंदी और मराठी में।",
    launchBtn: "डेमो पोर्टल खोलें",
    useCasesHeading: "प्लेटफ़ॉर्म के 4 मुख्य उपयोग",
    logout: "लॉगआउट",
    settings: "सेटिंग्स",
    welcomeBack: "एडुभारत में लॉगिन करें",
    createAccount: "नया खाता बनाएं",
    loginTab: "लॉगिन",
    registerTab: "रजिस्टर",
    selectRole: "पोर्टल भूमिका चुनें",
    enterPortal: "डैशबोर्ड खोलें",
  },
  mr: {
    brand: "एज्युभारत एलएमएस",
    loginBtn: "लॉगिन / नोंदणी",
    heroBadge: "त्रिभाषिक डिजिटल लायब्ररी • UPSC/MPSC • जनजागृती • AI प्रशिक्षण",
    heroTitle: "भारतातील आधुनिक लर्निंग मॅनेजमेंट सिस्टीम",
    heroSub: "90% वॉच-टाइम नियम, NCERT ई-बुक्स, प्रश्नसंच टेस्ट सिरीज, आगामी लेक्चर अलर्ट आणि स्वतंत्र डॅशबोर्ड आता इंग्रजी, हिंदी आणि मराठीत.",
    launchBtn: "डेमो पोर्टल उघडा",
    useCasesHeading: "प्लॅटफॉर्मचे 4 मुख्य उपयोग",
    logout: "लॉगआउट",
    settings: "सेटिंग्ज",
    welcomeBack: "एज्युभारतमध्ये लॉगिन करा",
    createAccount: "नवीन खाते तयार करा",
    loginTab: "लॉगिन",
    registerTab: "नोंदणी",
    selectRole: "पोर्टल भूमिका निवडा",
    enterPortal: "डॅशबोर्ड उघडा",
  }
};

export const SAMPLE_LECTURES = [
  { id: 1, category: "UPSC / MPSC", title: "Indian Constitution & Fundamental Rights (Articles 12–35)", instructor: "Prof. Abhijit Rathod", duration: "48 mins", progress: 95, isPaid: false, price: 0 },
  { id: 2, category: "UPSC / MPSC", title: "Maharashtra Economy, Budget & 4th Women's Policy", instructor: "Prof. Sunita Deshmukh", duration: "52 mins", progress: 45, isPaid: false, price: 0 },
  { id: 3, category: "AI Training", title: "Generative AI, Prompt Engineering & Research Workflows", instructor: "Dr. Rohan Kulkarni (Guest)", duration: "60 mins", progress: 0, isPaid: true, price: 499 },
  { id: 4, category: "AI Training", title: "Fine-Tuning Open LLMs & Automated Study Assistants", instructor: "Dr. Rohan Kulkarni (Guest)", duration: "75 mins", progress: 0, isPaid: true, price: 799 },
];

export const DIGITAL_LIBRARY_ITEMS = [
  { id: 1, title: "NCERT Class 12: Themes in Indian History (Part I–III)", category: "NCERT E-Book", pages: "312 Pages", lang: "EN / HI / MR", summary: "Complete Harappan, Mauryan, Mughal, and Modern Indian National Movement chapters with mind-maps." },
  { id: 2, title: "NCERT Class 11: Indian Constitution at Work", category: "NCERT E-Book", pages: "240 Pages", lang: "EN / HI / MR", summary: "Foundational Polity textbook covering Federalism, Judiciary, Election Commission, and Amendments." },
  { id: 3, title: "MPSC Rajyaseva & Combine Polity Quick Revision Notes", category: "Exam Notes PDF", pages: "124 Pages", lang: "Marathi / English", summary: "Topic-wise summary tables, Panchayat Raj acts, and previous 10-year exam pointers." },
  { id: 4, title: "AI & Machine Learning Handbook for Beginners", category: "AI Training Guide", pages: "95 Pages", lang: "English / Hindi", summary: "Practical guide to LLM prompts, dataset preparation, and ethical AI tools." },
];

export const QUESTION_BANK = [
  {
    id: 1,
    subject: "Indian Polity",
    question: "Which Article of the Indian Constitution empowers the Supreme Court to issue writs for the enforcement of Fundamental Rights?",
    options: ["Article 19", "Article 32", "Article 136", "Article 226"],
    answer: "Article 32",
    explanation: "Article 32 grants the Right to Constitutional Remedies and empowers the Supreme Court to issue Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo-Warranto."
  },
  {
    id: 2,
    subject: "Current Affairs & Policy",
    question: "Which Indian state became the first to announce a dedicated Women's Policy (1994) and recently introduced its 4th Women's Policy?",
    options: ["Kerala", "Maharashtra", "Karnataka", "Gujarat"],
    answer: "Maharashtra",
    explanation: "Maharashtra introduced India's first Women's Policy in 1994 and updated it with the 4th Women's Policy focusing on health, safety, and entrepreneurship."
  },
  {
    id: 3,
    subject: "AI & Digital Literacy",
    question: "What does 'RAG' stand for when connecting Large Language Models (LLMs) to private study notes or textbooks?",
    options: ["Rapid Automated Grading", "Retrieval-Augmented Generation", "Random Access Gateway", "Recursive Algorithm Graph"],
    answer: "Retrieval-Augmented Generation",
    explanation: "RAG retrieves verified facts from external documents (like NCERT PDFs) before generating an accurate answer."
  }
];

export const AWARENESS_MODULES = [
  { id: 1, tag: "Cyber Security", title: "UPI Fraud, Deepfake & Phishing Prevention", duration: "15 mins", points: "How to verify official bank links, spot AI voice cloning scams, and report cybercrime on 1930." },
  { id: 2, tag: "Civic Rights", title: "Right to Information (RTI) & Consumer Protection Act", duration: "20 mins", points: "Step-by-step guide to filing an online RTI application and consumer grievance redressal." },
  { id: 3, tag: "Financial Literacy", title: "Safe Digital Banking, SIPs & Ponzi Scheme Red Flags", duration: "18 mins", points: "Understanding RBI-regulated instruments vs. unregistered high-return apps." },
];

export const CURRENT_AFFAIRS_LIST = [
  { id: 1, date: "Dec 3, 2026", tag: "Polity & Governance", title: "Maharashtra's 4th Women's Policy Implementation Guidelines", detail: "Includes 30% employment incentives, pink e-rickshaw schemes, and district-level monitoring committees." },
  { id: 2, date: "Dec 2, 2026", tag: "Science & AI", title: "IndiaAI Mission Expands Multilingual Compute & Vernacular Datasets", detail: "New Marathi and Hindi foundational language benchmarks released for education and agriculture." },
  { id: 3, date: "Dec 1, 2026", tag: "Economy", title: "RBI Digital Rupee (e₹) Offline Pilot for Rural Regions", detail: "Enables feature-phone and low-connectivity transactions across Maharashtra districts." },
];

export const UPCOMING_ALERTS = [
  { id: 1, title: "Live: MPSC Polity Doubt Clearing", time: "Today, 5:00 PM", host: "Prof. Abhijit Rathod" },
  { id: 2, title: "Guest Workshop: AI Use Training Models", time: "Tomorrow, 11:00 AM", host: "Dr. Rohan Kulkarni" },
  { id: 3, title: "Cyber Safety & UPI Awareness Drive", time: "Dec 6, 4:00 PM", host: "Awareness Cell" },
];

export const INITIAL_ACCESS_LOGS = [
  { id: 1, user: "Sneha Patil", role: "STUDENT", action: "REGISTER", time: "10:15 AM", ip: "103.21.44.12 (Navi Mumbai)" },
  { id: 2, user: "Prof. Abhijit Rathod", role: "TEACHER", action: "LOGIN", time: "11:05 AM", ip: "103.21.44.89 (Pune)" },
  { id: 3, user: "Dr. Rohan Kulkarni", role: "GUEST_LECTURER", action: "LOGIN", time: "12:20 PM", ip: "49.36.112.5 (Mumbai)" },
];