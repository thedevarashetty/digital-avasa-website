/**
 * Digital Avasa Studio — all Studio copy and service data.
 * Add a service: append to `services` with a unique slug. Its detail page,
 * sitemap entry and menu links are generated automatically.
 */

export type ServiceCategoryId = "strategy" | "ads" | "content" | "brand-web" | "automation";

export const serviceCategories: {
  id: ServiceCategoryId;
  name: string;
  line: string;
  icon: string;
}[] = [
  { id: "strategy", name: "Strategy & Growth Systems", line: "Know where growth will come from before spending a rupee.", icon: "Compass" },
  { id: "ads", name: "Performance Advertising", line: "Paid campaigns built to bring enquiries, not vanity metrics.", icon: "Target" },
  { id: "content", name: "Content & Social", line: "A consistent presence that earns attention and trust.", icon: "Clapperboard" },
  { id: "brand-web", name: "Brand, Web & Search", line: "The foundations people judge you by: brand, website and Google.", icon: "Layers" },
  { id: "automation", name: "WhatsApp & Automation", line: "Follow up every lead fast, without adding headcount.", icon: "Workflow" },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  category: ServiceCategoryId;
  icon: string;
  intro: string;
  outcomes: string[];
  deliverables: string[];
  bestFor: string[];
  related: string[];
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "digital-marketing-strategy",
    name: "Digital Marketing Strategy",
    short: "A clear plan for where your customers are and how to reach them.",
    category: "strategy",
    icon: "Compass",
    intro:
      "Most businesses don't have a marketing problem, they have a direction problem. We study your business, customers and competitors, then give you a practical plan: which channels to use, what to say, what to spend and what to measure.",
    outcomes: [
      "A channel plan matched to your budget and stage",
      "Clear customer personas and the message for each",
      "Monthly targets you can actually track",
    ],
    deliverables: [
      "Business and competitor audit",
      "Customer personas and positioning",
      "90-day channel and content roadmap",
      "Budget split and KPI dashboard setup",
    ],
    bestFor: ["New businesses planning their first campaigns", "Businesses spending on marketing without clear results"],
    related: ["sales-funnels", "meta-ads", "content-strategy"],
    seoTitle: "Digital Marketing Strategy Services in Hyderabad",
    seoDescription:
      "Get a practical digital marketing plan for your business: channels, messaging, budget and KPIs. Digital Avasa Studio, Hyderabad.",
  },
  {
    slug: "meta-ads",
    name: "Meta Ads Management",
    short: "Facebook and Instagram campaigns managed end to end, tuned for leads and sales.",
    category: "ads",
    icon: "Megaphone",
    intro:
      "We plan, launch and manage your Meta Ads with one goal: more qualified enquiries for every rupee. That means correct tracking from day one, structured testing of audiences and creatives, and weekly optimisation, not set-and-forget boosting.",
    outcomes: [
      "Campaigns structured around your real business goal",
      "Pixel and Conversions API tracking set up properly",
      "Weekly optimisation and plain-language reports",
    ],
    deliverables: [
      "Ad account and Business Manager audit or setup",
      "Meta Pixel and conversion tracking",
      "Audience research and campaign structure",
      "Ad creatives and copy variations for testing",
      "Weekly optimisation and monthly report",
    ],
    bestFor: ["Real estate projects", "Local businesses and clinics", "Course creators and coaches", "D2C brands"],
    related: ["facebook-instagram-advertising", "lead-generation", "ai-video-creative"],
    seoTitle: "Meta Ads Agency in Hyderabad | Facebook & Instagram Ads Management",
    seoDescription:
      "Meta Ads management for Hyderabad and Telugu-state businesses: tracking, audiences, creatives and weekly optimisation focused on qualified leads.",
  },
  {
    slug: "facebook-instagram-advertising",
    name: "Facebook & Instagram Advertising",
    short: "Creative-led ads for awareness, engagement, messages and sales.",
    category: "ads",
    icon: "Smartphone",
    intro:
      "Not every campaign is a lead form. We run Facebook and Instagram campaigns for launches, store visits, WhatsApp conversations, profile growth and retargeting, with creatives built for how people actually scroll in 2026.",
    outcomes: [
      "Campaign objectives matched to each stage of your funnel",
      "Reels-first creative that fits the feed",
      "Retargeting that brings warm audiences back",
    ],
    deliverables: [
      "Campaign planning by objective",
      "Click-to-WhatsApp and message campaigns",
      "Reels, carousel and static ad creatives",
      "Retargeting and lookalike audiences",
    ],
    bestFor: ["Launches and offers", "Brands building local awareness", "Businesses selling on WhatsApp"],
    related: ["meta-ads", "content-creation", "whatsapp-marketing"],
    seoTitle: "Facebook & Instagram Advertising Services | Digital Avasa Studio",
    seoDescription:
      "Facebook and Instagram ad campaigns for awareness, WhatsApp messages, retargeting and sales, with Reels-first creatives.",
  },
  {
    slug: "lead-generation",
    name: "Lead Generation Campaigns",
    short: "Systems that bring in enquiries and get them to your sales team fast.",
    category: "ads",
    icon: "Magnet",
    intro:
      "A lead is only useful if it's qualified and followed up quickly. We build the whole flow: the offer, the ad, the form or landing page, qualifying questions and instant delivery to your phone, sheet or CRM.",
    outcomes: [
      "Better-quality leads through qualifying questions",
      "Instant lead alerts on WhatsApp, email or CRM",
      "Clear cost-per-lead and lead-to-sale tracking",
    ],
    deliverables: [
      "Offer and lead-magnet planning",
      "Lead forms or landing pages",
      "Lead routing to Google Sheets or CRM",
      "Follow-up scripts for your team",
    ],
    bestFor: ["Real estate", "Education and training", "Clinics and service businesses"],
    related: ["meta-ads", "sales-funnels", "marketing-automation"],
    seoTitle: "Lead Generation Services in Hyderabad | Digital Avasa Studio",
    seoDescription:
      "Lead generation campaigns with qualifying forms, landing pages and instant lead delivery for Hyderabad and Telugu-state businesses.",
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    short: "Your Instagram, Facebook and LinkedIn run consistently, on brand.",
    category: "content",
    icon: "CalendarDays",
    intro:
      "We take social media off your plate: monthly content calendars, design, captions, posting and community replies, all in your brand voice and aligned with what you're selling this month.",
    outcomes: ["A consistent, professional feed", "Content tied to your business goals", "Monthly insights on what's working"],
    deliverables: [
      "Monthly content calendar",
      "Post, carousel and Reel design",
      "Captions, hashtags and scheduling",
      "Comment and DM monitoring",
      "Monthly performance summary",
    ],
    bestFor: ["Local businesses", "Founders without time for social", "Brands relaunching their presence"],
    related: ["content-strategy", "content-creation", "personal-branding"],
    seoTitle: "Social Media Marketing Services in Hyderabad | Digital Avasa Studio",
    seoDescription:
      "Social media management for Instagram, Facebook and LinkedIn: content calendars, design, captions, posting and monthly reporting.",
  },
  {
    slug: "content-strategy",
    name: "Content Strategy",
    short: "Know exactly what to post, why, and for whom.",
    category: "content",
    icon: "Map",
    intro:
      "Random posting doesn't build a brand. We define your content pillars, formats and posting rhythm around the questions your customers actually ask, so every piece of content moves someone closer to buying.",
    outcomes: ["Content pillars rooted in customer questions", "A repeatable posting rhythm", "Formats chosen for each platform"],
    deliverables: ["Audience and competitor content audit", "Content pillars and topic bank", "Platform-wise format plan", "Monthly calendar template"],
    bestFor: ["Brands posting without a plan", "Personal brands", "Teams creating content in-house"],
    related: ["social-media-management", "content-creation", "digital-marketing-strategy"],
    seoTitle: "Content Strategy Services | Digital Avasa Studio",
    seoDescription: "Content pillars, topic banks and posting plans built around your customers' real questions.",
  },
  {
    slug: "content-creation",
    name: "Content Creation",
    short: "Posts, carousels, Reels and copy that look and sound like you.",
    category: "content",
    icon: "PenTool",
    intro:
      "Design, copywriting and short-form video produced to your brand guidelines, in English, Telugu or both. Built for the feed and for ads, so the same content works harder.",
    outcomes: ["On-brand creative every month", "Telugu and English copy", "Assets reusable across organic and paid"],
    deliverables: ["Static posts and carousels", "Reel scripts and edits", "Ad creatives", "Bilingual copywriting"],
    bestFor: ["Brands that need a reliable creative team", "Businesses running ads every month"],
    related: ["ai-video-creative", "social-media-management", "facebook-instagram-advertising"],
    seoTitle: "Content Creation Services in Hyderabad | Telugu & English",
    seoDescription: "Posts, carousels, Reels and ad creatives in Telugu and English, made to your brand guidelines.",
  },
  {
    slug: "ai-video-creative",
    name: "AI-Powered Video & Creative Production",
    short: "More creative variations, faster, using AI tools with human direction.",
    category: "content",
    icon: "Sparkles",
    intro:
      "We combine AI video, voice and image tools with real creative direction to produce ad variations, explainers and Reels at a pace traditional production can't match, while keeping your brand consistent and the result believable.",
    outcomes: ["More creatives to test, at lower cost", "Fast turnaround for launches and offers", "Consistent brand look across every variation"],
    deliverables: ["AI-assisted video ads and Reels", "AI voiceovers in Telugu and English", "Product and concept visuals", "Creative variation sets for A/B testing"],
    bestFor: ["Advertisers who need many creatives", "Launches on tight timelines", "Brands without a shoot budget"],
    related: ["content-creation", "meta-ads", "facebook-instagram-advertising"],
    seoTitle: "AI Video & Creative Production for Ads | Digital Avasa Studio",
    seoDescription: "AI-assisted video ads, Reels, voiceovers and creative variations with human creative direction.",
  },
  {
    slug: "personal-branding",
    name: "Personal Branding",
    short: "Turn your expertise into a reputation that brings opportunities.",
    category: "brand-web",
    icon: "UserRound",
    intro:
      "For founders, doctors, consultants, creators and professionals. We help you define what you want to be known for, then build the profile, content system and visibility to get there, mainly on LinkedIn and Instagram.",
    outcomes: ["A clear positioning and point of view", "Optimised LinkedIn and Instagram profiles", "A content routine you can keep up"],
    deliverables: ["Positioning and personal brand workshop", "Profile and bio optimisation", "Content pillars and post templates", "Ghost-writing and design support"],
    bestFor: ["Founders and business owners", "Consultants and coaches", "Professionals building authority"],
    related: ["content-strategy", "social-media-management", "logo-brand-identity"],
    seoTitle: "Personal Branding Services in Hyderabad | Digital Avasa Studio",
    seoDescription: "Personal branding for founders, consultants and professionals: positioning, profile optimisation and content systems.",
  },
  {
    slug: "logo-brand-identity",
    name: "Logo & Brand Identity Design",
    short: "A professional identity that builds trust at first sight.",
    category: "brand-web",
    icon: "Shapes",
    intro:
      "Logo, colours, typography and brand guidelines designed to look credible from the first glance, and to stay consistent across your signboard, social media, website and documents.",
    outcomes: ["A distinctive, memorable logo", "A complete, consistent visual system", "Files ready for print, web and social"],
    deliverables: ["Brand discovery and concepts", "Logo suite (horizontal, stacked, symbol, icon)", "Colour palette and typography", "Brand guidelines and templates"],
    bestFor: ["New businesses", "Rebrands", "Projects and launches that need their own identity"],
    related: ["website-development", "personal-branding", "content-creation"],
    seoTitle: "Logo & Brand Identity Design in Hyderabad | Digital Avasa Studio",
    seoDescription: "Logo design, brand identity and brand guidelines for new businesses and rebrands in Hyderabad and the Telugu states.",
  },
  {
    slug: "website-development",
    name: "Website Design & Development",
    short: "Fast, mobile-first websites built to turn visitors into enquiries.",
    category: "brand-web",
    icon: "MonitorSmartphone",
    intro:
      "Your website is often the first serious check a customer makes. We design and build fast, mobile-first sites with clear messaging, enquiry forms, WhatsApp integration, analytics and SEO basics built in from the start.",
    outcomes: ["A site that loads fast on any phone", "Clear calls to action and enquiry capture", "Analytics and SEO foundations in place"],
    deliverables: ["Sitemap, copy and design", "Responsive development", "Forms, WhatsApp and lead routing", "Analytics, Search Console and speed setup"],
    bestFor: ["Businesses without a website", "Outdated or slow websites", "Landing pages for campaigns"],
    related: ["seo", "logo-brand-identity", "sales-funnels"],
    seoTitle: "Website Development in Hyderabad | Digital Avasa Studio",
    seoDescription: "Fast, mobile-first business websites and landing pages with enquiry forms, WhatsApp integration, analytics and SEO basics.",
  },
  {
    slug: "seo",
    name: "Search Engine Optimization",
    short: "Get found on Google when people search for what you offer.",
    category: "brand-web",
    icon: "Search",
    intro:
      "We fix the technical basics, optimise your Google Business Profile, and build pages and content around the searches your customers really make, with a focus on local search in Hyderabad and the Telugu states.",
    outcomes: ["Stronger visibility in local search", "Technical issues found and fixed", "Content targeted at real buying searches"],
    deliverables: ["Technical SEO audit and fixes", "Google Business Profile optimisation", "Keyword and local search plan", "On-page optimisation and content"],
    bestFor: ["Local service businesses", "Businesses with a website but no search traffic"],
    related: ["website-development", "content-strategy", "digital-marketing-strategy"],
    seoTitle: "SEO Services in Hyderabad | Local SEO | Digital Avasa Studio",
    seoDescription: "Technical SEO, Google Business Profile optimisation and local search content for Hyderabad and Telugu-state businesses.",
  },
  {
    slug: "whatsapp-marketing",
    name: "WhatsApp Marketing",
    short: "Reach customers where they already talk: on WhatsApp.",
    category: "automation",
    icon: "MessageCircle",
    intro:
      "WhatsApp is where Indian customers decide. We set up WhatsApp Business or the official API, build opt-in lists, broadcasts and catalogues, and connect click-to-WhatsApp ads, all within WhatsApp's rules.",
    outcomes: ["A professional WhatsApp presence", "Opt-in broadcast lists that stay compliant", "Ads that start real conversations"],
    deliverables: ["WhatsApp Business / API setup", "Catalogues, quick replies and labels", "Broadcast and template messages", "Click-to-WhatsApp campaign setup"],
    bestFor: ["Retail and local businesses", "Education and coaching", "Real estate and service businesses"],
    related: ["marketing-automation", "facebook-instagram-advertising", "lead-generation"],
    seoTitle: "WhatsApp Marketing Services | Digital Avasa Studio",
    seoDescription: "WhatsApp Business and API setup, broadcasts, catalogues and click-to-WhatsApp ad campaigns for Indian businesses.",
  },
  {
    slug: "marketing-automation",
    name: "Marketing Automation",
    short: "Instant replies, reminders and follow-ups that run on their own.",
    category: "automation",
    icon: "Bot",
    intro:
      "Leads go cold in minutes. We automate the repetitive parts: instant WhatsApp and email replies, lead routing, appointment reminders and nurture sequences, so your team spends time on conversations that close.",
    outcomes: ["Every lead answered within minutes", "No more leads lost in spreadsheets", "Nurture that runs without manual work"],
    deliverables: ["Lead capture to CRM or sheet automation", "WhatsApp and email auto-responses", "Reminder and follow-up sequences", "Simple reporting dashboard"],
    bestFor: ["Businesses getting more leads than they can follow up", "Teams using manual spreadsheets"],
    related: ["whatsapp-marketing", "sales-funnels", "lead-generation"],
    seoTitle: "Marketing Automation Services | WhatsApp & Email | Digital Avasa Studio",
    seoDescription: "Marketing automation for lead routing, instant WhatsApp and email replies, reminders and nurture sequences.",
  },
  {
    slug: "sales-funnels",
    name: "Sales Funnels & Business Growth",
    short: "Connect ads, pages, follow-up and sales into one system that converts.",
    category: "strategy",
    icon: "Filter",
    intro:
      "We map the full journey from stranger to customer, find where people drop off, and build the missing pieces: offer, landing page, lead magnet, follow-up sequence and sales handover. The result is a growth system, not a one-off campaign.",
    outcomes: ["A mapped customer journey with clear stages", "Fixes for the biggest drop-off points", "A system you can scale with budget"],
    deliverables: ["Funnel audit and journey map", "Offer and landing page design", "Follow-up sequences", "Tracking from ad to sale"],
    bestFor: ["Coaches, consultants and course creators", "Businesses with leads but low sales", "Businesses ready to scale ads"],
    related: ["lead-generation", "marketing-automation", "digital-marketing-strategy"],
    seoTitle: "Sales Funnel & Business Growth Services | Digital Avasa Studio",
    seoDescription: "Sales funnels that connect ads, landing pages, follow-up and sales into one measurable growth system.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const problems = [
  { title: "“We post regularly, but nothing comes from it.”", body: "Content without a strategy builds likes, not customers. We tie every post and campaign to a business goal." },
  { title: "“Ads were boosted, money was spent, no leads.”", body: "Boosting isn't a campaign. We set up tracking, structure and testing so spend turns into enquiries." },
  { title: "“We get leads, but they don't convert.”", body: "Usually it's the offer, qualifying or follow-up. We fix the journey after the click, not just the ad." },
  { title: "“Our brand doesn't look as good as our work.”", body: "A weak logo, outdated website or messy feed costs trust. We make you look like the business you are." },
  { title: "“We don't have time to follow up everyone.”", body: "Automation answers every lead in minutes on WhatsApp and email, so nobody goes cold." },
  { title: "“We don't know what's working.”", body: "We set up analytics and send plain-language reports, so every decision is based on numbers, not guesses." },
];

