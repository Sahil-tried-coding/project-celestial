"use client";

import { useState } from "react";
import { Mail, Check, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/config/site";

export function ContactCTA() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Custom Software",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    if (!name || !email || !message) {
      setFormError("Please add your name, email and a few words about the project.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("That email address doesn't look complete.");
      return;
    }
    setFormError("");
    const subject = encodeURIComponent(`Project inquiry — ${formData.service}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${formData.service}\n\n${message}`,
    );
    // Honest delivery: open the visitor's own email app, prefilled.
    // Nothing is "sent" until they press send there.
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden py-24 max-sm:py-16 sm:py-32"
      aria-label="Contact"
    >
      {/* Ambient background glows */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[150px]"
        style={{
          background: "radial-gradient(circle, rgba(127, 99, 159, 0.45) 0%, rgba(60, 74, 143, 0.3) 50%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 max-sm:px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] border border-[#7F639F]/35 bg-gradient-to-b from-[#2e1939]/95 via-[#25142E] to-[#1c0c24] p-8 max-sm:p-5 sm:p-12 lg:p-16 shadow-[0_25px_80px_rgba(20,10,28,0.95),0_0_50px_rgba(127,99,159,0.15)]">
          {/* Subtle Cosmic Ring Motif */}
          <div
            className="pointer-events-none absolute -right-20 -bottom-20 h-[450px] w-[450px] rounded-full border border-[#7F639F]/20 opacity-40"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-sm:gap-8 lg:gap-16 items-center">
            {/* Left: Headline & Booking Info */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7F639F]/35 bg-[#25142E]/80 px-4 py-1.5 backdrop-blur-md mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E0AED0]">
                  Start a conversation
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.12]">
                Have an idea{" "}
                <span className="bg-gradient-to-r from-white via-[#E0AED0] to-[#7F639F] bg-clip-text text-transparent">
                  worth building?
                </span>
              </h2>

              <p className="mt-5 text-sm max-sm:text-[15px] sm:text-base text-white/75 max-sm:text-white/85 leading-relaxed font-normal max-w-lg">
                Tell me what you&apos;re trying to build. You&apos;ll talk directly to me — the engineer who would design and write the code — not an account manager.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 max-sm:flex-col max-sm:flex-nowrap max-sm:items-stretch max-sm:gap-3">
                <a
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Project inquiry — 20-min call")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 max-sm:w-full max-sm:min-h-[52px] text-sm font-semibold text-[#25142E] transition-[transform,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#E0AED0] hover:scale-[1.03] active:scale-[0.97] shadow-[0_0_25px_rgba(255,255,255,0.25)] cursor-pointer"
                >
                  <Mail className="h-4 w-4" />
                  <span>Book a 20-min call</span>
                </a>

                {/* Copy Email Button */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center min-w-[168px] max-sm:w-full max-sm:min-h-[48px] rounded-full border border-[#7F639F]/40 bg-[#25142E]/60 max-sm:bg-[#160e24]/85 px-5 py-3.5 text-xs font-mono text-white/90 backdrop-blur-md transition-colors duration-150 hover:border-[#E0AED0]/60 hover:bg-[#7F639F]/20 active:scale-[0.97] cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.88 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.88 }}
                        transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                        className="inline-flex items-center gap-2 text-[#E0AED0]"
                      >
                        <Check className="h-4 w-4 text-[#E0AED0]" />
                        <span>Copied to clipboard</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, scale: 0.88 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.88 }}
                        transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                        className="inline-flex items-center gap-2"
                      >
                        <Mail className="h-4 w-4 text-white/70" />
                        <span>Copy my email</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-[#7F639F]/25 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-white/60 font-mono">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
                  <span>Project enquiries welcome</span>
                </div>
                <span>•</span>
                <span>Direct reply from Sahil</span>
              </div>
            </div>

            {/* Right: Quick Direct Scope Form */}
            <div className="rounded-2xl border border-[#7F639F]/30 bg-[#25142E]/70 p-6 max-sm:p-5 sm:p-8 backdrop-blur-xl overflow-hidden min-h-[380px] max-sm:min-h-0">
              <AnimatePresence mode="wait" initial={false}>
                {formSubmitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E0AED0]/20 text-[#E0AED0] border border-[#E0AED0]/40">
                      <Sparkles className="h-7 w-7" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      Your email app should be open
                    </h3>
                    <p className="text-sm text-white/75 max-w-sm mx-auto">
                      Thanks, {formData.name}. I prefilled an email to {siteConfig.contact.email} with your brief — just press send in your email app and it reaches me directly. Nothing was sent from this page itself.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({ name: "", email: "", service: "Custom Software", message: "" });
                      }}
                      className="mt-4 text-xs font-mono text-[#E0AED0] hover:underline cursor-pointer active:scale-[0.98] transition-transform"
                    >
                      Write another brief
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="space-y-4"
                  >
                    <h3 className="font-display text-lg font-semibold text-white mb-2">
                      Start a project brief
                    </h3>

                    <div>
                      <label className="block text-xs font-mono text-white/70 mb-1.5" htmlFor="contact-name">
                        YOUR NAME
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Vance"
                        className="w-full rounded-xl border border-[#7F639F]/35 bg-[#351e42]/50 px-4 py-2.5 max-sm:min-h-12 max-sm:text-base text-sm text-white placeholder-white/35 max-sm:placeholder-white/50 focus:border-[#E0AED0] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-white/70 mb-1.5" htmlFor="contact-email">
                        WORK EMAIL
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full rounded-xl border border-[#7F639F]/35 bg-[#351e42]/50 px-4 py-2.5 max-sm:min-h-12 max-sm:text-base text-sm text-white placeholder-white/35 max-sm:placeholder-white/50 focus:border-[#E0AED0] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-white/70 mb-1.5" htmlFor="contact-service">
                        DISCIPLINE OF INTEREST
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full rounded-xl border border-[#7F639F]/35 bg-[#351e42] px-4 py-2.5 max-sm:min-h-12 max-sm:text-base text-sm text-white focus:border-[#E0AED0] focus:outline-none transition-colors"
                      >
                        <option value="Custom Software">Custom Software &amp; Distributed Systems</option>
                        <option value="AI Systems">AI Systems &amp; Autonomous Agents</option>
                        <option value="Web Platforms">Web Platforms &amp; Applications</option>
                        <option value="Product Design">Product Design &amp; Systems</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-white/70 mb-1.5" htmlFor="contact-message">
                        PROJECT OBJECTIVES
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Briefly describe what you're looking to build..."
                        className="w-full rounded-xl border border-[#7F639F]/35 bg-[#351e42]/50 px-4 py-2.5 max-sm:min-h-12 max-sm:text-base text-sm text-white placeholder-white/35 max-sm:placeholder-white/50 focus:border-[#E0AED0] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {formError ? (
                      <p role="alert" className="text-sm text-[#E0AED0]">
                        {formError}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E0AED0] to-[#7F639F] py-3 max-sm:min-h-[52px] text-sm font-semibold text-[#25142E] shadow-[0_0_20px_rgba(224,174,208,0.3)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
                    >
                      <span>Open email to send</span>
                      <Send className="h-4 w-4" />
                    </button>
                    <p className="text-xs text-white/55">
                      This opens your email app with the brief prefilled to {siteConfig.contact.email}. No account, no spam list.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

