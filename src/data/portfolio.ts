import type {
  Experience,
  Highlight,
  StackGroup,
  Stat,
} from "@/types/portfolio";

export const FULL_NAME = "Harsh Chaklasiya";
export const INITIALS = "HC";
export const ROLE = "Senior Software Engineer · Mobile & AI Automation";
export const EMAIL = "ghanshyam.chaklasiya@gmail.com";
export const PHONE = "+91 9033066890";
export const LOCATION = "Surat, India";

export const stats: Stat[] = [
  { value: "5+", label: "years shipping mobile apps" },
  { value: "14+", label: "products & apps shipped" },
  { value: "20M+", label: "user reach across the globe" },
  { value: "3+", label: "Android devs onboarded & mentored" },
];

export const about: string[] = [
  "I'm a Senior Software Engineer with 5+ years of experience turning product ideas into reliable Android apps. Starting from foundational Java and custom XML layouts, I grew into modern Kotlin, Jetpack libraries, and Jetpack Compose—contributing to 14+ production apps used by 20M+ people worldwide, building native–web JavaScript bridges, and mentoring 3+ junior Android developers.",
  "Beyond traditional mobile engineering, I've integrated AI agents, structured prompt engineering, and workflow automation into my day-to-day build process. Today, AI-assisted workflows drive 60–80% of my implementation speed, letting me spend more time on clean architecture, app stability, and real product impact.",
];

export const resumeSkills: StackGroup[] = [
  {
    label: "Core Android",
    items: ["Java", "Android SDK", "XML Layouts", "Android Studio"],
  },
  {
    label: "Modern Android",
    items: ["Kotlin", "Jetpack Libraries", "Jetpack Compose"],
  },
  {
    label: "AI Agents & Automation (60–80% of delivery)",
    items: [
      "AI Agents",
      "Workflow Automation",
      "Prompt Engineering",
      "AI-Assisted Development",
      "AI Image Generation",
    ],
  },
  {
    label: "Web & Bridges",
    items: ["Web Technologies", "JavaScript Bridges (Android & iOS)", "WordPress"],
  },
];

export const experience: Experience[] = [
  {
    role: "Software Developer",
    company: "Optimumbrew Technology – Surat",
    companyUrl: "",
    period: "12/2021 – 12/2026",
    about:
      "Built and maintained a suite of creative design, video, and social publishing apps—spanning image/video editors, social scheduling, web-based authentication, and cloud sync for millions of creators.",
    points: [
      "Engineered core Android features and real-time image editing tools in Java and Android Studio across high-traffic consumer apps.",
      "Modernized app architecture and UI development using Kotlin, Jetpack libraries, and Jetpack Compose for cleaner, maintainable releases.",
      "Built cross-platform JavaScript bridges connecting web experiences with native Android and iOS clients, alongside rapid AI-assisted web prototypes.",
      "Onboarded and mentored 3+ junior Android developers through code reviews, core Android fundamentals, and hands-on feature delivery.",
      "Integrated AI agents, workflow automation, prompt engineering, and AI-powered image generation directly into daily development and product workflows.",
    ],
  },
  {
    role: "Internship",
    company: "TrueLine Solution – Surat",
    companyUrl: "",
    period: "07/2018",
    about: "Web development internship.",
    points: ["Worked on WordPress development."],
  },
  {
    role: "Event Participation",
    company: "Hackathon Event – Surat",
    companyUrl: "",
    period: "2017",
    about: "Competitive engineering event.",
    points: ["Participated in Hackathon 2017."],
  },
];

