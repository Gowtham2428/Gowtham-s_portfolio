"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink, FiLock } from "react-icons/fi";

interface Project {
  title: string;
  description: string;
  longDesc: string;
  features: string[];
  tech: string[];
  github: string;
  demo?: string;
  highlight?: boolean;
  badge?: string;
  gradient: string;
}

const projects: Project[] = [
  {
    title: "NIDS Sentinel",
    description: "AI-Driven Network Intrusion Detection System",
    longDesc:
      "Machine learning ensemble system for detecting malicious network traffic patterns. Achieved ~96.9% accuracy using Random Forest, XGBoost, and MLP Neural Network on the NSL-KDD benchmark dataset.",
    features: [
      "Ensemble ML (RF + XGBoost + MLP)",
      "~96.9% detection accuracy",
      "NSL-KDD dataset processing",
      "Real-time monitoring dashboard",
      "Attack pattern visualization",
      "Research paper published — IJRASET",
    ],
    tech: ["Python", "Pandas", "Scikit-learn", "XGBoost", "NumPy", "Matplotlib"],
    github: "https://github.com/Gowtham2428",
    highlight: true,
    badge: "Research Paper",
    gradient: "from-cyan-500/20 to-blue-600/10",
  },
  {
    title: "Herbal E-Commerce Platform",
    description: "Full-stack herbal products marketplace",
    longDesc:
      "A complete e-commerce platform for herbal products built with React frontend and Python backend. Features authentication, product catalog, shopping cart, and admin dashboard.",
    features: [
      "JWT Authentication",
      "Product catalog & search",
      "Shopping cart & checkout",
      "Payment integration ready",
      "Responsive UI",
      "Admin dashboard",
    ],
    tech: ["React", "FastAPI", "MySQL", "Tailwind CSS", "Python"],
    github: "https://github.com/Gowtham2428",
    gradient: "from-green-500/15 to-emerald-600/10",
  },
  {
    title: "Online Polling System",
    description: "Web-based polling & voting platform",
    longDesc:
      "Full-stack polling platform with real-time result calculation, user authentication, and live deployment on PythonAnywhere.",
    features: [
      "Poll creation & management",
      "Real-time result calculation",
      "MySQL database schema",
      "Django ORM queries",
      "Deployed on PythonAnywhere",
    ],
    tech: ["Django", "MySQL", "Python", "HTML", "CSS", "Bootstrap"],
    github: "https://github.com/Gowtham2428",
    gradient: "from-purple-500/15 to-violet-600/10",
  },
  {
    title: "SQL Analytics Dashboard",
    description: "Interactive reporting & analytics tool",
    longDesc:
      "Interactive analytics dashboard using SQL queries and backend APIs for data reporting and business intelligence.",
    features: [
      "SQL query engine",
      "Dynamic charts & reports",
      "REST API backend",
      "React frontend",
      "Exportable data",
    ],
    tech: ["SQL", "Python", "React", "FastAPI"],
    github: "https://github.com/Gowtham2428",
    gradient: "from-orange-500/15 to-amber-600/10",
  },
  {
    title: "Student Management System",
    description: "MERN stack CRUD application",
    longDesc:
      "Full-stack student management application built during MERN internship at Aalon Tech Soft with authentication and complete CRUD operations.",
    features: [
      "MongoDB + Express.js",
      "React.js frontend",
      "Node.js backend",
      "CRUD operations",
      "Authentication & sessions",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    github: "https://github.com/Gowtham2428",
    gradient: "from-rose-500/15 to-pink-600/10",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`project-card group ${project.highlight ? "md:col-span-2" : ""}`}
    >
      {/* Top gradient bar */}
      <div className={`h-1 bg-gradient-to-r ${project.gradient.replace("from-", "from-").replace("/", "")} w-full`}
        style={{ background: project.highlight ? "linear-gradient(90deg, #00D4FF, #A855F7)" : undefined }}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            {project.badge && (
              <span className="skill-tag text-xs mb-2 inline-block">{project.badge}</span>
            )}
            <h3 className="font-display font-bold text-xl text-white group-hover:text-[var(--cyan)] transition-colors duration-200">
              {project.title}
            </h3>
            <p className="text-[#64748B] text-sm mt-1">{project.description}</p>
          </div>
          <div className="flex gap-2 ml-4">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass border border-white/10 rounded-lg flex items-center justify-center text-[#64748B] hover:text-white hover:border-white/30 transition-all duration-200"
                aria-label="GitHub"
              >
                <FiGithub size={16} />
              </a>
            ) : (
              <div className="w-9 h-9 glass border border-white/10 rounded-lg flex items-center justify-center text-[#475569]">
                <FiLock size={16} />
              </div>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass border border-white/10 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[var(--cyan)] hover:border-[rgba(0,212,255,0.3)] transition-all duration-200"
                aria-label="Live Demo"
              >
                <FiExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-[#94A3B8] text-sm leading-relaxed mb-5">{project.longDesc}</p>

        {/* Features */}
        <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 mb-5">
          {project.features.map((f) => (
            <li key={f} className="flex items-center gap-1.5 text-xs text-[#64748B]">
              <span style={{ color: "var(--cyan)" }}>▸</span>
              {f}
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="skill-tag">{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="projects" className="py-28 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 80% 50%, rgba(0,212,255,0.04) 0%, transparent 60%)" }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">What I've Built</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Featured <span style={{ color: "var(--cyan)" }}>Projects</span>
          </h2>
          <p className="text-[#64748B] mt-4 max-w-xl mx-auto text-sm">
            A selection of projects that demonstrate my technical range — from ML systems to full-stack applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Gowtham2428"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <FiGithub size={16} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
