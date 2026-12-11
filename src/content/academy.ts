/**
 * Digital Avasa Academy — all Academy copy, curriculum and FAQs.
 * Add a new programme by appending to `programmes`.
 */

export type Stage = "launch" | "growth" | "scale";

export const stages: { id: Stage; name: string; telugu: string; line: string; outcome: string }[] = [
  {
    id: "launch",
    name: "Launch",
    telugu: "ప్రారంభం",
    line: "Build the foundations and run your first real campaigns.",
    outcome: "You can use AI tools and set up, launch and read a Meta Ads campaign on your own.",
  },
  {
    id: "growth",
    name: "Growth",
    telugu: "ఎదుగుదల",
    line: "Turn attention into leads, conversations and sales.",
    outcome: "You can build, automate and report on a complete lead generation system.",
  },
  {
    id: "scale",
    name: "Scale",
    telugu: "విస్తరణ",
    line: "Build your brand and turn your skills into income.",
    outcome: "You have a portfolio, a capstone project and a plan to win clients or a job.",
  },
];

/**
 * PUBLIC curriculum teaser. The full module-by-module curriculum lives in
 * src/content/curriculum.ts (server-only) and is unlocked by a lead form.
 */
export const moduleCount = 20;
export const stageModuleCounts: Record<Stage, number> = { launch: 6, growth: 10, scale: 4 };

/** A few modules shown openly to build interest. Everything else stays locked. */
export const curriculumTeaser: { id: string; stage: Stage; title: string; promise: string }[] = [
  { id: "m1", stage: "launch", title: "The 2026 Digital Marketing Playbook", promise: "See how businesses actually win customers online today — and where you fit in." },
  { id: "m2", stage: "launch", title: "Your AI Marketing Toolkit", promise: "Do in one hour what used to take a marketer a full day." },
  { id: "m7", stage: "growth", title: "Lead Generation Systems", promise: "Turn ad clicks into qualified leads that sales teams actually want." },
  { id: "m9", stage: "growth", title: "WhatsApp Marketing that Sells", promise: "Sell where your customers already spend their day — properly." },
  { id: "m17", stage: "scale", title: "Personal Brand & Content Engine", promise: "Become the marketer people come to — not the one who chases." },
  { id: "m19", stage: "scale", title: "Freelancing & Client Acquisition", promise: "Turn your skills into your first paying clients." },
];

/** Why this curriculum is different — public hooks (no detail). */
export const curriculumHighlights = [
  { title: "Built for 2026, not recycled", body: "Covers Meta's Andromeda-era Advantage+ campaigns, Google's AI Max for Search and WhatsApp's per-message pricing — changes most courses haven't caught up with." },
  { title: "AI in every module", body: "Research, copy, creatives, Reels, chatbots and reporting — done faster with AI, the way working marketers do it now." },
  { title: "Found by AI assistants", body: "How businesses get recommended by ChatGPT, Gemini and Google's AI answers, alongside classic local SEO." },
  { title: "Real systems, not theory", body: "Lead pipelines, WhatsApp bots, landing pages and dashboards you actually build and keep." },
  { title: "Industry playbooks", body: "Real estate, clinics, education, retail and D2C — walk into any client meeting with a plan." },
  { title: "From skills to income", body: "Portfolio, certifications guidance, freelancing, pricing, proposals and client acquisition." },
];

/** What learners leave with — shown publicly. */
export const walkAwayWith = [
  "A capstone case study for your portfolio",
  "A working ad-to-sheet lead pipeline",
  "A live landing page",
  "A WhatsApp chatbot you can demo",
  "A client reporting dashboard",
  "50+ tested AI marketing prompts",
  "A freelance kit: service menu, pricing, proposal",
  "Industry playbooks you can pitch with",
];

export const learningExperience = [
  { icon: "Languages", title: "Telugu-led instruction", body: "Concepts explained in Telugu, the way you think. Technical terms stay in English, the way the industry uses them." },
  { icon: "BookOpen", title: "English learning materials", body: "Notes, templates and checklists in English, so you're ready for real client work and interviews." },
  { icon: "Video", title: "Live instructor-led classes", body: "Learn live with an instructor, ask questions in the moment, and learn from your batchmates' questions too." },
  { icon: "CalendarClock", title: "Fixed-duration programme", body: "A clear start and end date, with a structured schedule that keeps you moving." },
  { icon: "ClipboardCheck", title: "Compulsory assignments & deadlines", body: "Every module ends with a practical task and a deadline. That's how skills actually stick." },
  { icon: "Hammer", title: "Practical projects", body: "Build real campaigns, funnels and automations, not just slides. Your projects become your portfolio." },
  { icon: "MessagesSquare", title: "Weekly doubt-clearing sessions", body: "A dedicated session every week to solve problems, review work and unblock you." },
  { icon: "Send", title: "Telegram learning community", body: "A private group for updates, resources and help from batchmates and mentors." },
  { icon: "Infinity", title: "24-month learning access", body: "Recordings and materials stay available for 24 months, so you can revise whenever you need." },
  { icon: "Award", title: "Project-based certificate", body: "Your certificate is earned by completing the assignments and projects, not just by attending." },
  { icon: "Target", title: "Certification guidance", body: "Guidance to prepare for the free official Meta and Google Ads certification exams alongside the programme." },
];

