export type Project = {
  title: string;
  description: string;
  languages: string[];
  website?: string;
  video?: string;
};

export const projects: Project[] = [
  {
    title: "Recipe Finder",
    description: "A mobile app focused on Filipino dishes that helps users discover recipes easily. Enter available ingredients or upload an image to get meal ideas, then save favorite recipes for later.",
    languages: ["JavaScript"],
  },
  {
    title: "PetSit Connect",
    description: "A mobile application that connects pet owners with trusted pet sitters. Users can find care services, manage bookings, communicate with sitters, and keep pets cared for when owners are unavailable.",
    languages: ["TypeScript", "PHP"],
    video: "https://www.jasminebarnachea.site/PetSit-Konek.mp4",
  },
  {
    title: "AiDeaMo",
    description: "An AI-powered capstone title generator for IT and Computer Science students that creates five tailored project-title ideas at a time.",
    languages: ["Gemini", "TypeScript"],
    website: "https://ai-capstone-title-generator.vercel.app",
  },
  {
    title: "Cafe Pulse",
    description: "A point-of-sale and analytics system for cafés. It manages orders, payments, receipts, staff activity, product performance, and AI-powered business insights from one dashboard.",
    languages: ["TypeScript", "Groq AI"],
    website: "https://cafe-pulse-advertise.vercel.app",
  },
  {
    title: "LGU-DigiVault",
    description: "A digital records and AI-powered archiving system for local government units. Administrators can organize, secure, track, and share official documents, while constituents can access authorized records and receive release notifications.",
    languages: ["JavaScript", "Grok AI"],
    website: "https://lgu-digi-vault.vercel.app",
  },
  {
    title: "CareerBridge AI",
    description: "An AI-powered resume analysis and recruitment system that matches applicants with suitable positions. It generates match scores, identifies missing skills, recommends roles, and helps administrators manage applications and interviews.",
    languages: ["TypeScript", "Grok AI"],
    website: "https://career-bridge-ai-mauve.vercel.app",
  },
  {
    title: "TriFare Agoo",
    description: "A mobile app for checking official tricycle fares, exploring routes and local landmarks, and planning trips around Agoo, La Union.",
    languages: ["React Native", "Expo Go"],
  },
];

export type FocusArea = {
  title: string;
  text: string;
  tags: string[];
};

// Kept as a separate export so the Focus section can render focus areas
// independently from the project showcase cards.
export const focusAreas: FocusArea[] = [
  { title: "Web development", text: "Building responsive pages with HTML, CSS, JavaScript, and TypeScript.", tags: ["HTML / CSS", "JavaScript", "TypeScript"] },
  { title: "Mobile development", text: "Exploring modern mobile application workflows with React and Expo Go.", tags: ["React", "Expo Go", "UI basics"] },
  { title: "Data & backend", text: "Working with databases, Laravel, RESTful APIs, and structured application logic.", tags: ["MySQL", "MongoDB", "Laravel"] },
  { title: "Networks", text: "Certified in networking foundations, switching, routing, wireless, security, and automation.", tags: ["CCNA", "Routing", "Security"] },
];

export type Certification = {
  title: string;
  image: string;
};

export const certifications: Certification[] = [
  { title: "CCNA: Enterprise Networking, Security, and Automation", image: "ccna-enterprise" },
  { title: "CCNA: Switching, Routing, and Wireless Essentials", image: "ccna-switch" },
  { title: "CCNAv7: Introduction to Networks", image: "ccnav7" },
  { title: "Introduction to Cybersecurity", image: "intro" },
  { title: "Oracle Database Programming with SQL — English", image: "oracle" },
  { title: "Salesforce VIP Program", image: "smartbridge" },
];

export const tools = ["C++", "Java", "HTML", "CSS", "JavaScript", "TypeScript", "React", "Expo Go", "MySQL", "MongoDB", "Laravel", "REST APIs", "Networking"];

export const stackGroups = [
  { name: "Frontend", tools: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Vue.js", "Flutter", "Tailwind CSS", "Expo Go"] },
  { name: "Backend & Data", tools: ["PHP", "Laravel", "MySQL", "REST APIs", "Java", "C++", "MongoDB"] },
  { name: "Networking", tools: ["Networking", "CCNA", "Routing", "Switching"] },
];
