'use client';
import { motion } from 'framer-motion';
import { useMemo } from 'react';

export default function AnimatedBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        top: (i * 37 + 13) % 100,
        left: (i * 53 + 7) % 100,
        opacity: 0.1 + ((i * 17) % 5) * 0.08,
        duration: 2 + ((i * 11) % 5),
        delay: (i * 7) % 6,
        size: i % 4 === 0 ? 2 : 1,
      })),
    [],
  );

  const shootingStars = useMemo(
    () =>
      Array.from({ length: 2 }, (_, i) => ({
        top: 8 + i * 40,
        delay: i * 8,
        duration: 1.5 + i * 0.4,
      })),
    [],
  );

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none will-change-transform">
      {/* Base */}
      <div className="absolute inset-0 bg-[#020810]" />

      {/* Grid */}
      <div className="absolute inset-0 bg-grid opacity-12" />

      {/* Top radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 65% -5%, rgba(59,130,246,0.1) 0%, transparent 60%)',
        }}
      />

      {/* Bottom radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 50% 35% at 15% 100%, rgba(30,64,175,0.06) 0%, transparent 55%)',
        }}
      />

      {/* PLANET 1 */}
      <motion.div
        className="absolute -top-32 -right-32 w-[350px] h-[350px] rounded-full"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(30,64,175,0.6) 0%, rgba(15,23,42,0.9) 50%, rgba(2,8,16,1) 100%)',
          boxShadow: 'inset -40px -40px 80px rgba(0,0,0,0.7), 0 0 100px rgba(59,130,246,0.08)',
          willChange: 'transform',
        }}
        animate={{ y: [0, 15, 0], x: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 25, ease: 'easeInOut' }}
      >
        <div
          className="absolute top-1/2 left-1/2 w-[450px] h-[50px] rounded-full border border-blue-500/10"
          style={{ transform: 'translate(-50%, -50%) rotateX(78deg)' }}
        />
        <div className="absolute top-[28%] left-[22%] w-16 h-10 rounded-full bg-blue-500/5 blur-md" />
        <div className="absolute top-[55%] left-[45%] w-10 h-7 rounded-full bg-blue-400/4 blur-md" />
      </motion.div>

      {/* PLANET 2 */}
      <motion.div
        className="absolute bottom-[15%] left-[8%] w-[90px] h-[90px] rounded-full"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(30,58,138,0.5) 0%, rgba(15,23,42,0.8) 60%, rgba(2,8,16,1) 100%)',
          boxShadow: 'inset -12px -12px 24px rgba(0,0,0,0.6), 0 0 40px rgba(59,130,246,0.06)',
          willChange: 'transform',
        }}
        animate={{ y: [0, -20, 0], x: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut', delay: 4 }}
      />

      {/* Nebula clouds */}
      <motion.div
        className="absolute top-[15%] left-[25%] w-[600px] h-[350px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(30,64,175,0.12) 0%, transparent 70%)',
          filter: 'blur(80px)',
          willChange: 'transform',
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ repeat: Infinity, duration: 15, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[25%] right-[15%] w-[450px] h-[280px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(37,99,235,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          willChange: 'transform',
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut', delay: 5 }}
      />

      {/* Shooting stars - REDUCED */}
      {shootingStars.map((s, i) => (
        <motion.div
          key={`shoot-${i}`}
          className="absolute h-px pointer-events-none"
          style={{
            top: `${s.top}%`,
            left: '-10%',
            width: 60 + i * 10,
            background: 'linear-gradient(90deg, transparent, rgba(147,197,253,0.6), transparent)',
            borderRadius: '999px',
            willChange: 'transform',
          }}
          animate={{
            x: ['0vw', '120vw'],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: s.duration,
            delay: s.delay,
            ease: 'linear',
            repeatDelay: 8 + i * 4,
          }}
        />
      ))}

      {/* Floating dust - REDUCED */}
      {Array.from({ length: 8 }, (_, i) => (
        <motion.div
          key={`dust-${i}`}
          className="absolute rounded-full bg-blue-300/20 pointer-events-none"
          style={{
            width: 1 + (i % 2),
            height: 1 + (i % 2),
            top: `${8 + (i * 12) % 85}%`,
            left: `${(i * 15 + 3) % 92}%`,
            willChange: 'transform',
          }}
          animate={{
            x: [0, (i % 2 === 0 ? 30 : -30)],
            y: [0, (i % 3 === 0 ? -25 : 25)],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            repeat: Infinity,
            duration: 12 + i * 2,
            delay: i * 1.5,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Ambient blobs */}
      <motion.div
        className="absolute -top-48 -left-48 w-[700px] h-[700px] rounded-full bg-blue-900/15 blur-3xl pointer-events-none"
        style={{ willChange: 'transform' }}
        animate={{ scale: [1, 1.12, 1], x: [0, 25, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -right-48 w-[550px] h-[550px] rounded-full bg-blue-800/10 blur-3xl pointer-events-none"
        style={{ willChange: 'transform' }}
        animate={{ scale: [1, 1.15, 1], x: [0, -20, 0], opacity: [0.6, 0.9, 0.6] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut', delay: 3 }}
      />
      <motion.div
        className="absolute -bottom-32 left-1/3 w-[450px] h-[450px] rounded-full bg-indigo-900/8 blur-3xl pointer-events-none"
        style={{ willChange: 'transform' }}
        animate={{ scale: [1, 1.08, 1], y: [0, -15, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ repeat: Infinity, duration: 16, ease: 'easeInOut', delay: 6 }}
      />

      {/* Scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/10 to-transparent pointer-events-none"
        style={{ willChange: 'transform' }}
        animate={{ y: ['0vh', '100vh'] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
      />

      {/* Stars */}
      {stars.map((s, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute rounded-full bg-blue-200/80 pointer-events-none"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            boxShadow: s.size === 2 ? '0 0 3px rgba(147,197,253,0.4)' : 'none',
            willChange: 'opacity',
          }}
          animate={{ opacity: [s.opacity, s.opacity * 3, s.opacity] }}
          transition={{ repeat: Infinity, duration: s.duration, delay: s.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Vertical accent lines */}
      {[25, 50, 75].map((pos, i) => (
        <div
          key={`line-${i}`}
          className="absolute top-0 bottom-0 w-px pointer-events-none"
          style={{
            left: `${pos}%`,
            background: 'linear-gradient(180deg, transparent 0%, rgba(59,130,246,0.03) 50%, transparent 100%)',
          }}
        />
      ))}
    </div>
  );
}