export const audiences = [
  { icon: "GraduationCap", title: "College students", body: "Add a practical, in-demand skill before you graduate." },
  { icon: "Briefcase", title: "Working professionals", body: "Upskill or move into marketing with real project experience." },
  { icon: "Laptop", title: "Freelancers", body: "Offer Meta Ads, lead generation and WhatsApp services with confidence." },
  { icon: "Store", title: "Small business owners", body: "Run your own marketing instead of depending on someone else." },
  { icon: "TrendingUp", title: "Aspiring digital marketers", body: "Start from zero and build a solid, practical foundation." },
  { icon: "Building", title: "Future agency founders", body: "Learn the services, systems and client skills an agency runs on." },
  { icon: "RefreshCw", title: "Career switchers", body: "Move into digital marketing with a structured, guided path." },
];

export const skills = [
  "AI tools for marketing",
  "Advantage+ campaigns",
  "Meta Ads campaign setup",
  "Audience research & targeting",
  "Lead generation systems",
  "Ad copywriting in Telugu & English",
  "AI-made ad creatives & Reels",
  "No-code landing pages",
  "WhatsApp marketing & automation",
  "Sales funnel design",
  "Email marketing",
  "Google Ads & AI Max",
  "Local SEO & AI-search visibility",
  "Analytics & client reporting",
  "Personal branding",
  "Client acquisition & freelancing",
];

export const whyLearn = [
  { title: "Practical, not theoretical", body: "Every concept is followed by doing it. You leave with work you've actually built." },
  { title: "Taught in Telugu", body: "Understand the ‘why’ properly in your own language, then work confidently in English." },
  { title: "Backed by a working studio", body: "Digital Avasa also runs real campaigns for businesses through Digital Avasa Studio, so what you learn reflects current practice." },
  { title: "Accountability built in", body: "Deadlines, assignments and weekly reviews keep you on track until you finish." },
];

export const methodology = [
  { title: "Learn", body: "Live class in Telugu with clear examples." },
  { title: "Do", body: "A practical assignment with a deadline." },
  { title: "Review", body: "Feedback in weekly doubt-clearing sessions." },
  { title: "Build", body: "Projects that become your portfolio." },
];

export const programmes = [
  {
    slug: "digital-marketing",
    status: "open" as const,
    name: "Practical Digital Marketing Programme",
    line: "Our flagship programme: Meta Ads, lead generation, WhatsApp, funnels and client acquisition, taught live in Telugu.",
    href: "/academy/digital-marketing",
  },
];

/** Future programmes to show as "coming soon". Leave empty to hide the section. */
export const upcomingProgrammes: { name: string; line: string }[] = [];

export const academyFaqs = [
  { q: "Do I need any prior experience?", a: "No. The programme starts from the fundamentals. You need a smartphone or laptop, an internet connection and the commitment to complete the assignments." },
  { q: "What language are classes taught in?", a: "Classes are taught mainly in Telugu, with technical terms in English. Learning materials, templates and notes are in English." },
  { q: "Are the classes live or recorded?", a: "Classes are live and instructor-led. Recordings are available afterwards, and you get 24 months of access to the materials." },
  { q: "Do I need a laptop?", a: "A laptop is strongly recommended for Ads Manager and practical work. You can follow the live classes on a phone." },
  { q: "Will I get a certificate?", a: "Yes, a project-based completion certificate. It is awarded when you complete the required assignments and projects, so it reflects real work." },
  { q: "Do you guarantee a job or income?", a: "No. We don't promise jobs, placements or income, because outcomes depend on your effort and the market. What we promise is practical training, real projects, deadlines and support. Learners who want placement support can connect with our parent company, HireVista Careers." },
  { q: "Will I need to spend money on ads during the course?", a: "Some practical exercises are best done with a small ad budget, but we'll tell you upfront and show you alternatives where possible." },
  { q: "What if I miss a class?", a: "Every class is recorded. Watch the recording, finish the assignment and bring questions to the weekly doubt-clearing session." },
  { q: "How do I pay and enroll?", a: "Fill the enrollment form or message us on WhatsApp. Our team confirms your batch and shares the secure payment link. After payment you receive your welcome details and Telegram community access." },
  { q: "Can I pay in instalments?", a: "Ask an advisor. Payment options will be shared when you enquire." },
  { q: "Can the syllabus change?", a: "Yes. Digital marketing platforms change often, so we review the syllabus regularly. Modules, tools, order, schedules and batch details may be updated at any time, without prior notice, to keep the programme current. The overall learning outcomes stay the same." },
];