export const industries = [
  { name: "Real estate & construction", icon: "Building2" },
  { name: "Local businesses & retail", icon: "Store" },
  { name: "Startups", icon: "Rocket" },
  { name: "Education & coaching", icon: "GraduationCap" },
  { name: "Clinics & healthcare", icon: "Stethoscope" },
  { name: "Personal brands & creators", icon: "Mic" },
  { name: "Restaurants & hospitality", icon: "UtensilsCrossed" },
  { name: "Professional services", icon: "Briefcase" },
];

export const process = [
  { step: "01", title: "Discover", body: "A focused call to understand your business, customers, numbers and goals. We'll tell you honestly if we're not the right fit.", duration: "Week 1" },
  { step: "02", title: "Diagnose", body: "We audit your current presence, ads, website and competitors, and find the biggest gaps between attention and sales.", duration: "Week 1–2" },
  { step: "03", title: "Plan", body: "You get a written plan: channels, offers, creative direction, budget and targets. Nothing starts until you approve it.", duration: "Week 2" },
  { step: "04", title: "Build", body: "Tracking, pages, creatives, campaigns and automations are built and checked before a single rupee is spent on ads.", duration: "Week 2–4" },
  { step: "05", title: "Launch & learn", body: "Campaigns go live with structured tests. We watch the data daily and make decisions weekly.", duration: "Ongoing" },
  { step: "06", title: "Scale", body: "We double down on what works, cut what doesn't, and grow the budget only when the numbers justify it.", duration: "Monthly" },
];

