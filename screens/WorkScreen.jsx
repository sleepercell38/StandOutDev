'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Filter } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import AnimatedBackground from '@/components/AnimatedBackground';

const projects = [
  {
    n: '01',
    title: 'AI Commerce Platform',
    category: 'Web + AI',
    tags: ['Web', 'AI', 'E-Commerce'],
    desc: 'Intelligent product recommendation engine processing 500K+ daily transactions with 45% conversion uplift.',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop',
    gradient: 'from-emerald-600 to-teal-600',
    accentColor: 'emerald',
  },
  {
    n: '02',
    title: 'Real-Time Data Visualizer',
    category: 'Web',
    tags: ['Web', 'Data Viz', 'Real-time'],
    desc: 'Interactive dashboard streaming 100M+ data points with sub-100ms latency for financial markets.',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    gradient: 'from-blue-600 to-cyan-600',
    accentColor: 'blue',
  },
  {
    n: '03',
    title: 'Voice AI Assistant',
    category: 'AI + Mobile',
    tags: ['AI', 'Mobile', 'Voice'],
    desc: 'Conversational AI handling 10+ languages with enterprise-grade security and compliance.',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1677442d019cecf8f80f1a18312078dd3?w=800&h=500&fit=crop',
    gradient: 'from-purple-600 to-pink-600',
    accentColor: 'purple',
  },
  {
    n: '04',
    title: 'Cloud Infrastructure Portal',
    category: 'Web',
    tags: ['Web', 'Cloud', 'DevOps'],
    desc: 'Multi-cloud management platform orchestrating 10K+ containerized workloads across regions.',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=800&h=500&fit=crop',
    gradient: 'from-orange-600 to-red-600',
    accentColor: 'orange',
  },
  {
    n: '05',
    title: 'Mobile Banking App',
    category: 'Mobile + Security',
    tags: ['Mobile', 'Finance', 'Security'],
    desc: 'Secure banking application with biometric auth, processing $2B+ annually with zero breaches.',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1563986768609-322d8d76d474?w=800&h=500&fit=crop',
    gradient: 'from-indigo-600 to-blue-600',
    accentColor: 'indigo',
  },
  {
    n: '06',
    title: 'Content Delivery Network',
    category: 'Infrastructure',
    tags: ['Infrastructure', 'Performance'],
    desc: 'Global CDN serving 500M+ requests/month with 99.99% uptime and sub-50ms edge response.',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop',
    gradient: 'from-yellow-600 to-orange-600',
    accentColor: 'yellow',
  },
  {
    n: '07',
    title: 'Predictive Analytics Engine',
    category: 'AI + Data',
    tags: ['AI', 'Analytics', 'Machine Learning'],
    desc: 'ML pipeline achieving 94% accuracy on market forecasting for Fortune 500 clients.',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1526374965328-7f5ae4e8b08f?w=800&h=500&fit=crop',
    gradient: 'from-pink-600 to-rose-600',
    accentColor: 'pink',
  },
  {
    n: '08',
    title: 'Social Collaboration Suite',
    category: 'Web',
    tags: ['Web', 'Collaboration', 'Real-time'],
    desc: 'Team workspace supporting 100K+ concurrent users with real-time sync across 50+ countries.',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop',
    gradient: 'from-violet-600 to-purple-600',
    accentColor: 'violet',
  },
];

const filters = ['All', 'Web', 'Mobile', 'AI'];

