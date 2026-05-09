"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiSend, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import toast from "react-hot-toast";

// Replace with your actual Formspree endpoint ID after creating account at formspree.io
const FORMSPREE_ID = "https://formspree.io/f/xdabwpjz";

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast.success("Message sent! I'll get back to you soon.");
        setForm({ name: "", email: "", message: "" });
      } else {
        toast.error("Failed to send. Try emailing me directly.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#0D1220] border border-white/8 rounded-xl px-4 py-3.5 text-white placeholder-[#475569] text-sm outline-none transition-all duration-200 focus:border-[rgba(0,212,255,0.5)] focus:shadow-[0_0_0_3px_rgba(0,212,255,0.08)]";

  return (
    <section id="contact" className="py-28 relative" ref={ref}>
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(0,212,255,0.05) 0%, transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">Get In Touch</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Let&apos;s <span style={{ color: "var(--cyan)" }}>Work Together</span>
          </h2>
          <p className="text-[#64748B] mt-4 max-w-md mx-auto text-sm">
            Whether you have a project, internship, or just want to say hi — my inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col justify-between gap-8"
          >
            <div>
              <h3 className="font-display font-bold text-2xl text-white mb-3">Contact Info</h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                I&apos;m currently looking for internship and full-time opportunities. If you have a role that
                matches my skill set, I&apos;d love to connect.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: <FiMail size={18} />, label: "Email", value: "agowtham9338@gmail.com", href: "mailto:agowtham9338@gmail.com" },
                { icon: <FiMapPin size={18} />, label: "Location", value: "Salem, Tamil Nadu, India", href: null },
                { icon: <FiLinkedin size={18} />, label: "LinkedIn", value: "linkedin.com/in/gowtham-a", href: "https://linkedin.com/in/gowtham-a" },
                { icon: <FiGithub size={18} />, label: "GitHub", value: "github.com/Gowtham2428", href: "https://github.com/Gowtham2428" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(0,212,255,0.08)", color: "var(--cyan)", border: "1px solid rgba(0,212,255,0.15)" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-[#475569] font-mono uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer"
                        className="text-sm text-white hover:text-[var(--cyan)] transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-white">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="glass border border-white/5 rounded-2xl p-7 space-y-5">
              <div>
                <label className="text-xs text-[#475569] font-mono uppercase tracking-wider block mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-xs text-[#475569] font-mono uppercase tracking-wider block mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-xs text-[#475569] font-mono uppercase tracking-wider block mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  className={`${inputClass} resize-none`}
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <>
                    <FiSend size={16} />
                    Send Message
                  </>
                )}
              </button>
              <p className="text-center text-xs text-[#475569]">
                Or email directly:{" "}
                <a href="mailto:agowtham9338@gmail.com" className="text-[var(--cyan)] hover:underline">
                  agowtham9338@gmail.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
