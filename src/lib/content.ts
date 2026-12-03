/**
 * Single source of truth for all site content.
 *
 * Every string, number, image and video below was extracted on 2026-12-02 from:
 *   - https://prarambh.rnisargfoundation.com/            (program content, metrics, media)
 *   - https://www.rnisargfoundation.com/                  (foundation contact details, socials, partner logos)
 * Nothing here is invented. Partner logos carry no names on the source site, so they are
 * described only by the group heading they appear under there.
 */

const PRARAMBH = "https://prarambh.rnisargfoundation.com";
const S3 = "https://rnisarg.s3.us-east-1.amazonaws.com/prarambh/homepage";
// Partner logos: originals are on the foundation's Wix site (static.wixstatic.com/media/<id>~mv2.*).
// They are self-hosted, resized to display size, because Wix was too slow for the image optimiser.
const PARTNERS = "/partners";

// The new Prarambh portal (../prarambh-portal), hosted at prarambh-portal.vercel.app.
// NEXT_PUBLIC_PORTAL_URL overrides it: .env.local sets http://localhost:3001 for local work.
const PORTAL = (process.env.NEXT_PUBLIC_PORTAL_URL || "https://prarambh-portal.vercel.app").replace(/\/+$/, "");

export const links = {
  register: `${PORTAL}/register`,
  login: `${PORTAL}/login`,
  foundation: "https://www.rnisargfoundation.com",
  donate: "https://www.rnisargfoundation.com/donate",
} as const;

export const brand = {
  prarambhLogo: `${PRARAMBH}/assets/prarambh-DEML3AYq.png`,
  prarambhTagline: "A local solution for a global problem",
  foundationLogo: `${S3}/logo.jpg`,
  foundationMotto: "Healing planet and people.",
  earth: `${PRARAMBH}/assets/earth-DBqjKenE.jpg`,
} as const;

/**
 * Hero globe. Swap `src` for your own globe asset (put it in /public, e.g. "/hero/globe.png").
 *  - kind "model": a glTF scene rendered with three.js (the default: public/models/earth).
 *  - kind "image": PNG/WebP/JPG. Transparent PNGs look best; set crop to 1.
 *  - kind "video": MP4/WebM loop (WebM with alpha for a transparent background).
 * `crop` zooms the asset inside the circle; 1.25 trims the white corners of the current
 * illustration from the live Prarambh site, which is only a stand-in until the real globe arrives.
 */
export const heroGlobe: {
  kind: "model" | "image" | "video";
  src: string;
  crop: number;
  alt: string;
  /** Still image used if WebGL is unavailable or the model fails to load. */
  fallback: string;
} = {
  kind: "model",
  src: "/models/earth/scene.gltf",
  crop: 1,
  alt: "Globe",
  fallback: `${PRARAMBH}/assets/earth-DBqjKenE.jpg`,
};

/** CC BY 4.0 requires this credit wherever the model is shown (see public/models/earth/license.txt). */
export const globeCredit = {
  title: "Earth",
  titleHref: "https://sketchfab.com/3d-models/earth-5f9c35be31a047928eace8b415a8ee3a",
  author: "AirStudios",
  authorHref: "https://sketchfab.com/sebbe613",
  license: "CC BY 4.0",
  licenseHref: "http://creativecommons.org/licenses/by/4.0/",
};

export const hero = {
  eyebrow: "Empowerment Program for Schools",
  headline: ["Empowering Students to Lead", "Positive Change", "in Their Communities"],
  body: "Project Prarambh is an empowerment program that enables students to drive positive community change through sustainability and road safety.",
  primaryCta: "Register your school",
} as const;

export const ambassador = {
  name: "Shri Amitabh Bachchan",
  role: "Brand Ambassador",
  quote:
    "Let us ensure that being responsible about waste management and road safety becomes an unknowingly right habit for generations to come.",
  portrait: `${PRARAMBH}/assets/amitab-ClMw76-5.png`,
  portraitWidth: 1471,
  portraitHeight: 799,
  videoLabel: "Featured Video",
  videoTitle: "A Local Solution to a Global Problem",
  youtubeId: "z9lM-ph0cn8",
} as const;

export type Metric = { value: number; prefix?: string; suffix?: string; display: string; label: string; format: "indian" | "decimal" | "plain" };

export const impactMetrics: Metric[] = [
  { value: 100, suffix: "+", display: "100+", label: "Schools Registered", format: "plain" },
  { value: 145000, display: "1,45,000", label: "Students Engaged", format: "indian" },
  { value: 5.8, suffix: " L+", display: "5.80 L+", label: "Citizens Impacted", format: "decimal" },
  { value: 9, suffix: "M+", display: "9M+", label: "Kg Waste Segregated", format: "plain" },
];