export const principles = [
  { title: "Business results over vanity metrics", body: "We report enquiries, cost per lead and sales, not just reach and likes." },
  { title: "Honest numbers, plain language", body: "Clear reports you can understand without a marketing degree." },
  { title: "Strategy and execution in one team", body: "The people who plan your growth are the people who build it." },
  { title: "Built for Telugu-state businesses", body: "We understand local audiences and create in Telugu and English." },
  { title: "Systems, not one-off campaigns", body: "Tracking, follow-up and automation that keep working after launch." },
  { title: "You own everything", body: "Ad accounts, pages, data and creatives stay in your name." },
];

export const studioFaqs = [
  { q: "What kind of businesses do you work with?", a: "Small and medium businesses, startups, real estate firms, local businesses, personal brands and creators, mainly across Telangana and Andhra Pradesh. We also work remotely with businesses elsewhere in India." },
  { q: "How much should I budget for ads?", a: "It depends on your goal, market and price point. We recommend an ad budget only after understanding your business, and we'll tell you if a smaller test budget makes more sense first." },
  { q: "Do you guarantee leads or sales?", a: "No honest agency can guarantee results, because they depend on your offer, market and follow-up too. What we commit to is proper tracking, structured testing, weekly optimisation and transparent reporting." },
  { q: "Who owns the ad accounts and creatives?", a: "You do. Ad accounts, pages, pixels and the creatives we produce for you stay in your business name." },
  { q: "Can you create content in Telugu?", a: "Yes. We write and produce content in Telugu, English or a natural mix of both, depending on your audience." },
  { q: "How do we get started?", a: "Send a project enquiry or message us on WhatsApp. We'll schedule a short consultation call, then share a proposal with scope, timeline and pricing." },
];

