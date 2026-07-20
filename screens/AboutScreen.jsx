'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Target, Heart, Zap, Trophy, Sparkles, Github, Linkedin, Twitter } from 'lucide-react';
import AnimatedBackground from '@/components/AnimatedBackground';
import Image from 'next/image';
import { useState } from 'react';

const values = [
  { 
    icon: Target, 
    title: 'Outcome-Driven', 
    desc: 'We optimize for business outcomes, not vanity metrics.',
    color: 'from-blue-500 to-cyan-500',
    accentColor: 'blue'
  },
  { 
    icon: Heart, 
    title: 'Craft Obsessed', 
    desc: 'Every pixel, every function, obsessed over until it shines.',
    color: 'from-pink-500 to-rose-500',
    accentColor: 'pink'
  },
  { 
    icon: Zap, 
    title: 'Ship Fast', 
    desc: 'Momentum matters. We ship weekly, not quarterly.',
    color: 'from-amber-500 to-orange-500',
    accentColor: 'amber'
  },
  { 
    icon: Trophy, 
    title: 'Own It', 
    desc: 'We take ownership from kickoff to post-launch success.',
    color: 'from-emerald-500 to-teal-500',
    accentColor: 'emerald'
  },
];

const team = [
  { 
    name: 'Aarav Sharma', 
    role: 'Founder & CEO', 
    letter: 'A',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bio: 'Former CTO at Scale, built 5+ products from zero to $10M ARR',
    social: { github: '#', linkedin: '#', twitter: '#' }
  },
  { 
    name: 'Priya Patel', 
    role: 'Head of Design', 
    letter: 'P',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bio: 'Ex-Design Lead at Figma, passionate about user-centric products',
    social: { github: '#', linkedin: '#', twitter: '#' }
  },
  { 
    name: 'Rohan Verma', 
    role: 'Lead Engineer', 
    letter: 'R',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bio: '15+ years shipping products, expert in scalable systems',
    social: { github: '#', linkedin: '#', twitter: '#' }
  },
  { 
    name: 'Anaya Singh', 
    role: 'AI/ML Lead', 
    letter: 'A',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    bio: 'PhD in ML, built AI systems used by 10M+ users',
    social: { github: '#', linkedin: '#', twitter: '#' }
  },
];

const stats = [
  { num: '50+', label: 'Happy Clients' },
  { num: '150+', label: 'Projects Shipped' },
  { num: '8+', label: 'Awards Won' },
  { num: '10x', label: 'Average Growth' },
];

