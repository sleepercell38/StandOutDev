'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Clock, MessageSquare, Shield } from 'lucide-react';
import { useState } from 'react';

const trustFeatures = [
  { icon: Clock, label: '24-hour response time', color: 'emerald' },
  { icon: MessageSquare, label: 'Direct communication', color: 'blue' },
  { icon: Shield, label: 'Secure & confidential', color: 'cyan' },
];

export default function CTASection() {
  const [hoveredButton, setHoveredButton] = useState(null);

  return (
    <section className="py-24 container">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 60, damping: 20 }}
        className="relative rounded-3xl overflow-hidden border border-blue-500/20 p-12 md:p-24 text-center"
        style={{
          background: 'linear-gradient(135deg, #0f2557 0%, #1a3a7a 50%, #0d1f3c 100%)',
        }}
      >
        {/* Background animations */}
        <div className="absolute inset-0 opacity-40">
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              repeat: Infinity,
              duration: 15,
              ease: 'linear',
            }}
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 50%, rgba(59,130,246,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(34,211,238,0.1) 0%, transparent 50%)',
              backgroundSize: '200% 200%',
            }}
          />
        </div>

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

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

        {/* Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-block"
          >
            <motion.div
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/5 backdrop-blur-md px-5 py-2.5 text-xs font-semibold text-emerald-300 uppercase tracking-widest"
              whileHover={{ scale: 1.05, borderColor: 'rgba(16, 185, 129, 0.8)' }}
            >
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-2 h-2 rounded-full bg-emerald-400"
              />
              Ready to start something amazing?
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-8 space-y-4"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
              Let&apos;s create digital
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mt-3 inline-block"
              >
                <span className="relative">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-blue-400 animate-pulse">
                    excellence
                  </span>
                  <motion.span
                    className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"
                    initial={{ width: '0%' }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                  />
                </span>
                <span className="text-white ml-2">together.</span>
              </motion.div>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-6 text-white/65 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
          >
            Whether you need a stunning website, a powerful app, or a complete digital transformation, we&apos;ve got you covered. Let&apos;s build
            something that moves the needle.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onHoverStart={() => setHoveredButton('primary')}
              onHoverEnd={() => setHoveredButton(null)}
            >
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center gap-3 rounded-xl px-10 py-4 md:px-12 md:py-5 font-bold text-base md:text-lg text-white overflow-hidden"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 opacity-100 group-hover:opacity-90 transition-opacity duration-300" />

                <motion.div
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  }}
                  animate={hoveredButton === 'primary' ? { x: ['-100%', '100%'] } : {}}
                  transition={{ duration: 0.6 }}
                />

                <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 opacity-75 blur group-hover:opacity-100 group-hover:blur-lg transition-all duration-300 -z-10" />

                <span className="relative z-10 flex items-center gap-3">
                  Start Your Project
                  <motion.span
                    animate={hoveredButton === 'primary' ? { x: [0, 6, 0] } : {}}
                    transition={{
                      repeat: hoveredButton === 'primary' ? Infinity : 0,
                      duration: 0.8,
                    }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onHoverStart={() => setHoveredButton('secondary')}
              onHoverEnd={() => setHoveredButton(null)}
            >
              <Link
                href="/work"
                className="group relative inline-flex items-center justify-center gap-3 rounded-xl px-10 py-4 md:px-12 md:py-5 font-semibold text-base md:text-lg text-white overflow-hidden"
              >
                <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-blue-500/40 to-cyan-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur -z-10" />

                <div className="absolute inset-0 rounded-xl border-2 border-white/30 group-hover:border-white/60 transition-colors duration-300" />

                <motion.div
                  className="absolute inset-0 rounded-xl bg-white/5 backdrop-blur"
                  animate={hoveredButton === 'secondary' ? { opacity: 0.15 } : { opacity: 0.05 }}
                  transition={{ duration: 0.3 }}
                />

                <span className="relative z-10 flex items-center gap-3">
                  Explore Our Work
                  <motion.span
                    animate={hoveredButton === 'secondary' ? { x: [0, 4, 0] } : {}}
                    transition={{
                      repeat: hoveredButton === 'secondary' ? Infinity : 0,
                      duration: 0.8,
                    }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 border-t border-white/10 pt-10"
          >
            {trustFeatures.map((feature, i) => {
              const Icon = feature.icon;
              const colors = {
                emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
                blue: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
                cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
              };

              return (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group"
                >
                  <div className="flex flex-col items-center gap-3">
                    <motion.div
                      className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-all duration-300 ${colors[feature.color]}`}
                      animate={{
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 4,
                        delay: i * 0.2,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <span className="text-sm text-white/70 group-hover:text-white transition-colors text-center">{feature.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Additional info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-10 text-white/50 text-sm"
          >
            <p>
              Have questions first?{' '}
              <Link href="/contact" className="text-blue-300 hover:text-blue-200 transition-colors font-medium">
                Schedule a quick call
              </Link>
              {' '}or check our{' '}
              <Link href="/faq" className="text-cyan-300 hover:text-cyan-200 transition-colors font-medium">
                FAQ
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}