export default function WorkScreen() {
  const [active, setActive] = useState('All');
  const filtered =
    active === 'All'
      ? projects
      : projects.filter((p) => p.tags.some((tag) => filters.includes(tag) && active === tag));

  return (
    <div className="bg-[#020810] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <AnimatedBackground />

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold text-blue-400 uppercase tracking-widest mb-6"
            >
              <motion.span
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-1.5 h-1.5 rounded-full bg-blue-400"
              />
              Showcase
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[1.1]">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400">
                Work
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-white/60 leading-relaxed"
            >
              Engineered from zero to scale. Real projects. Real impact. Real clients.
            </motion.p>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="container relative z-10 mt-12 grid grid-cols-3 gap-4 md:gap-8"
        >
          {[
            { num: '8+', label: 'Projects Launched' },
            { num: '$50M+', label: 'Combined Valuation' },
            { num: '500K+', label: 'Active Users' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-400">{stat.num}</div>
              <div className="text-xs md:text-sm text-white/40 mt-2">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Filter Section */}
      <section className="container relative z-10 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <motion.div className="flex items-center gap-2 text-white/40 mr-4">
            <Filter className="w-4 h-4" />
            <span className="text-sm uppercase tracking-wide">Filter</span>
          </motion.div>

          {filters.map((f, i) => (
            <motion.button
              key={f}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setActive(f)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === f
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_30px_rgba(59,130,246,0.4)]'
                  : 'border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 text-white/70 hover:text-white'
              }`}
            >
              {f}
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* Projects Grid */}
      <section className="container relative z-10 pb-24">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((p, i) => (
            <motion.div
              key={p.n}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group relative rounded-2xl overflow-hidden aspect-[16/10] border border-white/10 hover:border-white/30 cursor-pointer transition-all duration-300"
            >
              {/* Background Image */}
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover"
                  quality={75}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/90" />
              </motion.div>

              {/* Animated gradient overlay on hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-0 group-hover:opacity-20`}
                transition={{ duration: 0.3 }}
              />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8 z-10">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="text-5xl md:text-6xl font-black text-white/20 group-hover:text-white/40 transition-colors duration-300">
                      {p.n}
                    </span>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 45 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${p.gradient} opacity-0 group-hover:opacity-100 backdrop-blur flex items-center justify-center border border-white/20 group-hover:border-white/50 transition-all duration-300`}
                  >
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </motion.div>
                </div>

                {/* Footer */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-widest font-semibold text-white/70 group-hover:text-white transition-colors">
                      {p.category}
                    </span>
                    <span className="text-xs text-white/50">{p.year}</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors duration-300">
                    {p.title}
                  </h3>

                  <p className="text-white/60 text-sm leading-relaxed mb-4 group-hover:text-white/90 transition-colors duration-300 line-clamp-2">
                    {p.desc}
                  </p>

                  {/* Tags */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-wrap gap-2"
                  >
                    {p.tags.map((t, idx) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + idx * 0.05 }}
                        className={`text-xs px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/80 backdrop-blur group-hover:bg-white/20 group-hover:border-white/40 group-hover:text-white transition-all duration-300`}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </motion.div>
                </motion.div>
              </div>

              {/* Shimmer effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-30"
                animate={{ x: ['100%', '-100%'] }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: 'easeInOut',
                  repeatDelay: 2,
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <p className="text-white/40 text-lg">No projects found for this filter.</p>
          </motion.div>
        )}
      </section>

      {/* CTA Section */}
      <section className="container pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden border border-blue-500/20 p-12 md:p-20 text-center"
          style={{
            background: 'linear-gradient(135deg, #0f2557 0%, #1a3a7a 50%, #0d1f3c 100%)',
          }}
        >
          {/* Background animations */}
          <motion.div
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -80, 60, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 12,
              ease: 'easeInOut',
            }}
            className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -80, 50, 0],
              y: [0, 100, -60, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 15,
              ease: 'easeInOut',
              delay: 1,
            }}
            className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-cyan-500/5 blur-3xl"
          />

          {/* Grid overlay */}
          <div className="absolute inset-0 bg-grid opacity-20" />

          {/* Content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/5 px-5 py-2.5 text-xs font-semibold text-emerald-300 uppercase tracking-widest mb-6"
            >
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-2 h-2 rounded-full bg-emerald-400"
              />
              Start Your Next Project
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
            >
              Let&apos;s build something <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                extraordinary
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-white/65 text-lg max-w-2xl mx-auto"
            >
              Whether you have a vision or need guidance, our team is ready to turn your idea into a market-leading product.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center justify-center gap-3 rounded-xl px-10 py-4 font-bold text-white overflow-hidden"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 opacity-100 group-hover:opacity-90 transition-opacity" />
                  <span className="relative z-10 flex items-center gap-2">
                    Start A Project
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/services"
                  className="group relative inline-flex items-center justify-center gap-3 rounded-xl px-10 py-4 font-semibold text-white"
                >
                  <div className="absolute inset-0 rounded-xl border-2 border-white/30 group-hover:border-white/60 transition-colors" />
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Services
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 border-t border-white/10 pt-10"
            >
              {[
                '✓ 48-hour response time',
                '✓ Free strategy session',
                '✓ Zero risk consultation',
              ].map((item, i) => (
                <div key={i} className="text-sm text-white/60">
                  {item}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}