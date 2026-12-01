"use client";

import type { IconType } from "react-icons";
import {
  FaBrain,
  FaCss3,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaMagic,
  FaNodeJs,
  FaPhp,
  FaReact,
  FaRobot,
  FaServer,
  FaSyncAlt,
  FaUsers,
  FaWordpress,
} from "react-icons/fa";
import {
  SiAnthropic,
  SiAstro,
  SiGithubcopilot,
  SiGodotengine,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiOpenai,
  SiPrisma,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiWoocommerce,
  SiZapier,
} from "react-icons/si";
import { TbCursorText } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { useLanguage } from "@/contexts/LanguageContext";

type Skill = {
  id?: string;
  name?: string;
  Icon: IconType;
  color: string;
};

const PythonLogo: IconType = (props) => (
  <svg viewBox="0 0 128 128" aria-hidden {...props}>
    <path
      fill="#3776AB"
      d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z"
      transform="translate(0 10.26)"
    />
    <path
      fill="#FFD43B"
      d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z"
      transform="translate(0 10.26)"
    />
  </svg>
);

const AzureLogo: IconType = (props) => (
  <svg viewBox="0 0 128 128" aria-hidden {...props}>
    <defs>
      <linearGradient id="azure-logo-a" x1="60.919" y1="9.602" x2="18.667" y2="134.423" gradientUnits="userSpaceOnUse">
        <stop stopColor="#114A8B" />
        <stop offset="1" stopColor="#0669BC" />
      </linearGradient>
      <linearGradient id="azure-logo-b" x1="68.742" y1="5.961" x2="115.122" y2="129.525" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3CCBF4" />
        <stop offset="1" stopColor="#2892DF" />
      </linearGradient>
    </defs>
    <path
      d="M46.09.002h40.685L44.541 125.137a6.485 6.485 0 01-6.146 4.413H6.733a6.482 6.482 0 01-5.262-2.699 6.474 6.474 0 01-.876-5.848L39.944 4.414A6.488 6.488 0 0146.09 0z"
      fill="url(#azure-logo-a)"
      transform="translate(.587 4.468) scale(.91904)"
    />
    <path d="M97.28 81.607H37.987a2.743 2.743 0 00-1.874 4.751l38.1 35.562a5.991 5.991 0 004.087 1.61h33.574z" fill="#0078D4" />
    <path
      d="M98.055 4.408A6.476 6.476 0 0091.917.002H46.575a6.478 6.478 0 016.137 4.406l39.35 116.594a6.476 6.476 0 01-6.137 8.55h45.344a6.48 6.48 0 006.136-8.55z"
      fill="url(#azure-logo-b)"
      transform="translate(.587 4.468) scale(.91904)"
    />
  </svg>
);

const skillCategories: Array<{
  id: "frontend" | "backend" | "cms" | "database" | "tools" | "methodologies" | "ai" | "gamedev";
  skills: Skill[];
}> = [
  {
    id: "frontend",
    skills: [
      { name: "Astro", Icon: SiAstro, color: "#BC52EE" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#111827" },
      { name: "React", Icon: FaReact, color: "#61DAFB" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", Icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: FaCss3, color: "#1572B6" },
    ],
  },
  {
    id: "backend",
    skills: [
      { name: "Node.js", Icon: FaNodeJs, color: "#339933" },
      { name: "Prisma", Icon: SiPrisma, color: "#2D3748" },
      { name: "PHP", Icon: FaPhp, color: "#777BB4" },
      { name: "Python", Icon: PythonLogo, color: "#3776AB" },
      { name: "REST APIs", Icon: FaServer, color: "#2563EB" },
    ],
  },
  {
    id: "cms",
    skills: [
      { name: "WordPress", Icon: FaWordpress, color: "#21759B" },
      { name: "WooCommerce", Icon: SiWoocommerce, color: "#96588A" },
    ],
  },
  {
    id: "database",
    skills: [{ name: "MySQL", Icon: SiMysql, color: "#00758F" }],
  },
  {
    id: "tools",
    skills: [
      { name: "Git", Icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", Icon: FaGithub, color: "#181717" },
      { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
      { name: "Microsoft Azure", Icon: AzureLogo, color: "#0078D4" },
      { name: "Vercel", Icon: SiVercel, color: "#000000" },
    ],
  },
  {
    id: "methodologies",
    skills: [
      { id: "agile", Icon: FaSyncAlt, color: "#2563EB" },
      { id: "scrum", Icon: FaUsers, color: "#7C3AED" },
    ],
  },
  {
    id: "ai",
    skills: [
      { id: "openai", Icon: SiOpenai, color: "#10A37F" },
      { id: "claude", Icon: SiAnthropic, color: "#D97757" },
      { id: "cursor", Icon: TbCursorText, color: "#7C3AED" },
      { id: "copilot", Icon: SiGithubcopilot, color: "#000000" },
      { id: "promptEngineering", Icon: FaBrain, color: "#8B5CF6" },
      { id: "aiAssistedDev", Icon: FaRobot, color: "#2563EB" },
      { id: "workflowAutomation", Icon: SiZapier, color: "#FF4A00" },
      { id: "aiContentCreation", Icon: FaMagic, color: "#EC4899" },
    ],
  },
  {
    id: "gamedev",
    skills: [{ name: "Godot Engine", Icon: SiGodotengine, color: "#478CBF" }],
  },
];

function getSkillLabel(skill: Skill, t: (path: string) => string): string {
  if (skill.id) {
    return t(`about.skillsItems.${skill.id}`);
  }
  return skill.name ?? "";
}

export default function TechnicalSkills() {
  const { t } = useLanguage();

  return (
    <div className="mt-16 pt-14 border-t border-gray-300">
      <div className="text-center mb-12 md:mb-14">
        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-gray-800 tracking-tight">
          {t("about.skillsHeading")}
        </h2>
        <div className="w-16 h-1.5 bg-violet-600 mx-auto mt-5"></div>
        <p className="mt-5 text-gray-600 text-lg max-w-2xl mx-auto">{t("about.skillsIntro")}</p>
      </div>

      <div className="space-y-10 md:space-y-12 w-full">
        {skillCategories.map((category) => (
          <div key={category.id}>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 md:mb-5 pl-1">
              {t(`about.skillsCategories.${category.id}`)}
            </h3>

            <div className="flex flex-wrap gap-3 md:gap-4">
              {category.skills.map((skill) => {
                const SkillIcon = skill.Icon;
                const label = getSkillLabel(skill, t);
                const skillKey = skill.id ?? skill.name ?? "skill";

                return (
                  <span
                    key={skillKey}
                    className="group inline-flex max-w-full items-center gap-3 text-base md:text-lg font-medium
                    bg-white text-gray-800 border border-gray-200 px-4 py-3 md:px-5 md:py-3.5 rounded-lg
                    shadow-sm hover:shadow-md hover:border-violet-200 hover:bg-violet-50/40
                    hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-200 ease-out"
                  >
                    <SkillIcon
                      className="w-7 h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 shrink-0 transition-transform duration-200
                      group-hover:scale-110"
                      style={{ color: skill.color }}
                      aria-hidden
                    />
                    <span className="leading-snug break-words">{label}</span>
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

