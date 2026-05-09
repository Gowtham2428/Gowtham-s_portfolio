"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiAward, FiBriefcase, FiBook, FiStar } from "react-icons/fi";

const items = [
  {
    icon: <FiBook size={20} />,
    category: "Research",
    title: "IJRASET Research Paper",
    subtitle: "Network Intrusion Detection System using Ensemble ML",
    description:
      "Published research paper on AI-driven NIDS using Random Forest, XGBoost, and MLP Neural Network ensemble achieving ~96.9% accuracy on NSL-KDD dataset.",
    date: "2026",
    color: "#00D4FF",
    tags: ["ML", "Cybersecurity", "IJRASET"],
  },
  {
    icon: <FiBriefcase size={20} />,
    category: "Internship",
    title: "MERN Stack Developer",
    subtitle: "Aalon Tech Soft",
    description:
      "Built a Student Management System using MongoDB, Express.js, React.js, and Node.js. Implemented full CRUD operations, authentication, and REST APIs.",
    date: "Dec 2025 – Jan 2026",
    color: "#A855F7",
    tags: ["MongoDB", "React", "Node.js"],
  },
  {
    icon: <FiBriefcase size={20} />,
    category: "Internship",
    title: "Python Developer Intern",
    subtitle: "Certify Technology (Remote)",
    description:
      "Applied OOP principles and core Python in real-time development tasks. Worked with backend logic and web technologies over one month.",
    date: "Nov 2025 – Dec 2025",
    color: "#F59E0B",
    tags: ["Python", "OOP", "Backend"],
  },
  {
    icon: <FiAward size={20} />,
    category: "Certification",
    title: "Technical Certifications",
    subtitle: "MySQL • Django • Python",
    description:
      "Completed and certified in core tech skills: Python programming fundamentals, Django web framework, and MySQL database management.",
    date: "2024 – 2025",
    color: "#10B981",
    tags: ["Python", "Django", "MySQL"],
  },
  {
    icon: <FiStar size={20} />,
    category: "Academic",
    title: "Capstone Project Lead",
    subtitle: "DGCT Salem — Final Year Project",
    description:
      "Led a 4-member team to design and deliver NIDS Sentinel — a production-grade AI intrusion detection system. Managed Agile workflow, documentation, and journal publication.",
    date: "2025 – 2026",
    color: "#00D4FF",
    tags: ["Leadership", "Agile", "Research"],
  },
];

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" className="py-28 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">Background</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Experience &{" "}
            <span style={{ color: "var(--cyan)" }}>Achievements</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "linear-gradient(180deg, transparent, rgba(0,212,255,0.3), transparent)" }}
          />

          <div className="space-y-8">
            {items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex md:items-center gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Card */}
                <div className="md:w-[calc(50%-2rem)] w-full">
                  <div className="glass border border-white/5 rounded-2xl p-6 hover:border-[rgba(0,212,255,0.15)] transition-all duration-300 group">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${item.color}18`, color: item.color, border: `1px solid ${item.color}30` }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-widest mb-0.5" style={{ color: item.color }}>
                          {item.category}
                        </p>
                        <h3 className="font-display font-bold text-white group-hover:text-[var(--cyan)] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-[#64748B] text-sm">{item.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((t) => (
                          <span key={t} className="skill-tag text-xs">{t}</span>
                        ))}
                      </div>
                      <span className="text-xs text-[#475569] font-mono">{item.date}</span>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div
                  className="hidden md:flex w-4 h-4 rounded-full flex-shrink-0 z-10"
                  style={{ background: item.color, boxShadow: `0 0 12px ${item.color}60` }}
                />

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
