/**
 * lib/content.ts — Single source of truth for all site copy.
 *
 * Copy is taken VERBATIM from the live site (https://www.cognexa.co.za) per the
 * rebuild scope. Two known live-site typos are preserved for 1:1 parity and are
 * flagged in the project notes rather than silently changed:
 *   - hero sub: "our clients businesses"  (→ arguably "clients' businesses")
 * Do not paraphrase these strings without approval.
 */

export const site = {
  name: "Cognexa",
  legalName: "Cognexa (PTY) Ltd",
  brandline: "AI Business Solutions",
  url: "https://www.cognexa.co.za",
  email: "admin@cognexa.co.za",
  // Socials — confirm exact handles before launch (flagged in notes).
  socials: {
    instagram: "https://www.instagram.com/cognexa.ai/",
    linkedin: "https://www.linkedin.com/company/cognexa/",
  },
  country: "South Africa",
  areaServed: "ZA",
} as const;

export const nav = {
  links: [
    { label: "Solutions", href: "#solutions" },
    { label: "Features", href: "#features" },
    { label: "Services", href: "#services" },
  ],
  cta: { label: "Get Started", href: "#contact" },
} as const;

export const hero = {
  headline: "Empower your business with AI Solutions.",
  sub: "We provide businesses with AI solutions specifically tailored to our clients businesses. Whether they need lead generation, marketing, AI agents, chat bots, CRMs etc. If there is a gap we will fill it.",
  ctaPrimary: { label: "Get Started", href: "#contact" },
  ctaSecondary: { label: "Discover More", href: "#solutions" },
  trustedLabel: "Trusted by leading businesses",
} as const;

export const trustedAvatars = [
  "/images/avatar-1.webp",
  "/images/avatar-2.webp",
  "/images/avatar-3.webp",
] as const;

export const tailored = {
  eyebrow: "Tailored AI for your success.",
  headlineParts: ["No templates...", "No shortcuts...", "No one-size-fits-all fixes..."],
  body: "We start from scratch every single time — mapping your processes, understanding your challenges, and building something that fits your business like it was made for it. Because it was.",
  leaders: "Collectively our team has worked with major industry leaders.",
  future: "The future of business is AI.",
} as const;

export const solutions = {
  intro: "We deliver AI solutions that drive growth and efficiency for YOUR business.",
  cards: [
    {
      title: "Lead Generation",
      copy: "Boost your sales pipeline with intelligent lead targeting.",
      image: "/images/sol-lead-generation.webp",
      alt: "Cognexa quality-leads funnel visual",
    },
    {
      title: "AI Agents",
      copy: "Automate interactions and support with inbound/outbound AI agents.",
      image: "/images/sol-ai-agents.webp",
      alt: "Cognexa AI agents visual",
    },
    {
      title: "CRM Integration",
      copy: "Seamlessly integrate AI into your existing customer relationship tools.",
      image: "/images/sol-crm-integration.webp",
      alt: "Cognexa CRM integration visual",
    },
  ],
} as const;

export const features = {
  headline: "Explore the core capabilities that make our AI solutions stand",
  headlineAccent: "OUT", // rendered red
  items: [
    {
      num: "01",
      title: "Streamline complex workflows.",
      copy: "Our AI automates repetitive tasks across departments, reducing manual effort and increasing overall productivity.",
      image: "/images/feat-streamline.webp",
      alt: "Streamline complex workflows visual",
    },
    {
      num: "02",
      title: "AI Agents that work 24/7 365 days a year.",
      copy: "Our AI agents handle the calls, queries, dms, emails, messages and comments on social media when you are too busy to do so. We are NOT here to replace humans, but rather to assist where humans fall short. Our AI doesn't sleep, go on leave, get sick. It just works...",
      image: "/images/feat-247-agents.webp",
      alt: "24/7 AI agents visual",
    },
    {
      num: "03",
      title: "Integration with your favourite tools.",
      // Live-site source reads "seamlessly connec" — corrected to "connect" per scope §5.
      copy: "Our AI solutions can seamlessly connect with most existing software, enhancing functionality and collaboration effortlessly. And if it can't it's only a matter of time before it does.",
      image: "/images/feat-integrations.webp",
      alt: "Integration with favourite tools visual",
    },
  ],
} as const;

