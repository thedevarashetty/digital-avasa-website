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
    outcome: "You can set up, launch and read a Meta Ads campaign on your own.",
  },
  {
    id: "growth",
    name: "Growth",
    telugu: "ఎదుగుదల",
    line: "Turn attention into leads, conversations and sales.",
    outcome: "You can build a complete lead generation and follow-up system.",
  },
  {
    id: "scale",
    name: "Scale",
    telugu: "విస్తరణ",
    line: "Build your brand and turn your skills into income.",
    outcome: "You can present your work, pitch clients and plan your career path.",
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
  { id: "m1", stage: "launch", title: "Digital Marketing Fundamentals", learn: ["How customers discover and decide online", "Channels: social, search, WhatsApp, email", "Funnels, KPIs and the numbers that matter"], practice: "Map the customer journey of a real local business." },
  { id: "m2", stage: "launch", title: "Meta Ads", learn: ["Business Manager, ad accounts and pages", "Campaign objectives and when to use them", "Pixel, events and basic tracking"], practice: "Set up a complete Business Manager and ad account structure." },
  { id: "m3", stage: "launch", title: "Facebook & Instagram Advertising", learn: ["Placements, formats and Reels ads", "Advantage+ and manual set-ups", "Budgets and bidding basics"], practice: "Plan a campaign for a given business brief." },
  { id: "m4", stage: "launch", title: "Campaign Creation & Management", learn: ["Building campaigns step by step", "Reading results and diagnosing problems", "Optimising without breaking learning"], practice: "Build and review a full campaign in Ads Manager." },
  { id: "m5", stage: "launch", title: "Audience Targeting", learn: ["Core, custom and lookalike audiences", "Retargeting website and video viewers", "Targeting for Telugu-speaking markets"], practice: "Create an audience plan for three different businesses." },
  { id: "m6", stage: "growth", title: "Lead Generation", learn: ["Instant forms vs landing pages", "Qualifying questions that improve lead quality", "Sending leads to Sheets and CRM"], practice: "Build a lead form campaign with lead routing." },
  { id: "m7", stage: "growth", title: "Ad Creatives & Copywriting", learn: ["Hooks, angles and offers that get attention", "Writing ads in Telugu and English", "Using AI tools for creative variations"], practice: "Write and design a set of ad variations for testing." },
  { id: "m8", stage: "growth", title: "WhatsApp Marketing", learn: ["WhatsApp Business vs API", "Click-to-WhatsApp ads", "Broadcasts, catalogues and opt-in rules"], practice: "Set up a WhatsApp Business profile ready for selling." },
  { id: "m9", stage: "growth", title: "WhatsApp Automation", learn: ["Auto-replies and quick replies", "Chatbot flows for lead qualifying", "Connecting WhatsApp to your tools"], practice: "Build an automated WhatsApp lead-qualifying flow." },
  { id: "m10", stage: "growth", title: "Sales Funnels", learn: ["Funnel stages from stranger to customer", "Offers, lead magnets and landing pages", "Finding and fixing drop-off points"], practice: "Design a full funnel for a service business." },
  { id: "m11", stage: "growth", title: "Email Marketing", learn: ["Building and segmenting lists", "Welcome and nurture sequences", "Deliverability basics"], practice: "Write a 5-email nurture sequence." },
  { id: "m12", stage: "growth", title: "Business Lead Generation", learn: ["Lead generation for real estate, clinics, education and retail", "Cost-per-lead benchmarks and budgeting", "Working with sales teams on follow-up"], practice: "Present a lead generation plan for a chosen industry." },
  { id: "m13", stage: "scale", title: "Personal Branding", learn: ["Positioning yourself as a marketer", "Content that shows your skills", "Instagram and LinkedIn for visibility"], practice: "Create your personal brand profile and first content set." },
  { id: "m14", stage: "scale", title: "Resume & LinkedIn Optimisation", learn: ["A marketing resume that shows proof", "LinkedIn profile that recruiters find", "Presenting your projects as a portfolio"], practice: "Rebuild your resume and LinkedIn profile, reviewed by mentors." },
  { id: "m15", stage: "scale", title: "Freelancing", learn: ["Packaging and pricing your services", "Proposals, contracts and invoices", "Managing client work and reporting"], practice: "Create your service menu, pricing and proposal template." },
  { id: "m16", stage: "scale", title: "Client Acquisition", learn: ["Finding your first clients", "Outreach and discovery calls", "Turning one client into referrals"], practice: "Run a real outreach plan and pitch a business." },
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
  "Meta Ads campaign setup",
  "Audience research & targeting",
  "Lead generation systems",
  "Ad copywriting in Telugu & English",
  "Creative testing with AI tools",
  "WhatsApp marketing & automation",
  "Sales funnel design",
  "Email marketing",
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
  { q: "How do I pay and enrol?", a: "Fill the enrolment form or message us on WhatsApp. Our team confirms your batch and shares the secure payment link. After payment you receive your welcome details and Telegram community access." },
  { q: "Can I pay in instalments?", a: "Ask an advisor. Payment options will be shared when you enquire." },
];