export const productsWorkedOn = [
  {
    name: "Invitation Maker (1Invites)",
    summary:
      "Digital event invitation and RSVP card maker featuring an AI image generator, AI template autofill, shareable links, and customizable templates.",
    tags: ["Android", "Java", "Kotlin", "AI Image Generator", "AI Autofill"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.optimumbrewlab.invitationcardmaker",
  },
  {
    name: "Brochure Maker",
    summary:
      "Pamphlet and digital brochure editor for creating multi-page marketing and business collateral.",
    tags: ["Android", "Image Editing", "Design Tools"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.bg.brochuremaker",
  },
  {
    name: "PostWizz",
    summary:
      "Social media post maker and scheduler for creating and publishing branded campaigns.",
    tags: ["Android", "Social Media", "Scheduling"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.bg.socialcardmaker",
  },
  {
    name: "Thumbnail Maker",
    summary:
      "Banner, channel art, and video thumbnail editor built with ready-to-use creative layouts.",
    tags: ["Android", "Graphics", "Thumbnails"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.rollerbannermaker",
  },
  {
    name: "PlanWiz",
    summary:
      "Digital daily planner, habit tracker, and journal app with customizable planner templates.",
    tags: ["Android", "Productivity", "Planner"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.planner.journal",
  },
  {
    name: "Flyer Maker (FlyerWiz)",
    summary:
      "Marketing flyer and AI poster design app offering thousands of editable promotional templates.",
    tags: ["Android", "Java", "Kotlin", "AI Design"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.bg.flyermaker",
  },
  {
    name: "Poster Maker",
    summary:
      "Poster and AI flyer creation tool for businesses, events, and social promotions.",
    tags: ["Android", "Poster Editor", "Templates"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.nra.flyermaker",
  },
  {
    name: "Menu Maker",
    summary:
      "Restaurant menu and price-list design app tailored for cafes, hotels, and food businesses.",
    tags: ["Android", "Design Editor", "Templates"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.menu.maker",
  },
  {
    name: "Intro Maker",
    summary:
      "Animated intro and outro video maker for creators, promos, and social video branding.",
    tags: ["Android", "Video Editing", "Animations"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.oneintro.intromaker",
  },
  {
    name: "LogoWiz",
    summary:
      "AI-powered logo maker and brand identity creator with customizable vector-style templates.",
    tags: ["Android", "AI Logo", "Branding"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.bg.logomaker",
  },
  {
    name: "Infographics",
    summary:
      "Infographic, timeline, and flowchart maker for turning data and workflows into visual graphics.",
    tags: ["Android", "Data Visualization", "Diagrams"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.infographicmaker",
  },
  {
    name: "Mockup Generator",
    summary:
      "Product and apparel mockup creator for previewing logos and artwork on T-shirts and merchandise.",
    tags: ["Android", "Mockups", "Rendering"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mockup.generator",
  },
  {
    name: "Video Flyer",
    summary:
      "Animated video flyer creator combining motion templates, typography, and promotional media.",
    tags: ["Android", "Video Templates", "Motion"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.videoflyermaker",
  },
  {
    name: "Marketing Video Maker",
    summary:
      "Slideshow and video ad maker for producing short promotional marketing videos on mobile.",
    tags: ["Android", "Video Ads", "Marketing"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.digitalmarketing.slideshowmaker",
  },
];

export const resumeProjects = [
  {
    title: "TENN-CRIC-CLUB",
    subtitle: "Diploma Final Year Project",
    description:
      "Diploma Final Year Project — An Android app built for sports clubs to organize tournaments, coordinate teams, and run events online.",
    highlights: [
      "In-app team chat for match and event coordination.",
      "Online voting system for selecting team captains.",
      "Venue booking and tournament schedule management.",
    ],
    techStack: ["Android", "Java"],
    liveUrl: "https://harshchaklaseeya.github.io/tenncricclub/",
  },
  {
    title: "SCAN-IT",
    subtitle: "B.E. Final Year Project",
    description:
      "B.E. Final Year Project — A smart in-store shopping Android app that streamlines product discovery and self-checkout.",
    highlights: [
      "Instant QR-code scanning for product details and compatibility.",
      "Real-time in-store stock availability checks.",
      "Integrated online checkout and digital payments.",
    ],
    techStack: ["Android", "Java", "QR Scanning", "Payments"],
    liveUrl: "https://harshchaklaseeya.github.io/scanit/",
  },
  {
    title: "MultiMo",
    subtitle: "Currently Working",
    description:
      "Currently Working — An AI-first platform bringing top AI models and creative tools together in a single unified workspace.",
    highlights: [
      "Unified access to leading text, code, and image AI models.",
      "Streamlined workflows for prompt engineering and automation.",
      "Built with a fast, responsive Next.js static-export architecture.",
    ],
    techStack: ["Next.js", "TypeScript", "AI Models", "Tailwind CSS"],
    liveUrl: "https://harshchaklaseeya.github.io/multimo/",
  },
];

export const education = [
  {
    institution: "Shantilal Shah Government Engineering College – Bhavnagar",
    year: "2021",
    credential: "Degree: Information Technology",
    details: ["Studied from 2018 to 2021.", "GPA: 7.90/10"],
  },
  {
    institution: "Dr. S. & S.S. Ghandhy Government Engineering College – Surat",
    year: "2018",
    credential: "Diploma: Information Technology",
    details: ["Studied from 2015 to 2018 with 85%.", "GPA: 8.98/10"],
  },
  {
    institution: "Jamnaba Govindji Makwana School – Surat",
    year: "2015",
    credential: "10th Board Examination",
    details: ["Completed in 2015 with 82%.", "GPA: 493/600"],
  },
];

export const highlights: Highlight[] = education.map((e) => ({
  title: `${e.credential} (${e.year})`,
  text: `${e.institution}. ${e.details.join(" ")}`,
}));

export const stack: StackGroup[] = [
  {
    label: "Mobile",
    items: [
      "Java",
      "Android",
      "XML Layouts",
      "Android Studio",
      "Kotlin",
      "Jetpack Libraries",
      "Jetpack Compose",
    ],
  },
  {
    label: "Web & Bridges",
    items: ["Web Technologies", "JavaScript Bridges", "WordPress"],
  },
  {
    label: "AI & Automation",
    items: [
      "AI Prompting",
      "AI Agents",
      "Workflow Automation",
      "AI Image Generation",
    ],
  },
];