export const heroMetrics = [
  { display: "100+", label: "Schools Across All States" },
  { display: "1,45,000", label: "Students Directly Engaged" },
  { display: "5.80 L+", label: "Citizens Indirectly Impacted" },
] as const;

export const globalCrisis = {
  tag: "Global Crisis",
  title: "A Global Problem",
  body: "Waste management and road safety are challenges affecting communities across the world. Every year, millions of students graduate without understanding their role in creating change.",
  stats: [
    { value: "2.1B", label: "Waste Tons/Year" },
    { value: "1.3M", label: "Road Deaths" },
    { value: "193", label: "Countries" },
  ],
} as const;

export const indiaChallenge = {
  tag: "Zooming In",
  title: "India's Challenge",
  body: "With rapid urbanization and growing cities, India faces unique challenges in waste management and road safety. Urban areas generate massive amounts of waste daily while road safety incidents continue to rise.",
  stats: [
    { value: "377M", label: "Tonnes of waste generated annually in India", tag: "Waste Crisis" },
    { value: "1.7L+", label: "Deaths from road accidents yearly", tag: "Road Safety" },
  ],
  need: "Critical Need: Local Solutions",
  needBody: "Schools are uniquely positioned to drive change by educating the next generation.",
} as const;

export const localSolution = {
  tag: "Local Solution",
  title: ["Prarambh Believes", "Schools Can Be", "Changemakers"],
  body: "By empowering students in schools, we create ripple effects across communities. Every school becomes a hub of positive change.",
  steps: [
    { title: "School Registration", body: "Schools formally join Project Prarambh and receive all resources" },
    { title: "Student Empowerment", body: "Students learn, practice, and become Change Ambassadors" },
    { title: "Community Impact", body: "Families adopt new practices; neighborhoods transform" },
  ],
  outcomes: ["Future Responsible Citizens", "Future Changemakers"],
} as const;

export const principle = {
  tag: "Our Core Principle",
  title: "Beyond Skills — Building Habits for Life",
  body: "We move beyond basic classroom lessons to build habits for life. Through the Head-Heart-Hands model, we ensure students become the responsible citizens of tomorrow.",
  cycle: ["Learn", "Care", "Act", "Transform"],
  pillars: [
    {
      key: "head",
      label: "Head",
      title: "Understanding",
      body: "Engaging minds for knowledge acquisition and understanding the logic behind every action.",
      tags: ["Logic", "Knowledge", "Awareness"],
    },
    {
      key: "heart",
      label: "Heart",
      title: "Caring",
      body: "Fostering empathy and commitment so students act out of a genuine care for their environment and community.",
      tags: ["Empathy", "Commitment", "Connection"],
    },
    {
      key: "hands",
      label: "Hands",
      title: "Action",
      body: "Implementing practical solutions that turn classroom knowledge into a lifelong routine.",
      tags: ["Practice", "Implementation", "Habits"],
    },
  ],
  explainer: {
    title: "How the 3H Model Works for Prarambh",
    body: "An explanatory video on our Head-Heart-Hands approach.",
    duration: "4:30 min",
    label: "Explanatory Video",
    src: `${S3}/ExplainerPrarambh.mp4`,
  },
} as const;

export type Campaign = {
  id: string;
  theme: string;
  name: string;
  code: string;
  mission: string;
  facts: { value?: string; icon?: "handshake" | "star" | "trophy"; label: string }[];
  curriculum: { title: string; body: string }[];
};

export const campaigns: Campaign[] = [
  {
    id: "ftm",
    theme: "Waste Management",
    name: "Follow The Monkey",
    code: "FTM Campaign",
    mission:
      "To transform school campuses into zero-waste institutions while building lifelong habits of conscious consumption and segregation.",
    facts: [
      { value: "3", label: "Sessions" },
      { icon: "handshake", label: "Hands-on Projects" },
      { value: "4", label: "Bin System" },
    ],
    curriculum: [
      { title: "Know Your Waste", body: "The 4-Bin System (45-60 min)" },
      { title: "Know Your Plastic", body: "Identifying types and impact (45-60 min)" },
      { title: "Real-Life Problem Solving Projects", body: "Applied learning through projects" },
      { title: "Evaluation & Certification", body: "Assessment and documentation" },
    ],
  },
  {
    id: "smiles",
    theme: "Road Safety",
    name: "SMILES",
    code: "Safety For Miles",
    mission: 'To develop a "Safety First" mindset where students become Safety Ambassadors for their families and peers.',
    facts: [
      { value: "3", label: "Sessions" },
      { icon: "star", label: "Impact" },
      { icon: "trophy", label: "Ambassador" },
    ],
    curriculum: [
      { title: "Road Awareness", body: "Hazard Identification & Prevention" },
      { title: "Track Your Family", body: "Influencing family safety behaviors" },
      { title: "Community Action", body: "Adopting a road to safety" },
      { title: "Become a Safety Ambassador", body: "Lead safety initiatives in your school" },
    ],
  },
];

