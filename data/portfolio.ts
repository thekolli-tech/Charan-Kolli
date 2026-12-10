export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  chapterLabel: string;
  website: string;
  displayUrl: string;
  logo: string;
  screenshot: string;
  shortDescription: string;
  storyNarrative: string;
  fullOverview: string;
  involvement: string[];
  technologies: string[];
  platformContext: string;
  personalContributionNote: string;
  highlights: { label: string; detail: string }[];
  brandNote?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface JourneyItem {
  phase: string;
  chapter: string;
  title: string;
  focus: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  scope: string;
  highlights: string[];
}

export const PERSONAL_BRAND = {
  name: "Charan Teja Kolli",
  shortName: "CHARAN.",
  monogram: "CTK",
  firstName: "CHARAN TEJA",
  lastName: "KOLLI",
  eyebrow: "FULL-STACK AI ENGINEER & DIGITAL MARKETER",
  positioning: "Full-Stack AI Engineer & Digital Marketer",
  resumeUrl: "/resume/Charan-Teja-Kolli-Resume.pdf",
  heroHeadline: "TURNING IDEAS INTO LIVING DIGITAL PRODUCTS.",
  heroSubheadline:
    "I build at the intersection of software engineering, artificial intelligence, digital growth, and business strategy—taking products from first spark to market execution.",
  introParagraphs: [
    "I'm Charan Teja Kolli, an entrepreneur and technology-focused product builder passionate about creating digital products, developing innovative solutions and building businesses.",
    "My interests span software engineering, artificial intelligence, digital growth, branding and business strategy. I believe in turning ideas into meaningful products through experimentation, technology and execution.",
  ],
  interests: [
    "Software Development",
    "Artificial Intelligence",
    "SaaS Product Development",
    "Digital Marketing",
    "Business Development",
    "Brand Strategy",
    "Product Management",
    "Technology Innovation",
  ],
  primaryStack: [
    "React",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "AI Workflows",
  ],
};

