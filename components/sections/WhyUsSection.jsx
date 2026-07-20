'use client';
import { motion } from 'framer-motion';
import { Rocket, Code2, Brain, Target, CheckCircle2 } from 'lucide-react';

const why = [
  { icon: Rocket, title: 'End-to-End Solutions', desc: 'From concept to launch under one roof.' },
  { icon: Code2, title: 'Modern Tech Stack', desc: 'Next.js, React, Node, Python, Go, Rust.' },
  { icon: Brain, title: 'AI-Powered Development', desc: 'LLMs baked into products, not bolted-on.' },
  { icon: Target, title: 'Scalable Architecture', desc: 'Built for growth from day one.' },
];

export default function WhyUsSection() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold text-blue-400 uppercase tracking-widest mb-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <motion.span
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-1.5 h-1.5 rounded-full bg-blue-400"
              />
              Why StandoutDev
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Small team. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Big impact.</span>
            </motion.h2>
            <motion.p
              className="text-white/45 mb-9 text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              You get senior operators only. No middlemen, no juniors learning on your dime.
            </motion.p>
            <div className="space-y-4">
              {['Senior engineers only', 'Weekly demos, no surprises', 'Post-launch support included', 'Fixed-price options available'].map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-3 group cursor-default"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.4 }}
                    className="w-6 h-6 rounded-full bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0 group-hover:bg-blue-500/30 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  </motion.div>
                  <span className="font-medium text-white/75 group-hover:text-white transition-colors">{t}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {why.map((w, i) => {
              const Icon = w.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, type: 'spring', stiffness: 100 }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  className={`group rounded-2xl border border-white/6 p-6 transition-all duration-300 hover:border-blue-500/35 cursor-default ${
                    i % 2 === 0 ? 'md:translate-y-5' : ''
                  }`}
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(59,130,246,0.03) 100%)',
                  }}
                >
                  <motion.div
                    whileHover={{ rotate: [0, -15, 15, 0] }}
                    transition={{ duration: 0.4 }}
                    className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-5 group-hover:bg-blue-500/20 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                  <h3 className="font-bold text-white text-sm mb-1 group-hover:text-blue-100 transition-colors">{w.title}</h3>
                  <p className="text-xs text-white/35 leading-relaxed group-hover:text-white/50 transition-colors">{w.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}