export const schoolAdvantage = {
  tag: "Why Schools Choose Prarambh",
  title: "The School Advantage",
  body: "Project Prarambh is designed specifically for schools — backed by proven pedagogy, policy alignment, and zero hassle implementation.",
  items: [
    { title: "Zero Academic Disruption", points: ["Choose term-integrated or vacation mode", "No conflict with existing curriculum", "Seamless integration with school calendar"] },
    { title: "Software-Enabled", points: ["Digital lesson delivery & tracking", "Real-time progress monitoring", "Automated impact reporting"] },
    { title: "No Teacher Burden", points: ["Software handles all project management", "Register, invite students, and mentor", "Automatic certification upon completion"] },
    { title: "Free for Schools", points: ["Complete curriculum at no cost", "No hidden fees or subscriptions", "Full program access for your school"] },
    { title: "SDG & NEP Aligned", points: ["SDG 4, 11, 12, 13 Coverage", "NEP 4.24, 4.27, 4.28 Aligned", "Ethical & Constitutional Values"] },
    { title: "Certifications", points: ["Official certificates for all participants", "Digital badges for skill achievements", "Recognition of teacher leadership"] },
  ],
} as const;

export const leadTheMovement = {
  tag: "Professional Tools & Resources",
  title: "Lead the Movement",
  body: "For schools ready to go the extra mile, we provide professional tools to manage and measure real-world impact.",
  tools: [
    { title: "Impact Calculator", body: "Automatically calculate the carbon emissions saved through your school's activities.", points: ["Know your emissions", "Measure your impact", "Get annual report"] },
    { title: "Campus Audit & Infrastructure", body: "Bulk Waste Generator Duties. Right guidelines and segregation systems.", points: ["4-Bin System compliant", "SWM 2026 Ready", "Right SOPs provided"] },
    { title: "Zero-Waste Event Manuals", body: "Blueprints to ensure school fests, sports days, and events leave no trace behind.", points: ["Event planning checklists", "Waste segregation stations", "Volunteer coordination"] },
  ],
  toolkit: {
    title: "Complete Changemaker's Toolkit",
    body: "Every resource you need to turn your school into a sustainability and safety powerhouse. From curriculum materials to impact tracking — it's all here.",
    items: [
      { title: "Projects Ideas", tag: "Ready-to-use Guidelines" },
      { title: "Tracking Tools", tag: "Measure Impact" },
      { title: "Waste Segregation", tag: "Right Waste Segregation SOPs" },
      { title: "Support", tag: "Knowledge and Implementation" },
    ],
  },
} as const;

export const testimonials = {
  tag: "Real Stories",
  title: "Our Changemakers' Testimonials",
  body: "Hear directly from principals, students, and educators about their Prarambh journey and the impact they're creating.",
  items: [
    {
      tag: "Leadership",
      title: "Principal's Message",
      subtitle: "Euro School Metro Campus",
      body: "A principal's perspective on how Prarambh transformed their school's commitment to sustainability and student empowerment.",
      src: `${S3}/EuroSchoolMetroPrincipalMessage%20.mp4`,
    },
    {
      tag: "Program",
      title: "The Prarambh Experience",
      subtitle: "Student Journey",
      body: "Explore what it's like to be part of the Prarambh program—from learning to acting to making real community impact.",
      src: `${S3}/student-journey.mp4`,
    },
    {
      tag: "Success",
      title: "Impact Story",
      subtitle: "St. John's School",
      body: "See how St. John's became a zero-waste champion school and inspired their entire community to adopt sustainable practices.",
      src: `${S3}/st-johns-school.mp4`,
    },
  ],
} as const;

/** Program presence shown on the live site's embedded map. */
export const presence = ["Mumbai", "Thane", "Bangalore", "Hyderabad"] as const;

export const marqueeWords = [
  "Follow The Monkey",
  "SMILES",
  "Safety For Miles",
  "Zero-Waste Campuses",
  "4-Bin System",
  "Know Your Plastic",
  "Road Awareness",
  "Safety Ambassador",
] as const;

export const marqueeWordsAlt = [
  "Head",
  "Heart",
  "Hands",
  "Learn",
  "Care",
  "Act",
  "Transform",
  "Changemakers",
  "SDG & NEP Aligned",
  "Free for Schools",
] as const;