export const MARQUEE_ITEMS = [
  "PRODUCT STRATEGY",
  "AI INTEGRATION",
  "SAAS ARCHITECTURE",
  "DIGITAL GROWTH",
  "FULL-STACK ENGINEERING",
  "BRAND POSITIONING",
  "BUSINESS EXECUTION",
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "software",
    title: "Software & Development",
    subtitle: "Full-stack engineering & scalable systems",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "NestJS",
      "PostgreSQL",
    ],
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    subtitle: "Practical intelligence & workflow automation",
    items: [
      "AI integration",
      "AI-assisted workflows",
      "Automation",
    ],
  },
  {
    id: "growth",
    title: "Digital Growth",
    subtitle: "Acquisition, performance & brand reach",
    items: [
      "Digital marketing",
      "Meta Ads",
      "Lead generation",
      "SEO",
      "Campaign management",
    ],
  },
  {
    id: "business",
    title: "Business & Product",
    subtitle: "From concept & positioning to execution",
    items: [
      "Product strategy",
      "Business development",
      "Branding",
      "Project management",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "genemax",
    number: "01",
    slug: "genemax-it-solutions",
    name: "Genemax IT Solutions",
    tagline: "IT Services, AI & Digital Transformation",
    category: "Digital Growth & Brand Strategy",
    chapterLabel: "CHAPTER I · MARKET & GROWTH",
    website: "https://genemaxit.com",
    displayUrl: "genemaxit.com",
    logo: "/projects/genemax-logo.png",
    screenshot: "/projects/genemax-screenshot.png",
    shortDescription:
      "A technology company working across software solutions, digital transformation, IT consulting, cybersecurity, and business technology services.",
    storyNarrative:
      "Technology only creates value when the market understands it. At Genemax IT Solutions, the challenge was translating deep IT, AI, and BPO capabilities into clear brand positioning, high-intent Meta campaigns, and consistent client acquisition.",
    fullOverview:
      "Genemax IT Solutions Pvt. Ltd. is a Bengaluru-based IT, AI, and BPO services company helping startups, SMEs, and enterprises streamline operations, build scalable web and software platforms, and adopt security-first digital transformation.",
    involvement: [
      "Digital marketing",
      "Meta advertising campaigns",
      "Social media management",
      "Brand and creative development",
      "Lead generation",
      "Marketing strategy",
      "Product marketing and client communication",
    ],
    technologies: [
      "Meta Ads Manager",
      "SEO & Analytics",
      "Brand & Creative Systems",
      "Lead Generation Funnels",
    ],
    platformContext:
      "Genemax IT Solutions Pvt. Ltd. operates as a multi-service IT consulting, custom software, cybersecurity, and BPO/ITES organization.",
    personalContributionNote:
      "My work at Genemax IT Solutions focused on growth, positioning, and market execution—specifically running Meta ad campaigns, managing social presence, developing brand creatives, driving lead generation, and supporting product marketing and client communication.",
    highlights: [
      {
        label: "Growth & Paid Acquisition",
        detail:
          "Planned and managed Meta advertising campaigns and lead generation funnels tailored to B2B IT and digital transformation services.",
      },
      {
        label: "Brand & Creative Direction",
        detail:
          "Developed brand messaging, creative assets, and social media presence to communicate technical capabilities clearly to business clients.",
      },
      {
        label: "Product Marketing & Client Alignment",
        detail:
          "Bridged marketing strategy with client communication to position software, AI, and consulting offerings effectively.",
      },
    ],
  },
  {
    id: "gsign",
    number: "02",
    slug: "gsign",
    name: "GSIGN",
    tagline: "AI-Powered Electronic Signature & Agreement SaaS",
    category: "SaaS Product & Full-Stack Engineering",
    chapterLabel: "CHAPTER II · SAAS ARCHITECTURE",
    website: "https://gsign.in",
    displayUrl: "gsign.in",
    logo: "/projects/gsign-logo.png",
    screenshot: "/projects/gsign-screenshot.png",
    shortDescription:
      "An electronic signature SaaS platform designed to simplify digital document workflows, AI-assisted agreement drafting, templates, and online signing.",
    storyNarrative:
      "Digital agreements shouldn't feel fragmented across separate drafting, signing, and storage tools. GSIGN was architected from concept to full-stack execution as a unified SaaS platform—combining AI agreement creation, multi-modal signing, and subscription billing.",
    fullOverview:
      "GSIGN (powered by Genemax IT Solution Pvt. Ltd.) is an enterprise digital agreement and electronic signature SaaS platform featuring INK AI Agreement Creator, reusable templates, Electronic Signature, Aadhaar eSign, Digital Signature (DSC), Smart Document Scan, and an encrypted Document Vault.",
    brandNote:
      "GSIGN is currently undergoing a brand transition. The existing website and product identity are preserved until the rebrand is implemented.",
    involvement: [
      "Product concept and development",
      "Product architecture and planning",
      "Frontend and backend development",
      "SaaS functionality",
      "AI integration",
      "Payment integration",
      "Product branding and user experience",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "AI Integration",
      "Payment Gateway",
    ],
    platformContext:
      "GSIGN is offered under Genemax IT Solution Pvt. Ltd. with tiered SaaS plans (Starter, Business, Professional) and multi-modal signing workflows.",
    personalContributionNote:
      "I led the product concept, system architecture, full-stack frontend and backend engineering, SaaS subscription/payment integration, AI workflow integration, and overall product branding and UX.",
    highlights: [
      {
        label: "End-to-End SaaS Architecture",
        detail:
          "Architected and built the frontend and backend workflows for document creation, signing fields, vault storage, and subscription plans.",
      },
      {
        label: "AI & Workflow Integration",
        detail:
          "Integrated AI-assisted agreement drafting and smart document workflows to reduce turnaround time from prompt to signed contract.",
      },
      {
        label: "Payments & Product Experience",
        detail:
          "Implemented payment gateway billing flows alongside a clean, accessible user experience for individuals and businesses.",
      },
    ],
  },
  {
    id: "paperpuff",
    number: "03",
    slug: "paperpuff",
    name: "PaperPuff",
    tagline: "Instant-Delivery Digital Resource & Bundle Storefront",
    category: "Digital Commerce & Product Execution",
    chapterLabel: "CHAPTER III · INSTANT COMMERCE",
    website: "https://paperpuff.shop",
    displayUrl: "paperpuff.shop",
    logo: "/projects/paperpuff-logo.jpg",
    screenshot: "/projects/paperpuff-screenshot.png",
    shortDescription:
      "An instant-unlock digital storefront ('A little puff of knowledge') offering curated AI prompt vaults, marketing templates, and creator bundles via zero-login Razorpay checkout.",
    storyNarrative:
      "Every extra login screen costs a digital buyer. PaperPuff was designed around radical simplicity—a tactile 'Digital Sketchbook' storefront where creators pick a curated bundle, pay in seconds via Razorpay, and unlock their PDF immediately.",
    fullOverview:
      "PaperPuff is a direct-to-consumer digital resource storefront built around a tactile 'Digital Sketchbook' aesthetic. It curates 12 digital bundles across AI & Prompts, Marketing & Data, Videos & Animation, and Software—allowing buyers to pay once via Razorpay (UPI, GPay, PhonePe, Paytm, or cards) without account creation and unlock instant PDF downloads.",
    involvement: [
      "Digital storefront concept and product positioning",
      "Zero-login instant-fulfillment checkout flow",
      "Curated 12-bundle catalog & category structure",
      "Razorpay payment & instant PDF delivery integration",
    ],
    technologies: [
      "Web Storefront",
      "Razorpay Checkout",
      "Instant PDF Delivery",
    ],
    platformContext:
      "PaperPuff operates as an independent digital knowledge and creator-toolkit e-commerce storefront at paperpuff.shop.",
    personalContributionNote:
      "Built the storefront experience, structured the 12-item bundle catalog and pricing tiers, and implemented the frictionless Razorpay-to-instant-PDF fulfillment flow.",
    highlights: [
      {
        label: "Frictionless Zero-Login Commerce",
        detail:
          "Eliminated account-creation drop-off with a 3-step flow: Pick a Bundle, Pay via Razorpay, and Download Now.",
      },
      {
        label: "Curated Digital Catalog",
        detail:
          "Organized 12 digital bundles across AI & Prompts, Marketing & Data, Videos & Animation, and Software with preview modals and cart support.",
      },
    ],
  },
  {
    id: "propertystudio",
    number: "04",
    slug: "property-studio",
    name: "Property Studio",
    tagline: "Real Estate Media & Community Platform (Web, Android & iOS)",
    category: "Web, Android & iOS App Development",
    chapterLabel: "CHAPTER IV · PLATFORM EXECUTION",
    website: "https://propertystudio.org",
    displayUrl: "propertystudio.org",
    logo: "/projects/propertystudio-logo.svg",
    screenshot: "/projects/propertystudio-screenshot.png",
    shortDescription:
      "A real estate media and community platform presented by Swamy Reddy Javidi, designed as a data-masked, spam-free global property discovery ecosystem.",
    storyNarrative:
      "Property discovery is often noisy and spam-heavy. For Property Studio—founded and presented by Swamy Reddy Javidi—the focus was crafting an interactive pre-launch web experience and role-based WhatsApp onboarding flow for Buyers, Developers, and Realtors.",
    fullOverview:
      "Property Studio (by Swamy Reddy Javidi) unifies real estate visual stories, market trends, and an upcoming Unbiased Micro-Market Valuation Matrix inside a data-masked, spam-free portal with role-based pre-launch access for Buyers, Developers, and Realtors.",
    involvement: [
      "Web platform development",
      "Android & iOS mobile app development",
      "Role-based onboarding flow (Buyer, Developer, Realtor)",
      "WhatsApp-integrated spam-free early access capture",
      "Interactive intro & responsive UI execution",
    ],
    technologies: [
      "Responsive Web UI",
      "Android & iOS Mobile Apps",
      "WhatsApp Onboarding Flow",
    ],
    platformContext:
      "Property Studio is founded and presented by Swamy Reddy Javidi as a real estate media and community platform.",
    personalContributionNote:
      "Clearly distinguishing ownership from execution: Property Studio is founded and presented by Swamy Reddy Javidi; I developed both the Property Studio web platform and the Android & iOS mobile applications, including the interactive experience and role-based WhatsApp onboarding flow.",
    highlights: [
      {
        label: "Web, Android & iOS Delivery",
        detail:
          "Developed both the Property Studio web platform and the Android & iOS mobile applications for unified cross-platform access.",
      },
      {
        label: "Role-Based Pre-Launch Funnel",
        detail:
          "Implemented segmented pre-launch registration supporting Buyer, Developer, and Realtor profiles with direct WhatsApp confirmation.",
      },
      {
        label: "Interactive Brand Presentation",
        detail:
          "Delivered the pre-launch web experience with skip/replay intro controls and clear positioning around data-masked, spam-free discovery.",
      },
    ],
  },
];

