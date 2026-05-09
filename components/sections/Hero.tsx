"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg noise"
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,212,255,0.10) 0%, transparent 65%)",
        }}
      />
      {/* Purple accent glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          {/* Tag line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <span
              className="w-2 h-2 rounded-full animate-glow-pulse"
              style={{ background: "var(--cyan)", boxShadow: "0 0 8px var(--cyan)" }}
            />
            <span className="section-tag">Available for Internship & Projects</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-display font-extrabold leading-none tracking-tight mb-4"
            style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
          >
            <span className="text-white">Gowtham</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #00D4FF, #0096FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              A.
            </span>
          </motion.h1>

          {/* Typing animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-6 text-xl md:text-2xl font-display text-[#94A3B8] h-10 flex items-center"
          >
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "Python Backend Developer",
                2000,
                "React Developer",
                2000,
                "Data Engineering Enthusiast",
                2000,
                "ML Practitioner",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              cursor={true}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="text-[#64748B] text-lg leading-relaxed mb-10 max-w-xl"
          >
            Passionate about building{" "}
            <span className="text-white font-medium">scalable web applications</span>,
            backend systems, and AI-integrated solutions. Currently completing B.E. CSE at{" "}
            <span className="text-white font-medium">DGCT Salem</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.78 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <button onClick={() => scrollTo("#projects")} className="btn-primary">
              View Projects
            </button>
            <a
              href="/Gowtham_A_Resume.pdf"
              download
              className="btn-outline"
            >
              Download Resume
            </a>
            <button onClick={() => scrollTo("#contact")} className="btn-outline">
              Contact Me
            </button>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex items-center gap-5"
          >
            <span className="text-xs text-[#475569] font-mono uppercase tracking-widest mr-2">
              Find me on
            </span>
            {[
              { icon: <FiGithub size={20} />, href: "https://github.com/Gowtham2428", label: "GitHub" },
              { icon: <FiLinkedin size={20} />, href: "https://linkedin.com/in/gowtham-a", label: "LinkedIn" },
              { icon: <FiMail size={20} />, href: "mailto:agowtham9338@gmail.com", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-[#64748B] hover:text-[var(--cyan)] hover:border-[var(--cyan)] border border-transparent transition-all duration-200 hover:shadow-[0_0_14px_rgba(0,212,255,0.3)]"
              >
                {s.icon}
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}
        onClick={() => scrollTo("#about")}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#475569] hover:text-[var(--cyan)] transition-colors duration-200 cursor-pointer bg-transparent border-0"
        aria-label="Scroll down"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <FiArrowDown size={16} className="animate-bounce" />
      </motion.button>
    </section>
  );
}