export const alignment = {
  sdg: [
    { code: "4", name: "Quality Education" },
    { code: "11", name: "Sustainable Cities and Communities" },
    { code: "12", name: "Responsible Consumption and Production" },
    { code: "13", name: "Climate Action" },
  ],
  nep: ["4.24", "4.27", "4.28"],
} as const;

/** Partner logos as shown on https://www.rnisargfoundation.com/ (foundation-wide, not Prarambh-specific). */
export const partnerGroups = [
  {
    title: "Government Partners",
    logos: [
      `${PARTNERS}/6d82ba_05c7f34b289f40a0978aa19ad6a166de.webp`,
      `${PARTNERS}/6d82ba_15868fafdbcd419a903fe33ce67dad08.webp`,
      `${PARTNERS}/6d82ba_39565bca1f0c41238df03e78860b703b.webp`,
      `${PARTNERS}/6d82ba_7cc7f1f44d204e7aae77e105ae0ec71c.webp`,
    ],
  },
  {
    title: "Collaborators",
    logos: [
      `${PARTNERS}/6d82ba_6a039cbba3a84f23a9f1bea438fc8005.webp`,
      `${PARTNERS}/6d82ba_063513fc69b143ab8930ad12df08fa84.webp`,
      `${PARTNERS}/6d82ba_3cee39feb6144bd483d897770a5e64a1.webp`,
      `${PARTNERS}/6d82ba_c7a32f4bae814e308e2f422c6cf57721.webp`,
      `${PARTNERS}/6d82ba_34ba0f28f3314c0d92fc21719a3ff5e6.webp`,
      `${PARTNERS}/6d82ba_21dda1b54d3a41bf8520258d5e88ffaa.webp`,
      `${PARTNERS}/6d82ba_293dda2c9ae14be18a05f6258ae86f93.webp`,
      `${PARTNERS}/6d82ba_b6c37c794e07401d961742210942b4f5.webp`,
      `${PARTNERS}/6d82ba_83448783817e48af9875227b4aba1aaf.webp`,
      `${PARTNERS}/6d82ba_60a14c46d7f244beacb17a5a13cecf55.webp`,
      `${PARTNERS}/6d82ba_28e92c575451443894832275fd09749f.webp`,
    ],
  },
  {
    title: "CSR Partners",
    logos: [
      `${PARTNERS}/6d82ba_fb69a8d529e04ca7b30ec2fc90269b71.webp`,
      `${PARTNERS}/6d82ba_73439f5017c7416d81f85a21bca6210e.webp`,
      `${PARTNERS}/6d82ba_f19a006ee2ca41fe9e483b0df762fac9.webp`,
      `${PARTNERS}/6d82ba_39a9178dc7d148a9a10f909b6b31fa90.webp`,
      `${PARTNERS}/6d82ba_79c926df007e4ed4880a94cebe6880a5.webp`,
      `${PARTNERS}/6d82ba_c06f9587a3434f4dae6391eba53a09ae.webp`,
      `${PARTNERS}/6d82ba_d5386e7713d146398b69ab3db48e5145.webp`,
      `${PARTNERS}/6d82ba_9045a7aaf79e46a5af79ec6fa638408c.webp`,
    ],
  },
] as const;

export const foundation = {
  name: "RNisarg Foundation",
  descriptor: "Doctor-Founded · Women-Led",
  /** First two sentences of the foundation's own site description (rnisargfoundation.com). */
  mission:
    "RNisarg Foundation is a doctor-led not for profit, advancing environmental health through climate-conscious waste management and green healthcare practices. We design solutions for often invisible waste streams and environmental risks that directly impact public health.",
  since: "Since 2016",
  milestone: "10 Years of Impact",
  address: "Senses Eye and ENT Hospital, 2nd Floor, Beauty Arcade, Next to Hotel Fishland, Khopat, Thane",
  email: "support@rnisargfoundation.com",
  phones: ["9323783266", "9820012496"],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/rnisarg-foundation/" },
    { label: "Instagram", href: "https://www.instagram.com/rnisargfoundation/" },
    { label: "Facebook", href: "https://www.facebook.com/rnisargfoundation" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCVv_Kg830SACIRJ-C811myA" },
  ],
  programmes: ["Sakhi", "Prarambh", "Green Pharmacy", "Green Health Care"],
} as const;

export const finalCta = {
  title: "Ready to Transform Your School?",
  body: "Join 100+ schools across India that are building responsible citizens through Project Prarambh.",
  cta: "Register Your School",
} as const;

export const navItems = [
  { id: "mission", label: "Mission" },
  { id: "approach", label: "Our Approach" },
  { id: "campaigns", label: "Campaigns" },
  { id: "journey", label: "Journey" },
  { id: "stories", label: "Testimonials" },
  { id: "contact", label: "Contact" },
] as const;