export const JOURNEY_STEPS: JourneyItem[] = [
  {
    phase: "CHAPTER 01",
    chapter: "THE SPARK & FOUNDATION",
    title: "Software Engineering & Web Systems",
    focus: "React, TypeScript, Node.js, NestJS & PostgreSQL",
    description:
      "Started by mastering the craft of building real software—designing clean interfaces, resilient APIs, and relational data models that turn raw concepts into working products.",
  },
  {
    phase: "CHAPTER 02",
    chapter: "THE MARKET REALITY",
    title: "Digital Marketing, Meta Ads & Brand Strategy",
    focus: "Acquisition, Positioning & Client Communication",
    description:
      "Learned that great engineering needs distribution. Stepped into Meta advertising, SEO, brand creative development, and lead generation to connect products with real customers.",
  },
  {
    phase: "CHAPTER 03",
    chapter: "THE CONVERGENCE",
    title: "SaaS Architecture & AI Integration",
    focus: "End-to-End Product Ownership",
    description:
      "Merged full-stack engineering, AI-assisted workflows, UX design, and payment systems to architect complete SaaS and instant-commerce platforms from zero to launch.",
  },
  {
    phase: "CHAPTER 04",
    chapter: "THE DIRECTION",
    title: "Entrepreneurial Execution",
    focus: "Experimentation, Technology & Execution",
    description:
      "Focused on shipping meaningful digital products, collaborating with founders, and building technology-driven businesses that solve real operational problems.",
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: "Product Builder & Full-Stack Developer",
    organization: "GSIGN (by Genemax IT Solution Pvt. Ltd.)",
    scope: "SaaS Product Architecture, Engineering & AI Integration",
    highlights: [
      "Led product concept, architecture planning, and full-stack frontend/backend development for an electronic signature SaaS platform.",
      "Integrated AI-assisted document workflows, payment gateway billing, and cohesive product branding/UX.",
    ],
  },
  {
    role: "Digital Marketing & Growth Strategist",
    organization: "Genemax IT Solutions Pvt. Ltd.",
    scope: "Performance Marketing, Brand Strategy & Lead Generation",
    highlights: [
      "Managed Meta advertising campaigns, social media channels, and lead generation funnels for IT and digital transformation services.",
      "Collaborated on brand/creative development, marketing strategy, and product marketing communication.",
    ],
  },
  {
    role: "Developer",
    organization: "PaperPuff",
    scope: "Digital Commerce & Zero-Login Storefront",
    highlights: [
      "Developed PaperPuff—an instant-delivery digital resource storefront powered by zero-login Razorpay checkout.",
      "Built the storefront UI, structured catalog & category flows, and integrated automated PDF fulfillment.",
    ],
  },
  {
    role: "Web, Android & iOS App Developer",
    organization: "Property Studio",
    scope: "Web Platform & Mobile Apps (Android & iOS)",
    highlights: [
      "Developed both the Property Studio web platform and the Android & iOS mobile applications.",
      "Built role-based onboarding flows for Buyers, Developers, and Realtors with WhatsApp integration and data-masked, spam-free discovery.",
    ],
  },
  {
    role: "Social Media Manager",
    organization: "Mogili Media House (Hyderabad)",
    scope: "Digital Marketing & Social Media Management",
    highlights: [
      "Managed social media presence and content execution at Mogili Media House, a digital marketing company in Hyderabad.",
      "Supported client digital marketing campaigns, brand communication, and audience engagement.",
    ],
  },
];
