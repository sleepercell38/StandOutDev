'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Sparkles, ArrowUpRight } from 'lucide-react';

export default function ProjectsSection() {
  return (
    <motion.section
      className="relative py-24 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #020810 0%, #060d1c 50%, #020810 100%)',
        }}
      />

      <div className="absolute inset-0 bg-grid opacity-[0.08] pointer-events-none" />

      <div className="container relative">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* FEATURED PROJECT */}
          <motion.div
            initial={{ opacity: 0, x: -40, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -8 }}
            className="group relative rounded-3xl border border-white/8 overflow-hidden transition-all duration-300 hover:border-blue-500/30"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(59,130,246,0.05))' }}
          >
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* top visual */}
            <div className="relative h-52 overflow-hidden border-b border-white/6">
              <motion.div
                animate={{ scale: [1, 1.05, 1], rotate: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
                className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-blue-500/15 blur-3xl"
              />
              <motion.div
                animate={{ x: [0, 18, 0], y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="absolute -bottom-10 left-8 w-36 h-36 rounded-full bg-cyan-500/10 blur-3xl"
              />

              <div className="absolute inset-0 p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-blue-300">
                    <Sparkles className="w-3 h-3" />
                    Latest Project
                  </span>
                  <span className="text-white/20 text-5xl font-black">01</span>
                </div>

                {/* fake dashboard preview */}
                <div className="mt-8 rounded-2xl border border-white/10 bg-[#08101d]/80 backdrop-blur-xl p-4 shadow-[0_0_30px_rgba(59,130,246,0.08)]">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <div className="w-2 h-2 rounded-full bg-amber-400" />
                    <div className="w-2 h-2 rounded-full bg-rose-400" />
                    <div className="ml-auto text-[10px] text-white/35 uppercase tracking-widest">Live Dashboard</div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-white/5 p-3">
                      <div className="text-[10px] text-white/35">Revenue</div>
                      <div className="mt-1 text-sm font-bold text-blue-300">$124k</div>
                    </div>
                    <div className="rounded-xl bg-white/5 p-3">
                      <div className="text-[10px] text-white/35">Growth</div>
                      <div className="mt-1 text-sm font-bold text-cyan-300">+38%</div>
                    </div>
                    <div className="rounded-xl bg-white/5 p-3">
                      <div className="text-[10px] text-white/35">Users</div>
                      <div className="mt-1 text-sm font-bold text-blue-200">18.2k</div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-end gap-1 h-14">
                    {[35, 60, 48, 75, 58, 88, 70].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-blue-600 to-cyan-400/90"
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative p-6">
              <div className="text-[10px] uppercase tracking-[0.25em] text-blue-400 mb-2">
                SaaS • Analytics • Enterprise
              </div>
              <h3 className="font-bold text-2xl text-white">TechFlow Dashboard</h3>
              <p className="mt-3 text-sm text-white/50 leading-relaxed">
                A real-time operations and analytics dashboard designed to help fast-growing teams monitor performance, automate insights, and scale with confidence.
              </p>

              <motion.div whileHover={{ x: 4 }} className="mt-5">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Case Study
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* CENTER BRAND CARD WITH LOGO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 90 }}
            className="relative rounded-3xl border border-white/8 overflow-hidden flex flex-col items-center justify-center min-h-[520px]"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(59,130,246,0.04))' }}
          >
            <div className="absolute inset-0 bg-grid opacity-15" />

            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.3, 0.18] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute w-64 h-64 rounded-full bg-blue-500/20 blur-3xl"
            />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
              className="absolute w-72 h-72 rounded-full border border-blue-400/15"
              style={{ borderStyle: 'dashed' }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
              className="absolute w-56 h-56 rounded-full border border-cyan-400/10"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
              className="absolute w-40 h-40 rounded-full border border-blue-300/10"
              style={{ borderStyle: 'dotted' }}
            />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="relative w-32 h-32 md:w-36 md:h-36">
                <motion.div
                  animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                  className="absolute inset-0 rounded-3xl bg-blue-500/25 blur-2xl"
                />
                <div className="relative w-full h-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center shadow-[0_0_80px_rgba(59,130,246,0.25)]">
                  <Image
                    src="/logo.png"
                    alt="StandoutDev Logo"
                    width={120}
                    height={120}
                    className="object-contain w-20 h-20 md:w-24 md:h-24"
                    priority
                  />
                </div>
              </div>

              <motion.p
                className="mt-8 text-[10px] text-white/30 uppercase tracking-[0.35em]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
              >
                StandoutDev
              </motion.p>

              <motion.h3
                className="mt-3 text-2xl md:text-3xl font-bold text-white text-center"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 }}
              >
                We Build.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  You Stand Out.
                </span>
              </motion.h3>

              <motion.p
                className="mt-4 max-w-xs text-center text-sm text-white/45 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 }}
              >
                Design-forward, engineering-led products crafted to make brands impossible to ignore.
              </motion.p>
            </motion.div>
          </motion.div>

          {/* TESTIMONIAL / RESULTS CARD */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -8 }}
            className="group relative rounded-3xl border border-white/8 p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-blue-500/30"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02))' }}
          >
            <div className="absolute inset-0 bg-grid opacity-10" />
            <motion.div
              animate={{ x: [0, 20, 0], y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
              className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-indigo-500/10 blur-3xl"
            />

            <div className="relative z-10">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex gap-1 mb-5"
              >
                {Array.from({ length: 5 }).map((_, k) => (
                  <motion.div
                    key={k}
                    variants={{
                      hidden: { opacity: 0, scale: 0 },
                      visible: { opacity: 1, scale: 1 },
                    }}
                    transition={{ delay: k * 0.08 }}
                  >
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-emerald-300 mb-5">
                  Client Result
                </div>

                <p className="text-white/80 leading-relaxed text-lg">
                  &quot;StandoutDev turned our messy idea into a polished product that our customers actually loved. Fast execution, clean communication, and world-class quality.&quot;
                </p>
              </motion.div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  ['+42%', 'Engagement'],
                  ['3x', 'Faster Ops'],
                  ['98%', 'Satisfaction'],
                ].map(([value, label], i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.28 + i * 0.08 }}
                    className="rounded-2xl border border-white/8 bg-white/5 p-4 text-center"
                  >
                    <div className="text-lg font-bold text-blue-300">{value}</div>
                    <div className="text-[10px] uppercase tracking-widest text-white/35 mt-1">
                      {label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              className="relative z-10 mt-8 flex items-center gap-3 border-t border-white/6 pt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center font-bold text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                S
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm text-white">Sarah Johnson</div>
                <div className="text-xs text-white/35 mt-0.5">CEO, TechFlow Inc.</div>
              </div>

              <motion.div whileHover={{ x: 4 }}>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  More Work
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}