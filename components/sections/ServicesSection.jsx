'use client';
import { motion } from 'framer-motion';
import { Code2, Smartphone, Palette, Diamond, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Modern, responsive websites built with cutting-edge technologies.',
    tag: '01',
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    desc: 'Native and cross-platform mobile apps that deliver exceptional experiences.',
    tag: '02',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Beautiful, intuitive designs that convert visitors into customers.',
    tag: '03',
  },
  {
    icon: Diamond,
    title: 'Brand Identity',
    desc: 'Strong brand identities that help you stand out from the competition.',
    tag: '04',
  },
];

const stats = [
  { value: '150+', label: 'Projects Completed' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '50+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' },
];

function StatCard({ value, label }) {
  const [hasViewed, setHasViewed] = useState(false);
  const numeric = parseInt(value.replace(/\D/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');
  const [count, setCount] = useState(0);

  return (
    <motion.div
      onViewportEnter={() => {
        if (!hasViewed) {
          setHasViewed(true);
          let current = 0;
          const step = numeric / 100;
          const timer = setInterval(() => {
            current += step;
            if (current >= numeric) {
              setCount(numeric);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
        }
      }}
      className="py-8 px-6 text-center group cursor-default select-none"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <motion.div className="text-4xl md:text-5xl font-extrabold text-blue-400 group-hover:text-blue-300 transition-colors duration-300" whileHover={{ scale: 1.1 }}>
        {count}{suffix}
      </motion.div>
      <div className="text-sm text-white/40 mt-1 group-hover:text-white/60 transition-colors duration-300">{label}</div>
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-600/5 blur-3xl pointer-events-none" />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold text-blue-400 uppercase tracking-widest mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <motion.span animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            What We Do
          </motion.span>
          <motion.h2
            className="text-4xl md:text-6xl font-extrabold tracking-tight mt-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Digital Solutions That <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Drive Results</span>
          </motion.h2>
          <motion.p
            className="mt-5 text-white/45 max-w-lg mx-auto text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            From concept to deployment, we build powerful digital products.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative rounded-2xl border border-white/6 p-7 overflow-hidden cursor-pointer transition-all duration-300 hover:border-blue-500/40"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(59,130,246,0.03) 100%)',
                }}
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(135deg, rgba(59,130,246,0.15) 0%, transparent 60%)',
                  }}
                />
                <motion.div
                  className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-blue-500/8 blur-2xl group-hover:bg-blue-500/20 transition-all duration-500"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                />
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                  className="relative w-14 h-14 rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-500/15 to-blue-600/5 flex items-center justify-center mb-6 group-hover:border-blue-500/60 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300"
                >
                  <Icon className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
                </motion.div>
                <div className="relative">
                  <h3 className="font-bold text-lg text-white mb-2 group-hover:text-blue-100 transition-colors">{s.title}</h3>
                  <p className="text-sm text-white/45 leading-relaxed">{s.desc}</p>
                  <div className="mt-5 flex items-center gap-2 text-blue-400/70 text-sm font-medium group-hover:text-blue-400 group-hover:gap-3 transition-all duration-200">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 rounded-2xl border border-white/6 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(59,130,246,0.04) 100%)',
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/6">
            {stats.map((s, i) => (
              <StatCard key={i} value={s.value} label={s.label} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}