export default function AboutScreen() {
  const [activeTeamMember, setActiveTeamMember] = useState(null);

  return (
    <div className="bg-[#020810] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <AnimatedBackground />

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold text-blue-400 uppercase tracking-widest mb-8"
            >
              <motion.span
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-1.5 h-1.5 rounded-full bg-blue-400"
              />
              Who We Are
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[1.1]">
              We're builders,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400">
                not vendors.
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-white/60 leading-relaxed"
            >
              A modern software studio on a mission to help ambitious teams build products that stand out. We design, engineer, and ship with obsession over craft.
            </motion.p>
          </motion.div>

          {/* Floating Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6 text-center group cursor-default"
              >
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10"
                  transition={{ duration: 0.3 }}
                />
                <div className="relative">
                  <div className="text-3xl md:text-4xl font-bold text-blue-400">{stat.num}</div>
                  <div className="text-xs text-white/40 mt-2 uppercase tracking-wider">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="container relative z-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold text-blue-400 uppercase tracking-widest mb-6"
            >
              <Sparkles className="w-3 h-3" />
              Our Story
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Built by builders,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                for builders.
              </span>
            </h2>

            <div className="mt-8 space-y-6 text-white/60 leading-relaxed">
              {[
                'StandoutDev was founded on a simple belief: great software should be a competitive advantage, not a checkbox. We noticed a gap between what founders needed and what agencies could deliver.',
                'We assembled a small, senior team of designers, engineers, and AI specialists who care deeply about craft — and about shipping. No juniors learning on your dime. No endless discovery phases.',
                'Today we partner with founders, growing companies, and enterprises to design and ship products that help them stand out in crowded markets. From SaaS to mobile apps to AI-powered platforms.',
              ].map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-lg group-hover:text-white/80 transition-colors"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Timeline highlight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-10 flex items-center gap-4 p-6 rounded-2xl border border-blue-500/20 bg-blue-500/5"
            >
              <div className="text-4xl font-bold text-blue-400">2024</div>
              <div>
                <p className="font-semibold text-white">Founded with one mission</p>
                <p className="text-sm text-white/40 mt-1">Making ambitious teams stand out</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <motion.div
              className="relative aspect-square rounded-3xl overflow-hidden border border-white/10"
              whileHover={{ scale: 1.02 }}
            >
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20" />
              
              {/* Grid overlay */}
              <div className="absolute inset-0 bg-grid opacity-30" />

              {/* Animated elements */}
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { repeat: Infinity, duration: 20, ease: 'linear' },
                  scale: { repeat: Infinity, duration: 3, ease: 'easeInOut' }
                }}
                className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/30 blur-3xl"
              />

              <motion.div
                animate={{ 
                  rotate: -360,
                  scale: [1, 0.9, 1]
                }}
                transition={{ 
                  rotate: { repeat: Infinity, duration: 15, ease: 'linear' },
                  scale: { repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.5 }
                }}
                className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-gradient-to-tr from-purple-500/20 to-pink-500/20 blur-3xl"
              />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="text-7xl md:text-8xl font-black text-white/10 mb-4">→</div>
                  <p className="text-white/80 font-semibold text-lg">Senior operators only</p>
                  <p className="text-white/40 text-sm mt-2 max-w-xs">No middlemen. No learning curves. Pure execution.</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container relative z-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold text-blue-400 uppercase tracking-widest mb-6"
          >
            <motion.span
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 rounded-full bg-blue-400"
            />
            Our Values
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            What drives us
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              every single day.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, type: 'spring' }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative rounded-2xl border border-white/10 p-8 overflow-hidden cursor-default transition-all duration-300 hover:border-white/30"
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${v.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                {/* Grid */}
                <div className="absolute inset-0 bg-grid opacity-10" />

                {/* Glow on hover */}
                <motion.div
                  className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${v.color} opacity-0 blur-2xl group-hover:opacity-30 transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${v.color} text-white flex items-center justify-center mb-5 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]`}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed group-hover:text-white/80 transition-colors">
                    {v.desc}
                  </p>
                </div>

                {/* Border accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${v.color} opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Team Section */}
      <section className="container relative z-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold text-blue-400 uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-3 h-3" />
            Team
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Meet the humans
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              behind StandoutDev.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              onHoverStart={() => setActiveTeamMember(i)}
              onHoverEnd={() => setActiveTeamMember(null)}
              className="group relative rounded-2xl border border-white/10 overflow-hidden cursor-default transition-all duration-300 hover:border-white/30"
            >
              {/* Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10"
                animate={{ opacity: activeTeamMember === i ? 1 : 0.5 }}
                transition={{ duration: 0.3 }}
              />

              {/* Grid */}
              <div className="absolute inset-0 bg-grid opacity-10" />

              {/* Content */}
              <div className="relative z-10 p-8">
                {/* Avatar */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="relative mx-auto w-24 h-24 mb-6"
                >
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    className="rounded-2xl object-cover border-2 border-white/20 group-hover:border-white/50 transition-colors"
                  />
                  <motion.div
                    className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 opacity-0 blur group-hover:opacity-30 transition-opacity -z-10"
                  />
                </motion.div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="text-lg font-bold text-white">{t.name}</h3>
                  <p className="text-sm text-blue-400 mt-1 font-semibold">{t.role}</p>
                </div>

                {/* Bio - appears on hover */}
                <motion.div
                  initial={{ opacity: 0, y: 10, height: 0 }}
                  animate={activeTeamMember === i ? { opacity: 1, y: 0, height: 'auto' } : { opacity: 0, y: 10, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-xs text-white/60 mt-4 text-center leading-relaxed">
                    {t.bio}
                  </p>

                  {/* Social icons */}
                  <div className="flex justify-center gap-3 mt-4">
                    <motion.a
                      href={t.social.github}
                      whileHover={{ scale: 1.2, y: -3 }}
                      className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </motion.a>
                    <motion.a
                      href={t.social.linkedin}
                      whileHover={{ scale: 1.2, y: -3 }}
                      className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </motion.a>
                    <motion.a
                      href={t.social.twitter}
                      whileHover={{ scale: 1.2, y: -3 }}
                      className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                    >
                      <Twitter className="w-3.5 h-3.5" />
                    </motion.a>
                  </div>
                </motion.div>

                {/* Border accent */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-50 transition-opacity"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container pb-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden border border-blue-500/20 p-12 md:p-24 text-center"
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

          {/* Grid */}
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
              Let's Work Together
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
            >
              Ready to build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                something great?
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-white/65 text-lg max-w-2xl mx-auto"
            >
              Let's talk about your idea and how we can turn it into a product that stands out in your market.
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
                    Start Your Project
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
                '✓ Senior team only',
                '✓ 24-hour response',
                '✓ Free strategy session',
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