/**
 * Case studies. Publish only real projects, with the client's permission.
 * The portfolio and homepage show an honest "coming soon" panel while this is empty.
 */
export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  services: string[];
  challenge: string;
  approach: string;
  results: string[]; // real, verifiable numbers only
  image?: string; // e.g. "/work/client-name.jpg" in /public
};
export const caseStudies: CaseStudy[] = [];

export const engagementModels = [
  { title: "Project", body: "A defined scope with a clear end: a website, a brand identity, a funnel build or a campaign launch.", icon: "Hammer" },
  { title: "Monthly growth partnership", body: "Ongoing management of ads, content, social and automation, with weekly optimisation and monthly reviews.", icon: "RefreshCw" },
  { title: "Strategy consultation", body: "A focused audit and plan your in-house team can execute, with optional check-ins.", icon: "Compass" },
];

export const growthSystem = [
  { stage: "Attract", items: ["Meta Ads", "Content & Reels", "SEO"], icon: "Megaphone" },
  { stage: "Capture", items: ["Landing pages", "Lead forms", "Click-to-WhatsApp"], icon: "Magnet" },
  { stage: "Nurture", items: ["WhatsApp automation", "Email sequences", "Fast follow-up"], icon: "Bot" },
  { stage: "Convert", items: ["Sales funnels", "Tracking", "Clear reporting"], icon: "Target" },
];
