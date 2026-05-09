"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

const USERNAME = "Gowtham2428";

const statCards = [
  {
    src: `https://github-readme-stats.vercel.app/api?username=${USERNAME}&show_icons=true&theme=transparent&hide_border=true&title_color=00D4FF&icon_color=00D4FF&text_color=94A3B8&bg_color=0D1220`,
    alt: "GitHub Stats",
    width: 500,
    height: 200,
  },
  {
    src: `https://github-readme-streak-stats.herokuapp.com/?user=${USERNAME}&theme=transparent&hide_border=true&stroke=1B4F72&ring=00D4FF&fire=A855F7&currStreakLabel=00D4FF&sideLabels=94A3B8&dates=475569&background=0D1220`,
    alt: "GitHub Streak",
    width: 500,
    height: 200,
  },
  {
    src: `https://github-readme-stats.vercel.app/api/top-langs/?username=${USERNAME}&layout=compact&theme=transparent&hide_border=true&title_color=00D4FF&text_color=94A3B8&bg_color=0D1220&langs_count=8`,
    alt: "Top Languages",
    width: 500,
    height: 200,
  },
];

export default function GitHubStats() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="github" className="py-28 relative" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 50% 30% at 20% 50%, rgba(168,85,247,0.05) 0%, transparent 60%)" }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">Open Source Activity</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            GitHub <span style={{ color: "var(--cyan)" }}>Stats</span>
          </h2>
          <p className="text-[#64748B] mt-4 text-sm">
            Real-time stats from my GitHub profile —{" "}
            <a
              href={`https://github.com/${USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[var(--cyan)] transition-colors"
            >
              @{USERNAME}
            </a>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {statCards.map((card, i) => (
            <motion.div
              key={card.alt}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`stat-card glass p-4 ${i === 0 ? "md:col-span-2" : ""}`}
            >
              <div className="relative w-full" style={{ aspectRatio: i === 0 ? "3/1" : "2.5/1" }}>
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Profile summary link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 glass border border-white/5 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div>
            <p className="font-display font-semibold text-white">Explore my full GitHub</p>
            <p className="text-[#64748B] text-sm mt-1">
              Repositories, contributions, and more at{" "}
              <span style={{ color: "var(--cyan)" }}>github.com/{USERNAME}</span>
            </p>
          </div>
          <a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm whitespace-nowrap"
          >
            View Profile →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
