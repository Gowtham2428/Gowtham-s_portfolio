"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  SiReact, SiNextdotjs, SiTailwindcss, SiJavascript, SiTypescript,
  SiPython, SiFastapi, SiMysql, SiGit, SiGithub, SiVscodium, SiPostman,
} from "react-icons/si";
import { FiCode, FiDatabase, FiTool, FiCloud } from "react-icons/fi";
import { TbBrandDjango } from "react-icons/tb";

interface Skill {
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface Category {
  label: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const categories: Category[] = [
  {
    label: "Frontend",
    icon: <FiCode />,
    skills: [
      { name: "React", icon: <SiReact />, color: "#61DAFB" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38BDF8" },
      { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
    ],
  },
  {
    label: "Backend",
    icon: <FiCode />,
    skills: [
      { name: "Python", icon: <SiPython />, color: "#3776AB" },
      { name: "Django", icon: <TbBrandDjango />, color: "#092E20" },
      { name: "FastAPI", icon: <SiFastapi />, color: "#009688" },
      { name: "REST APIs", icon: <FiCode />, color: "#00D4FF" },
    ],
  },
  {
    label: "Database",
    icon: <FiDatabase />,
    skills: [
      { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
      { name: "SQL", icon: <FiDatabase />, color: "#00D4FF" },
      { name: "Pandas", icon: <SiPython />, color: "#150458" },
    ],
  },
  {
    label: "Tools & Other",
    icon: <FiTool />,
    skills: [
      { name: "Git", icon: <SiGit />, color: "#F05032" },
      { name: "GitHub", icon: <SiGithub />, color: "#ffffff" },
      { name: "VS Code", icon: <SiVscodium />, color: "#007ACC" },
      { name: "Postman", icon: <SiPostman />, color: "#FF6C37" },
      { name: "AWS Basics", icon: <FiCloud />, color: "#FF9900" },
    ],
  },
];

function SkillCard({ skill, delay }: { skill: Skill; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      className="glass border border-white/5 rounded-xl p-4 flex flex-col items-center gap-2.5 group hover:border-[rgba(0,212,255,0.2)] transition-all duration-250 cursor-default"
      style={{ "--skill-color": skill.color } as React.CSSProperties}
    >
      <div
        className="text-2xl group-hover:scale-110 transition-transform duration-200"
        style={{ color: skill.color }}
      >
        {skill.icon}
      </div>
      <span className="text-xs font-mono text-[#94A3B8] group-hover:text-white transition-colors duration-200 text-center">
        {skill.name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" className="py-28 relative" ref={ref}>
      {/* subtle bg glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(168,85,247,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">What I Work With</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Technical <span style={{ color: "var(--cyan)" }}>Skills</span>
          </h2>
        </motion.div>

        <div className="space-y-10">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
            >
              <div className="flex items-center gap-2 mb-5">
                <span style={{ color: "var(--cyan)" }}>{cat.icon}</span>
                <h3 className="font-display font-semibold text-white text-lg">{cat.label}</h3>
                <div className="flex-1 h-px ml-3" style={{ background: "rgba(0,212,255,0.1)" }} />
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {cat.skills.map((skill, si) => (
                  <SkillCard key={skill.name} skill={skill} delay={ci * 0.1 + si * 0.06} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other skills pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-2"
        >
          {["Problem Solving", "Data Structures", "OOP", "Node.js", "MongoDB", "Bootstrap"].map((s) => (
            <span key={s} className="skill-tag">{s}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
