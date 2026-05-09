"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiCode, FiDatabase, FiCpu, FiLayers } from "react-icons/fi";

const interests = [
  { icon: <FiLayers size={18} />, title: "Full Stack Development", desc: "React, Next.js, Django, FastAPI" },
  { icon: <FiCode size={18} />, title: "Backend Engineering", desc: "Python, REST APIs, Node.js" },
  { icon: <FiDatabase size={18} />, title: "Data Engineering", desc: "Pandas, SQL, ETL Pipelines" },
  { icon: <FiCpu size={18} />, title: "AI-Integrated Apps", desc: "ML Models, Scikit-learn, XGBoost" },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="about" className="py-28 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Avatar + card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute -inset-4 rounded-3xl animate-glow-pulse"
                style={{ background: "radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)" }}
              />
              {/* Avatar card */}
              <div className="relative w-72 h-80 rounded-2xl glass border border-white/10 overflow-hidden flex flex-col items-center justify-center gap-4">
                {/* Initials avatar */}
                <div
                  className="w-28 h-28 rounded-2xl flex items-center justify-center font-display font-extrabold text-4xl"
                  style={{
                    background: "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(168,85,247,0.2))",
                    border: "2px solid rgba(0,212,255,0.3)",
                    color: "var(--cyan)",
                  }}
                >
                  GA
                </div>
                <div className="text-center px-6">
                  <p className="font-display font-bold text-xl text-white">Gowtham A</p>
                  <p className="text-[#64748B] text-sm mt-1">Full Stack Developer</p>
                  <div className="flex items-center justify-center gap-1.5 mt-3">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-green-400">Open to opportunities</span>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 glass border border-white/10 rounded-xl px-4 py-2 text-sm font-mono"
                style={{ color: "var(--cyan)" }}
              >
                B.E CSE &apos;26
              </div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          >
            <p className="section-tag mb-3">About Me</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
              Building the web,{" "}
              <span style={{ color: "var(--cyan)" }}>one line</span>
              <br />
              at a time.
            </h2>
            <div className="space-y-4 text-[#94A3B8] leading-relaxed text-base">
              <p>
                I&apos;m a final-year Computer Science Engineering student at{" "}
                <span className="text-white font-medium">
                  Dhirajlal Gandhi College of Technology, Salem
                </span>
                . I build full-stack applications that are clean, functional, and well-engineered.
              </p>
              <p>
                My experience spans Python backend development with Django and FastAPI, frontend work
                with React and Next.js, database management with MySQL, and ML-based system design
                — demonstrated through my capstone project{" "}
                <span className="text-white font-medium">NIDS Sentinel</span>, an AI-driven
                Network Intrusion Detection System achieving ~96.9% accuracy.
              </p>
              <p>
                I&apos;ve completed internships in Python development and MERN stack, and I&apos;m
                actively looking for opportunities where I can apply and grow my skills.
              </p>
            </div>

            {/* Interest tags */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {interests.map((item) => (
                <div
                  key={item.title}
                  className="glass border border-white/5 rounded-xl p-4 hover:border-[rgba(0,212,255,0.2)] transition-all duration-200 group"
                >
                  <div className="flex items-center gap-2 mb-1" style={{ color: "var(--cyan)" }}>
                    {item.icon}
                    <span className="font-semibold text-sm text-white">{item.title}</span>
                  </div>
                  <p className="text-xs text-[#64748B]">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
