"use client";

import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="gradient-line mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-2xl text-white">
              G<span style={{ color: "var(--cyan)" }}>.</span>
            </p>
            <p className="text-[#475569] text-sm mt-1">
              Built with{" "}
              <span className="inline-flex items-center gap-1">
                Next.js <span style={{ color: "#00D4FF" }}>+</span> Tailwind CSS
              </span>
            </p>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            {[
              { icon: <FiGithub size={18} />, href: "https://github.com/Gowtham2428", label: "GitHub" },
              { icon: <FiLinkedin size={18} />, href: "https://linkedin.com/in/gowtham-a", label: "LinkedIn" },
              { icon: <FiMail size={18} />, href: "mailto:agowtham9338@gmail.com", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-lg glass border border-white/5 flex items-center justify-center text-[#64748B] hover:text-[var(--cyan)] hover:border-[rgba(0,212,255,0.2)] transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[#475569] text-sm flex items-center gap-1.5">
            Made with <FiHeart size={13} style={{ color: "#F43F5E" }} /> by Gowtham A · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