export const services = {
  eyebrow: "Services",
  headline: "Tailored for every business size.",
  intro: "Our AI solutions are designed to fit the unique needs of any business big or small! From local barber shops to International Corporate GIANTS.",
  cards: [
    {
      num: "01",
      title: "Web Design",
      copy: "Your website is your digital storefront. We build fast, modern, and conversion-focused websites from the ground up and keep them running with dependable hosting, so you're always open for business.",
      tags: ["Websites", "Hosting", "Conversion"],
    },
    {
      num: "02",
      title: "Sales Automation",
      copy: "Your sales pipeline shouldn't depend on someone remembering to follow up. Our AI works around the clock qualifying leads, sending the right message at the right time, and moving prospects through your funnel automatically. Your team closes deals. We handle everything else.",
      tags: ["Lead qualifying", "Follow-ups", "Funnels"],
    },
    {
      num: "03",
      title: "Customer Support Automation",
      copy: "Forget 'Press 1 for support.' Our AI agents don't work from rigid menus or scripted prompts — they hold real, dynamic conversations, understand context, and resolve issues just like a knowledgeable human would. Your customers get genuine support, not a frustrating maze of options.",
      tags: ["Live chat", "Voice", "Context-aware"],
    },
    {
      num: "04",
      title: "CRM Dashboards",
      copy: "Stop juggling spreadsheets and disconnected tools. We build tailored CRM dashboards that centralise your customer data, track every touchpoint, and give your team the visibility they need to build stronger relationships and close more deals.",
      tags: ["Dashboards", "Data", "Touchpoints"],
    },
    {
      num: "05",
      title: "Endless Possibilities",
      copy: "This is just a glimpse of what we do. The full list of our capabilities is a lot longer than the list of things we can't do. Put it this way — given an unlimited budget, we could build you your own JARVIS. A fully intelligent AI system that runs your business autonomously, just like Tony Stark's. The technology isn't fictional. We just need the brief.",
      tags: ["Custom builds", "Autonomous AI", "JARVIS"],
      wide: true,
    },
  ],
} as const;

export const stats = {
  headline: "Efficient. Scalable. Intelligent. Welcome to Cognexa AI.",
  items: [
    { value: 48, prefix: "+", suffix: "%", label: "Average Efficiency Boost" },
    { value: 21, prefix: "-", suffix: "%", label: "Average Operational Costs" },
    { value: 2500, prefix: "", suffix: "+", label: "Successful Deployments" },
    { value: 21, prefix: "", suffix: "", label: "Collective Years of AI Expertise" },
  ],
} as const;

export const testimonials = {
  headline: "What some of our clients say.",
  items: [
    {
      name: "Mark.D",
      role: "Founder, Tech SaaS",
      quote:
        "Cognexa has helped my team focus on the important tasks...making more money! AI agents handle all the support and general queries. MASSIVE time saver!",
    },
    {
      name: "Celine.W",
      role: "CEO, Modeling Agency",
      quote:
        "In the modeling industry we get tons of applicants and never get time to view all the applicants, Cognexa helped us qualify and vet each applicant with ease.",
    },
    {
      name: "Peter.B",
      role: "Marketing Director, E-Com",
      quote:
        "Our ad spend stayed exactly the same but our ROAS increased by 300%, I don't know how you guys do it but keep it up!",
    },
  ],
} as const;

export const faq = {
  headline: "Frequently asked questions.",
  // The three questions live on the current site (kept 1:1). Additional POPIA /
  // languages / CRM questions are proposed in the project notes for approval.
  items: [
    {
      q: "What does Cognexa do?",
      a: "Cognexa builds custom AI-powered automation systems for businesses - from intelligent WhatsApp chatbots and social media automation to CRM integrations and workflow systems that eliminate manual, repetitive work.",
    },
    {
      q: "What kinds of businesses do you work with?",
      a: "We work with SMEs across South Africa looking to automate their customer communication, sales pipelines, and back-office operations - including automotive dealerships, service businesses, and trade companies.",
    },
    {
      q: "How long does a typical project take?",
      a: "It depends on scope, but most clients see their first automated workflow live within 2–4 weeks. Larger projects with CRM integrations, AI voice agents, or multi-channel automation are delivered in phased rollouts so you get value quickly.",
    },
  ],
} as const;

export const finalCta = {
  headlineLead: "Scale your business with Cognexa AI.",
  headlineEmph: "Start today.",
  headlineTail: "Or get left behind.",
  ctaPrimary: { label: "Get Started", href: "#contact" },
  ctaSecondary: { label: "Learn More", href: "#services" },
  form: {
    heading: "Tell us about your business.",
    submitLabel: "Submit",
    fields: {
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      messagePlaceholder: "What do you need the AI to do?",
    },
  },
} as const;

export const footer = {
  brand: "Cognexa AI",
  tagline: "The future of business is AI.",
  menu: [
    { label: "Solutions", href: "#solutions" },
    { label: "Advantages", href: "#features" },
    { label: "Services", href: "#services" },
    { label: "Terms and Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
} as const;
