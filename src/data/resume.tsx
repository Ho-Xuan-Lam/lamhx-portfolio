import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Postgresql } from "@/components/ui/svgs/postgresql";

export const DATA = {
  name: "Ho Xuan Lam",
  greetingName: "Lam",
  initials: "HXL",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "AI Developer",
  location: "Da Nang, Viet Nam",
  description:
    "AI Developer in Da Nang, using AI workflows across development, from requirement analysis to testing. I specialize in React and Next.js web apps for international teams.",
  summary:
    "I have been at [FPT Software Da Nang](#work) since 2021, building enterprise web applications for international clients. On my current project, AI skills and workflows handle requirement analysis, planning, coding and testing, and I review and confirm the output to ensure quality.\n\nMy core skills are React, Next.js and TypeScript, with hands-on experience in SSR/CSR architectures, Backend-for-Frontend layers, reusable UI components and frontend performance. I work with clients directly in English, from daily meetings to requirement discussions, and I have mentored junior developers.",
  // Put a photo in /public and set its path here, e.g. "/me.jpg".
  avatarUrl: "",
  skills: [
    {
      category: "AI-driven development",
      items: [
        { name: "AI-assisted development" },
        { name: "AI workflows" },
        { name: "AI-generated code review" },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React", icon: ReactLight },
        { name: "Next.js", icon: NextjsIconDark },
        { name: "TypeScript", icon: Typescript },
        { name: "JavaScript" },
        { name: "Redux-Saga" },
        { name: "Tailwind CSS" },
        { name: "MUI" },
      ],
    },
    {
      category: "Architecture",
      items: [{ name: "SSR / CSR / SPA" }, { name: "Backend-for-Frontend" }],
    },
    {
      category: "Backend and data",
      items: [
        { name: "REST APIs" },
        { name: "Spring Boot" },
        { name: "PostgreSQL", icon: Postgresql },
      ],
    },
    {
      category: "Testing and delivery",
      items: [{ name: "Jest" }, { name: "Git" }, { name: "CI/CD" }, { name: "AWS" }],
    },
  ] as {
    category: string;
    items: { name: string; icon?: React.ComponentType<{ className?: string }> }[];
  }[],
  navbar: [{ href: "#hero", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "lamhx.qtri@gmail.com",
    // Add LinkedIn here with the same shape to show it in the dock.
    social: {
      GitHub: {
        url: "https://github.com/Ho-Xuan-Lam",
        icon: Icons.github,
      },
      Email: {
        url: "mailto:lamhx.qtri@gmail.com",
        icon: Icons.email,
      },
    },
  },
  work: [
    {
      company: "FPT Software Da Nang",
      title: "Frontend Web Developer",
      start: "Dec 2021",
      end: "Present",
      highlights: [
        "Use AI skills and workflows on the current project to automate requirement analysis, planning, coding and testing, and review the output for quality.",
        "Design and build scalable frontend architectures with React and Next.js (SSR/CSR hybrid).",
        "Develop complex TypeScript applications with Redux-Saga state management.",
        "Implemented a Backend-for-Frontend layer to decouple the frontend from backend services.",
        "Build reusable UI component systems aligned with UI/UX standards.",
        "Reduced page load time and improved bundle efficiency.",
        "Write unit tests with Jest and contribute to CI/CD pipelines and deployment.",
        "Work with international clients in English in daily meetings and requirement discussions.",
      ],
    },
    {
      company: "FPT Software Da Nang",
      title: "Automation Tester",
      start: "Sep 2021",
      end: "Nov 2021",
      highlights: ["Gained experience in test case design and automation patterns."],
    },
  ],
  education: [
    {
      school: "Hue University of Science",
      degree: "Bachelor of Information Technology, GPA 3.18/4.0",
      start: "2017",
      end: "2021",
    },
  ],
  projects: [
    {
      title: "AI-Driven Development Project",
      meta: "Most recent project, ongoing",
      highlights: [
        "Use AI skills and workflows to automatically analyze requirements, create plans, write code and run tests.",
        "Review and confirm the AI output as the developer in the loop.",
        "Ensure the quality of what is delivered.",
      ],
      technologies: ["AI skills", "AI workflows", "Code review"],
    },
    {
      title: "Recruit Web App",
      meta: "International project, 100-person team",
      highlights: [
        "Built a scalable SSR/CSR hybrid application with Next.js.",
        "Implemented a BFF architecture to decouple the frontend from microservices.",
        "Built complex form validation with Zod.",
        "Improved performance through code-splitting and bundle optimization.",
      ],
      technologies: ["Next.js", "Zod", "Jest", "Spring Boot", "PostgreSQL", "AWS"],
    },
    {
      title: "Shipping Web Admin",
      meta: "20-person team",
      highlights: [
        "Developed dashboards for shipment tracking and reporting.",
        "Established the CI/CD pipeline and kept staging and production stable.",
        "Mentored junior developers and coordinated frontend tasks.",
      ],
      technologies: ["Next.js", "MUI", "Tailwind CSS", "Jest", "PostgreSQL", "Firebase"],
    },
    {
      title: "Human Resource Web App",
      meta: "70-person team",
      highlights: [
        "Developed and maintained a large-scale HR system with React and Redux-Saga.",
        "Implemented state management across multiple business modules.",
        "Refactored a large legacy codebase in an Agile Scrum team.",
      ],
      technologies: ["React", "Redux-Saga", "Jest", "Karate", "Spring Boot", "PostgreSQL"],
    },
    {
      title: "Microsoft SharePoint Apps",
      meta: "10-person team",
      highlights: [
        "Built enterprise React applications integrated with SharePoint.",
        "Used PnPjs for SharePoint REST API communication.",
        "Deployed internal business apps within Microsoft 365.",
      ],
      technologies: ["React", "PnPjs", "Microsoft 365"],
    },
    {
      title: "Notepad Online",
      meta: "7-person team",
      highlights: [
        "Built responsive, cross-browser interfaces with JavaScript ES5.",
        "Worked closely with the backend team on an end-to-end system.",
      ],
      technologies: ["JavaScript", "Tailwind CSS", "PHP", "PostgreSQL", "Firebase"],
    },
  ],
};
