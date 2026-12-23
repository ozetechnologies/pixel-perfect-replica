import {
  Blocks,
  Bot,
  Building2,
  Cloud,
  Cog,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Hotel,
  Landmark,
  type LucideIcon,
  PenTool,
  Plug,
  Rocket,
  ShoppingBag,
  Truck,
} from "lucide-react";

export const NAV = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "solutions", label: "Solutions" },
  { id: "work", label: "Our Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const CONTACT_EMAIL = "info@ozetechnologies.com";

export const FEATURED_SERVICES = [
  {
    key: "custom",
    title: "Custom Software Development",
    text: "Software shaped around the way your business actually works — designed, engineered and maintained end to end.",
  },
  {
    key: "ai",
    title: "AI & Machine Learning",
    text: "LLM applications, RAG pipelines, AI agents and predictive models wired into real workflows.",
  },
  {
    key: "web",
    title: "Web Application Development",
    text: "Fast, secure web platforms built for complex logic and heavy daily use.",
  },
  {
    key: "mobile",
    title: "Mobile App Development",
    text: "Native-feeling iOS and Android apps from a single modern codebase.",
  },
  {
    key: "saas",
    title: "SaaS Development",
    text: "Multi-tenant products with billing, roles and analytics, ready to scale.",
  },
] as const;

export const MORE_SERVICES: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "ERP & CRM Solutions",
    text: "Unified systems for operations, sales and customer data.",
    icon: Blocks,
  },
  {
    title: "E-commerce Development",
    text: "Storefronts, catalogues and checkout flows built to convert.",
    icon: ShoppingBag,
  },
  {
    title: "API Development & Integrations",
    text: "Clean, documented APIs that connect your tools and partners.",
    icon: Plug,
  },
  {
    title: "Cloud Solutions",
    text: "Architecture, migration and deployment on AWS and Azure.",
    icon: Cloud,
  },
  {
    title: "Business Automation",
    text: "Replace repetitive manual work with reliable automated flows.",
    icon: Cog,
  },
  {
    title: "UI/UX & Product Design",
    text: "Research, interface design and prototypes users understand instantly.",
    icon: PenTool,
  },
];

export const TECH = [
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript"], x: 16, y: 18 },
  { name: "Backend", items: ["Python", "Node.js", "ASP.NET Core", "Django", "FastAPI"], x: 84, y: 18 },
  { name: "Mobile", items: ["Flutter", "React Native"], x: 9, y: 54 },
  { name: "AI", items: ["LLMs", "RAG", "AI Agents", "Machine Learning"], x: 91, y: 54 },
  { name: "Databases", items: ["PostgreSQL", "SQL Server", "MongoDB", "Redis"], x: 20, y: 87 },
  { name: "Infrastructure", items: ["Docker", "AWS", "Azure"], x: 80, y: 87 },
] as const;

export const INDUSTRIES: { name: string; text: string; icon: LucideIcon }[] = [
  {
    name: "Healthcare",
    text: "Patient portals, clinic management and secure health data platforms.",
    icon: HeartPulse,
  },
  {
    name: "Education",
    text: "Learning platforms, student systems and digital classrooms.",
    icon: GraduationCap,
  },
  {
    name: "E-commerce",
    text: "Storefronts, marketplaces and order management at scale.",
    icon: ShoppingBag,
  },
  {
    name: "Finance",
    text: "Dashboards, reporting tools and secure transaction workflows.",
    icon: Landmark,
  },
  {
    name: "Real Estate",
    text: "Listing platforms, CRM pipelines and property management tools.",
    icon: Home,
  },
  {
    name: "Hospitality",
    text: "Booking engines, guest experiences and operations software.",
    icon: Hotel,
  },
  {
    name: "Logistics",
    text: "Fleet tracking, dispatch and warehouse management systems.",
    icon: Truck,
  },
  {
    name: "Manufacturing",
    text: "Production planning, inventory and quality control platforms.",
    icon: Factory,
  },
  {
    name: "Startups",
    text: "MVPs and first products engineered to grow past launch.",
    icon: Rocket,
  },
  {
    name: "Enterprise",
    text: "Large-scale internal systems, integrations and modernisation.",
    icon: Building2,
  },
];

export const PROCESS = [
  { n: "01", title: "Discover", text: "We learn your business, users and goals." },
  { n: "02", title: "Strategize", text: "Scope, architecture and a clear roadmap." },
  { n: "03", title: "Design", text: "Interfaces and flows, prototyped and tested." },
  { n: "04", title: "Develop", text: "Iterative engineering with regular demos." },
  { n: "05", title: "Test", text: "Quality, performance and security checks." },
  { n: "06", title: "Launch", text: "Deployment, handover and ongoing support." },
] as const;

export const WHY = [
  {
    title: "Custom-built solutions",
    text: "Nothing off the shelf. Every system is engineered around your requirements.",
  },
  {
    title: "Business-focused engineering",
    text: "Technical decisions are measured against the outcome you need.",
  },
  { title: "Scalable architecture", text: "Foundations designed to grow with your product." },
  { title: "Modern technology", text: "Current, well-supported tools chosen for the job." },
  { title: "User-centered design", text: "Interfaces people understand without a manual." },
  { title: "Transparent communication", text: "Clear progress, honest timelines, no surprises." },
  { title: "Long-term support", text: "We stay after launch to maintain and improve." },
] as const;

export const PROJECT_TYPES = [
  "Custom software",
  "Web app",
  "Mobile app",
  "AI solution",
  "SaaS product",
  "ERP / CRM",
  "E-commerce",
  "Something else",
] as const;

export const AI_ICON = Bot;
