"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiDownload, FiEye, FiCheckCircle } from "react-icons/fi";

const highlights = [
  "ATS-Optimized formatting",
  "Tailored for Data Engineering / Full Stack roles",
  "Includes NIDS Sentinel capstone project",
  "Internship experience highlighted",
  "Clean single-page layout",
];

export default function ResumeSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="resume" className="py-28 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">My Resume</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Download <span style={{ color: "var(--cyan)" }}>Resume</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass border border-white/5 rounded-2xl overflow-hidden">
            {/* Top bar */}
            <div
              className="h-1"
              style={{ background: "linear-gradient(90deg, #00D4FF, #A855F7)" }}
            />

            <div className="p-8 flex flex-col md:flex-row items-center gap-8">
              {/* Resume mock */}
              <div className="flex-shrink-0">
                <div
                  className="w-40 h-52 rounded-xl border border-white/10 flex flex-col items-center justify-center gap-3 relative overflow-hidden"
                  style={{ background: "rgba(17,24,39,0.8)" }}
                >
                  <div className="w-20 h-1 rounded" style={{ background: "var(--cyan)", opacity: 0.6 }} />
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="h-0.5 rounded"
                      style={{
                        width: `${60 + Math.sin(i) * 20}%`,
                        background: "rgba(148,163,184,0.2)",
                      }}
                    />
                  ))}
                  <div className="absolute bottom-4 right-4">
                    <FiEye size={14} className="text-[#475569]" />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <h3 className="font-display font-bold text-2xl text-white mb-2">
                  Gowtham A — Full Stack Developer
                </h3>
                <p className="text-[#64748B] text-sm mb-5 leading-relaxed">
                  A professionally formatted, ATS-optimized resume tailored for Full Stack,
                  Backend, and Data Engineering roles.
                </p>
                <ul className="space-y-2 mb-6">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                      <FiCheckCircle size={14} style={{ color: "var(--cyan)", flexShrink: 0 }} />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/Gowtham_A_Resume.pdf"
                    download
                    className="btn-primary"
                  >
                    <FiDownload size={16} />
                    Download PDF
                  </a>
                  <a
                    href="/Gowtham_A_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <FiEye size={16} />
                    Preview
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
