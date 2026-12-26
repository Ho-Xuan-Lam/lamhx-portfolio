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
    "AI Developer in Da Nang with a frontend background in React and Next.js, building web apps for international teams.",
  summary:
    "I have worked at [FPT Software Da Nang](#work) since 2021, on international projects with teams of up to 100 people. Most of my work is in React and Next.js: hybrid SSR/CSR apps, Backend-for-Frontend layers, reusable component systems and performance tuning. I talk with clients directly in English, from daily meetings to requirement discussions, and I have mentored junior developers.",
  // Put a photo in /public and set its path here, e.g. "/me.jpg".
  avatarUrl: "",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript" },
    { name: "Redux-Saga" },
    { name: "Tailwind CSS" },
    { name: "MUI" },
    { name: "Jest" },
    { name: "SSR / CSR / SPA" },
    { name: "Backend-for-Frontend" },
    { name: "REST APIs" },
    { name: "Spring Boot" },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "AWS" },
    { name: "Git" },
    { name: "CI/CD" },
  ] as { name: string; icon?: React.ComponentType<{ className?: string }> }[],
  navbar: [{ href: "#hero", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "lamhx.qtri@gmail.com",
    // Add GitHub / LinkedIn here with the same shape to show them in the dock.
    social: {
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
      title: "Recruit Web App",
      meta: "International project, 100 members",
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
      meta: "20 members",
      highlights: [
        "Developed dashboards for shipment tracking and reporting.",
        "Established the CI/CD pipeline and kept staging and production stable.",
        "Mentored junior developers and coordinated frontend tasks.",
      ],
      technologies: ["Next.js", "MUI", "Tailwind CSS", "Jest", "PostgreSQL", "Firebase"],
    },
    {
      title: "Human Resource Web App",
      meta: "70 members",
      highlights: [
        "Developed and maintained a large-scale HR system with React and Redux-Saga.",
        "Implemented state management across multiple business modules.",
        "Refactored a large legacy codebase in an Agile Scrum team.",
      ],
      technologies: ["React", "Redux-Saga", "Jest", "Karate", "Spring Boot", "PostgreSQL"],
    },
    {
      title: "Microsoft SharePoint Apps",
      meta: "10 members",
      highlights: [
        "Built enterprise React applications integrated with SharePoint.",
        "Used PnPjs for SharePoint REST API communication.",
        "Deployed internal business apps within Microsoft 365.",
      ],
      technologies: ["React", "PnPjs", "Microsoft 365"],
    },
    {
      title: "Notepad Online",
      meta: "7 members",
      highlights: [
        "Built responsive, cross-browser interfaces with JavaScript ES5.",
        "Worked closely with the backend team on an end-to-end system.",
      ],
      technologies: ["JavaScript", "Tailwind CSS", "PHP", "PostgreSQL", "Firebase"],
    },
  ],
};
