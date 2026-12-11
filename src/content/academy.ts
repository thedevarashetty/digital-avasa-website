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

export type Module = {
  id: string;
  stage: Stage;
  title: string;
  learn: string[];
  practice: string;
};

export const modules: Module[] = [
  // ── LAUNCH: foundations, AI and your first Meta campaigns ──
  { id: "m1", stage: "launch", title: "Digital Marketing Fundamentals", learn: ["How customers discover, compare and buy online", "Channels: social, search, WhatsApp, email and marketplaces", "Funnels, KPIs and the numbers businesses care about"], practice: "Map the full customer journey of a real local business." },
  { id: "m2", stage: "launch", title: "AI Tools for Marketers", learn: ["Using ChatGPT, Gemini and Claude for research, copy and planning", "Writing prompts that give usable marketing output", "Canva and AI tools for quick, on-brand designs"], practice: "Build your personal AI toolkit and prompt library for marketing tasks." },
  { id: "m3", stage: "launch", title: "Meta Business Suite & Ads Manager Setup", learn: ["Business Portfolio, pages, ad accounts and access", "Meta Pixel, events and Conversions API basics", "Policies and avoiding common account restrictions"], practice: "Set up a complete, correctly connected Meta business account structure." },
  { id: "m4", stage: "launch", title: "Facebook & Instagram Ads: Campaign Creation & Management", learn: ["Objectives, budgets, bidding and placements", "Advantage+ vs manual campaigns — when to use which", "Reading results, diagnosing problems and optimising"], practice: "Plan, build and review a full campaign in Ads Manager." },
  { id: "m5", stage: "launch", title: "Audience Targeting & Retargeting", learn: ["Core, custom and lookalike audiences", "Retargeting website visitors, video viewers and engagers", "Targeting Telugu-speaking and local audiences"], practice: "Create audience plans for three different businesses." },
  { id: "m6", stage: "launch", title: "Ad Creatives & Copywriting (with AI)", learn: ["Hooks, angles and offers that stop the scroll", "Writing ads in Telugu and English", "Making Reels and image ads with AI video and design tools"], practice: "Produce a set of 6 ad variations ready for A/B testing." },

  // ── GROWTH: leads, conversations, automation and measurement ──
  { id: "m7", stage: "growth", title: "Lead Generation Campaigns", learn: ["Instant forms vs landing pages", "Qualifying questions that improve lead quality", "Sending leads instantly to Google Sheets or a CRM"], practice: "Build a lead campaign with automatic lead routing." },
  { id: "m8", stage: "growth", title: "Landing Pages Without Coding", learn: ["What makes a page convert: headline, offer, proof, CTA", "Building fast pages with no-code and AI website tools", "Connecting forms, WhatsApp and tracking"], practice: "Build and publish a working landing page for an offer." },
  { id: "m9", stage: "growth", title: "WhatsApp Marketing", learn: ["WhatsApp Business app vs WhatsApp Business API", "Click-to-WhatsApp ads that start real conversations", "Catalogues, broadcasts and opt-in rules"], practice: "Set up a WhatsApp Business profile ready for selling." },
  { id: "m10", stage: "growth", title: "WhatsApp Automation & Chatbots", learn: ["Auto-replies, quick replies and labels", "Chatbot flows that qualify leads 24/7", "Connecting WhatsApp to sheets, CRMs and other tools"], practice: "Build an automated WhatsApp lead-qualifying flow." },
  { id: "m11", stage: "growth", title: "Sales Funnels", learn: ["Funnel stages from stranger to paying customer", "Offers, lead magnets and follow-up sequences", "Finding and fixing drop-off points"], practice: "Design a complete funnel for a service business." },
  { id: "m12", stage: "growth", title: "Email Marketing & Automation", learn: ["Building and segmenting an email list", "Welcome and nurture sequences that sell", "Deliverability basics so emails reach the inbox"], practice: "Write and set up a 5-email nurture sequence." },
  { id: "m13", stage: "growth", title: "Google Ads Essentials: Search & YouTube", learn: ["How search ads work: keywords, match types, bidding", "Writing search ads and setting up conversion tracking", "When to use Google vs Meta for a business"], practice: "Plan a search campaign with keywords and ad copy for a local business." },
  { id: "m14", stage: "growth", title: "Analytics & Reporting", learn: ["Reading Meta Ads and Google Analytics 4 reports", "Cost per lead, ROAS and the metrics clients ask about", "Building a simple client dashboard in Looker Studio or Sheets"], practice: "Create a monthly performance report from real campaign data." },
  { id: "m15", stage: "growth", title: "Business Lead Generation by Industry", learn: ["Playbooks for real estate, clinics, education and local retail", "Budgeting and realistic cost-per-lead expectations", "Working with sales teams on fast follow-up"], practice: "Present a lead generation plan for a chosen industry." },

  // ── SCALE: brand, career, clients and income ──
  { id: "m16", stage: "scale", title: "Personal Branding & Instagram Growth", learn: ["Positioning yourself as a marketer", "Reels and content that show your skills", "Using Instagram and LinkedIn to get noticed"], practice: "Launch your personal brand profile and first content set." },
  { id: "m17", stage: "scale", title: "Resume, LinkedIn & Portfolio", learn: ["A marketing resume built on proof, not claims", "A LinkedIn profile recruiters find", "Turning your assignments into a portfolio"], practice: "Rebuild your resume, LinkedIn profile and portfolio, reviewed by mentors." },
  { id: "m18", stage: "scale", title: "Freelancing", learn: ["Packaging and pricing your services", "Proposals, agreements, invoices and payments", "Managing client work and reporting"], practice: "Create your service menu, pricing and proposal template." },
  { id: "m19", stage: "scale", title: "Client Acquisition & Agency Basics", learn: ["Finding your first clients locally and online", "Outreach, discovery calls and closing", "Growing from freelancer to a small agency"], practice: "Run a real outreach plan and pitch a business." },
  { id: "m20", stage: "scale", title: "Capstone Project", learn: ["Bring every skill together in one complete plan", "Strategy, ads, funnel, automation and reporting", "Present your work like you would to a client"], practice: "Build and present an end-to-end marketing plan for a real or given business." },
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
  "Meta Ads campaign setup",
  "Audience research & targeting",
  "Lead generation systems",
  "Ad copywriting in Telugu & English",
  "AI-made ad creatives & Reels",
  "No-code landing pages",
  "WhatsApp marketing & automation",
  "Sales funnel design",
  "Email marketing",
  "Google Ads basics",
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
