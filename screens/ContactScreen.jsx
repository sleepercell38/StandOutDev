'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Sparkles,
  Clock3,
  ShieldCheck,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react';
import AnimatedBackground from '@/components/AnimatedBackground';

const contactCards = [
  {
    icon: Mail,
    title: 'Email',
    value: 'hello@standoutdev.com',
    href: 'mailto:hello@standoutdev.com',
    color: 'from-blue-500 to-cyan-500',
    desc: 'Best for project briefs and detailed requirements.',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+1 (555) 123-4567',
    href: 'tel:+15551234567',
    color: 'from-emerald-500 to-teal-500',
    desc: 'For quick conversations and urgent inquiries.',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Remote • Worldwide',
    href: '#',
    color: 'from-purple-500 to-pink-500',
    desc: 'We work with teams across different time zones.',
  },
];

const budgetOptions = ['< $5k', '$5k – $15k', '$15k – $50k', '$50k+'];
const serviceOptions = ['Web App', 'Mobile App', 'UI/UX Design', 'AI Solution', 'Branding'];

export default function ContactScreen() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);

    setForm({
      name: '',
      email: '',
      company: '',
      budget: '',
      service: '',
      message: '',
    });
  };

  return (
    <div className="bg-[#020810] text-white min-h-screen">
      {/* Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <AnimatedBackground />

        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold text-blue-400 uppercase tracking-widest mb-8"
          >
            <motion.span
              animate={{ scale: [1, 1.45, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 rounded-full bg-blue-400"
            />
            Let’s Build Together
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[1.05]"
          >
            Let&apos;s{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-300">
              Talk.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-white/60 leading-relaxed"
          >
            Have a product idea, redesign, or AI-driven solution in mind? Tell us what you’re building and we’ll get back to you within 24 hours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-white/50"
          >
            <div className="flex items-center gap-2">
              <Clock3 className="w-4 h-4 text-blue-400" />
              <span>24-hour response time</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Your idea stays confidential</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>Direct communication, no middlemen</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Layout */}
      <section className="container relative z-10 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.4fr] gap-6 items-start">
          {/* Left Side */}
          <div className="space-y-5">
            {contactCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.a
                  key={card.title}
                  href={card.href}
                  initial={{ opacity: 0, x: -25, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 hover:border-white/20 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-grid opacity-10" />
                  <div className={`absolute -top-16 -right-16 w-36 h-36 rounded-full bg-gradient-to-br ${card.color} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`} />

                  <div className="relative z-10 flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.15)]`}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>

                    <div className="flex-1">
                      <div className="text-[11px] uppercase tracking-[0.25em] text-white/35 mb-1">
                        {card.title}
                      </div>
                      <div className="font-semibold text-white group-hover:text-blue-200 transition-colors">
                        {card.value}
                      </div>
                      <p className="mt-2 text-sm text-white/45 group-hover:text-white/65 transition-colors">
                        {card.desc}
                      </p>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white/70 transition-colors" />
                  </div>
                </motion.a>
              );
            })}

            {/* Cool info panel */}
            <motion.div
              initial={{ opacity: 0, x: -25, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-[linear-gradient(135deg,#0f2557_0%,#1a3a7a_50%,#0d1f3c_100%)] p-6"
            >
              <div className="absolute inset-0 bg-grid opacity-15" />
              <motion.div
                animate={{ x: [0, 25, 0], y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-blue-400/10 blur-3xl"
              />
              <motion.div
                animate={{ x: [0, -15, 0], y: [0, 20, 0] }}
                transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-cyan-400/10 blur-3xl"
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-widest text-white/70">
                  <Sparkles className="w-3 h-3 text-blue-300" />
                  Response Promise
                </div>

                <h3 className="mt-5 text-2xl font-bold text-white">
                  Serious about shipping.
                </h3>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">
                  We reply to every genuine inquiry within 24 hours — often much faster. If your project is a fit, we’ll suggest the next best step immediately.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    ['24h', 'Average response'],
                    ['Senior', 'Team only'],
                    ['Global', 'Remote-first'],
                    ['Clear', 'Process & pricing'],
                  ].map(([value, label], idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-white/5 p-3"
                    >
                      <div className="text-lg font-bold text-blue-300">{value}</div>
                      <div className="text-[11px] text-white/45 mt-1 uppercase tracking-wide">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side Form */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 bg-grid opacity-10" />
            <motion.div
              animate={{ x: [0, 35, 0], y: [0, -25, 0], opacity: [0.15, 0.25, 0.15] }}
              transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
              className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-blue-500/10 blur-3xl"
            />
            <motion.div
              animate={{ x: [0, -20, 0], y: [0, 25, 0], opacity: [0.1, 0.2, 0.1] }}
              transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-cyan-500/10 blur-3xl"
            />

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 z-20 bg-[#07101c]/90 backdrop-blur-xl flex flex-col items-center justify-center text-center p-8"
                >
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-5"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">Message sent!</h3>
                  <p className="mt-3 text-white/60 max-w-md">
                    Thanks for reaching out. We&apos;ll review your message and get back to you within 24 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 flex-wrap mb-8">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-blue-400 font-semibold">
                    Project Brief
                  </p>
                  <h2 className="mt-2 text-2xl md:text-3xl font-bold text-white">
                    Tell us what you&apos;re building
                  </h2>
                </div>

                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/60">
                  Usually responds in <span className="text-white font-semibold">under 24 hours</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-white/85">Full name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="John Carter"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#06111c] px-4 py-3.5 text-white placeholder:text-white/25 outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-white/85">Email</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="john@company.com"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#06111c] px-4 py-3.5 text-white placeholder:text-white/25 outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition"
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="text-sm font-medium text-white/85">Company</label>
                  <input
                    value={form.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    placeholder="Your company or startup"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#06111c] px-4 py-3.5 text-white placeholder:text-white/25 outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition"
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="text-sm font-medium text-white/85">What do you need?</label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {serviceOptions.map((option) => (
                      <button
                        type="button"
                        key={option}
                        onClick={() => handleChange('service', option)}
                        className={`px-4 py-2.5 rounded-full text-sm border transition-all duration-300 ${
                          form.service === option
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-[0_0_20px_rgba(59,130,246,0.25)]'
                            : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <label className="text-sm font-medium text-white/85">Budget range</label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {budgetOptions.map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => handleChange('budget', b)}
                        className={`px-4 py-2.5 rounded-full text-sm border transition-all duration-300 ${
                          form.budget === b
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-[0_0_20px_rgba(59,130,246,0.25)]'
                            : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="text-sm font-medium text-white/85">Tell us about your project</label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="What are you building? What stage are you at? What do you need help with?"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-[#06111c] px-4 py-4 text-white placeholder:text-white/25 outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition resize-none"
                  />
                </div>

                {/* Footer */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-2">
                  <p className="text-sm text-white/40 max-w-md">
                    By submitting this form, you agree that we can contact you about your inquiry.
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    type="submit"
                    className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white px-7 py-3.5 font-semibold shadow-[0_0_30px_rgba(59,130,246,0.35)]"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}