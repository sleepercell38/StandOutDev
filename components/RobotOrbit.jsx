'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  Code2,
  Brain,
  Cloud,
  Zap,
  Smartphone,
  Palette,
  BarChart3,
  Activity,
  Terminal,
  CheckCircle2,
} from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';

const orbitIcons = [
  { icon: Code2, color: 'text-blue-400', bg: 'bg-blue-500/15', border: 'border-blue-500/30' },
  { icon: Brain, color: 'text-purple-400', bg: 'bg-purple-500/15', border: 'border-purple-500/30' },
  { icon: Cloud, color: 'text-cyan-400', bg: 'bg-cyan-500/15', border: 'border-cyan-500/30' },
  { icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/15', border: 'border-amber-500/30' },
  { icon: Smartphone, color: 'text-emerald-400', bg: 'bg-emerald-500/15', border: 'border-emerald-500/30' },
  { icon: Palette, color: 'text-pink-400', bg: 'bg-pink-500/15', border: 'border-pink-500/30' },
];

function HoloChart() {
  const bars = [40, 65, 45, 80, 55, 90, 70];
  return (
    <div className="flex items-end gap-1 h-10">
      {bars.map((h, i) => (
        <motion.div
          key={`bar-${i}`}
          className="w-1.5 rounded-full bg-gradient-to-t from-blue-600 to-cyan-400"
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ delay: 0.5 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

function HoloCode() {
  const lines = [
    { w: 'w-16', color: 'bg-purple-400/60' },
    { w: 'w-24', color: 'bg-blue-400/50' },
    { w: 'w-12', color: 'bg-cyan-400/40' },
    { w: 'w-20', color: 'bg-blue-400/50' },
  ];
  return (
    <div className="space-y-1.5">
      {lines.map((l, i) => (
        <motion.div
          key={`line-${i}`}
          className={`h-1.5 rounded-full ${l.w} ${l.color}`}
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: '100%', opacity: 1 }}
          transition={{ delay: 0.8 + i * 0.12, duration: 0.4 }}
        />
      ))}
    </div>
  );
}

function PulseLine() {
  return (
    <svg viewBox="0 0 120 30" className="w-full h-6" style={{ overflow: 'visible' }}>
      <motion.path
        d="M0,15 L20,15 L25,5 L30,25 L35,10 L40,20 L45,15 L60,15 L65,3 L70,27 L75,8 L80,22 L85,15 L120,15"
        fill="none"
        stroke="url(#pulseGrad)"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1, duration: 1.2, ease: 'easeInOut' }}
      />
      <defs>
        <linearGradient id="pulseGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function RobotOrbit() {
  const [mounted, setMounted] = useState(false);

  // Memoize orbit positions
  const orbitPositions = useMemo(() => {
    return orbitIcons.map((_, i) => {
      const angle = (360 / orbitIcons.length) * i;
      const radius = 260;
      return {
        angle,
        radius,
        initialX: Math.cos((angle * Math.PI) / 180) * radius,
        initialY: Math.sin((angle * Math.PI) / 180) * radius,
        finalX: Math.cos(((angle + 360) * Math.PI) / 180) * radius,
        finalY: Math.sin(((angle + 360) * Math.PI) / 180) * radius,
      };
    });
  }, []);

  // Memoize beam positions
  const beamPositions = useMemo(() => {
    return [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => ({
      deg,
      x: Math.cos((deg * Math.PI) / 180) * 260,
      y: Math.sin((deg * Math.PI) / 180) * 260,
    }));
  }, []);

  // Memoize orbit dots
  const orbitDots = useMemo(() => {
    return [0, 60, 120, 180, 240, 300].map((deg) => ({
      deg,
      initialX: Math.cos((deg * Math.PI) / 180) * 220,
      initialY: Math.sin((deg * Math.PI) / 180) * 220,
      finalX: Math.cos(((deg + 360) * Math.PI) / 180) * 220,
      finalY: Math.sin(((deg + 360) * Math.PI) / 180) * 220,
    }));
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative flex items-center justify-center h-full w-full" style={{ perspective: '1000px' }}>
      {/* Spinning rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
        className="absolute w-[520px] h-[520px] rounded-full border border-blue-500/12"
        style={{ borderStyle: 'dashed', willChange: 'transform' }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
        className="absolute w-[440px] h-[440px] rounded-full border border-blue-400/8"
        style={{ willChange: 'transform' }}
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
        className="absolute w-[350px] h-[350px] rounded-full border border-cyan-500/8"
        style={{ borderStyle: 'dotted', willChange: 'transform' }}
      />

      {/* Radar sweep */}
      <div className="absolute w-[440px] h-[440px] rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-0 origin-center"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(59,130,246,0.15) 30deg, transparent 60deg)',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Glow blobs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        className="absolute w-[400px] h-[400px] rounded-full bg-blue-600/20 blur-3xl"
        style={{ willChange: 'transform' }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
        className="absolute w-[260px] h-[260px] rounded-full bg-indigo-500/15 blur-2xl"
        style={{ willChange: 'transform' }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute w-[180px] h-[180px] rounded-full bg-blue-400/15 blur-xl"
        style={{ willChange: 'transform' }}
      />

      {/* Energy beams - OPTIMIZED */}
      {beamPositions.map((beam, i) => (
        <motion.div
          key={`beam-${i}`}
          className="absolute h-px origin-left pointer-events-none"
          style={{
            width: 260,
            transform: `rotate(${beam.deg}deg)`,
            background: `linear-gradient(90deg, rgba(59,130,246,0.3) 0%, transparent 100%)`,
            willChange: 'opacity, transform',
          }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: [0, 0.6, 0], scaleX: [0, 1, 1] }}
          transition={{
            repeat: Infinity,
            duration: 3,
            delay: i * 0.35,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Orbit dots - OPTIMIZED */}
      {orbitDots.map((dot, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute w-2 h-2 rounded-full bg-blue-400 pointer-events-none"
          style={{
            boxShadow: '0 0 10px rgba(59,130,246,0.9)',
            willChange: 'transform',
          }}
          animate={{
            x: [dot.initialX, dot.finalX],
            y: [dot.initialY, dot.finalY],
          }}
          transition={{ repeat: Infinity, duration: 8 + i, ease: 'linear' }}
        />
      ))}

      {/* Orbiting icons - OPTIMIZED */}
      {orbitIcons.map((item, i) => {
        const Icon = item.icon;
        const pos = orbitPositions[i];

        return (
          <motion.div
            key={`orbit-${i}`}
            className="absolute pointer-events-none"
            style={{ willChange: 'transform' }}
            initial={{
              opacity: 0,
              scale: 0,
              x: pos.initialX,
              y: pos.initialY,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [pos.initialX, pos.finalX],
              y: [pos.initialY, pos.finalY],
            }}
            transition={{
              opacity: { delay: 0.8 + i * 0.15, duration: 0.4 },
              scale: { delay: 0.8 + i * 0.15, duration: 0.4 },
              x: { repeat: Infinity, duration: 20, ease: 'linear', delay: i * 0.5 },
              y: { repeat: Infinity, duration: 20, ease: 'linear', delay: i * 0.5 },
            }}
          >
            <div
              className={`w-10 h-10 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center backdrop-blur-md shadow-[0_0_15px_rgba(59,130,246,0.15)] cursor-default transition-transform duration-200 hover:scale-110 active:scale-95`}
            >
              <Icon className={`w-4 h-4 ${item.color}`} />
            </div>
          </motion.div>
        );
      })}

      {/* Robot image */}
      <motion.div
        animate={{ y: [0, -18, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        className="relative z-10 pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <Image
          src="/robot.png"
          alt="AI Robot"
          width={1250}
          height={1550}
          className="drop-shadow-[0_0_80px_rgba(59,130,246,0.65)] select-none scale-[1.25]"
          priority
          loading="eager"
          quality={75}
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-72 h-10 bg-blue-500/30 blur-3xl rounded-full pointer-events-none"
          style={{ willChange: 'transform' }}
        />
      </motion.div>

      {/* Holographic Panels - Only render on XL screens */}
      {typeof window !== 'undefined' && window.innerWidth >= 1280 && (
        <>
          {/* Panel 1 - Analytics */}
          <motion.div
            initial={{ opacity: 0, x: -40, y: -20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '0px' }}
            transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
            className="absolute top-[8%] left-[0%] z-20 pointer-events-auto"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="w-44 rounded-xl border border-blue-500/20 bg-[#0a1628]/80 backdrop-blur-xl p-4 shadow-[0_0_30px_rgba(59,130,246,0.15)] cursor-default transition-transform duration-200 hover:scale-105"
            >
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider">Analytics</span>
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"
                />
              </div>
              <HoloChart />
              <div className="mt-2 flex justify-between text-[9px] text-white/30">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Panel 2 - Deploy */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: -20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '0px' }}
            transition={{ delay: 1, duration: 0.6, ease: 'easeOut' }}
            className="absolute top-[12%] right-[0%] z-20 pointer-events-auto"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
              className="w-44 rounded-xl border border-purple-500/20 bg-[#0a1628]/80 backdrop-blur-xl p-4 shadow-[0_0_30px_rgba(139,92,246,0.12)] cursor-default transition-transform duration-200 hover:scale-105"
            >
              <div className="flex items-center gap-2 mb-3">
                <Terminal className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span className="text-[10px] font-semibold text-purple-400 uppercase tracking-wider">Deploy</span>
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0"
                />
              </div>
              <HoloCode />
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.3 }}
                className="mt-3 flex items-center gap-1.5 text-[9px] text-emerald-400"
              >
                <CheckCircle2 className="w-3 h-3 flex-shrink-0" /> Build successful
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Panel 3 - System */}
          <motion.div
            initial={{ opacity: 0, x: -40, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '0px' }}
            transition={{ delay: 1.2, duration: 0.6, ease: 'easeOut' }}
            className="absolute bottom-[18%] left-[-2%] z-20 pointer-events-auto"
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1 }}
              className="w-44 rounded-xl border border-cyan-500/20 bg-[#0a1628]/80 backdrop-blur-xl p-4 shadow-[0_0_30px_rgba(6,182,212,0.12)] cursor-default transition-transform duration-200 hover:scale-105"
            >
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span className="text-[10px] font-semibold text-cyan-400 uppercase tracking-wider">System</span>
              </div>
              <PulseLine />
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div>
                  <div className="text-[9px] text-white/30">CPU</div>
                  <motion.div
                    className="text-xs font-bold text-cyan-400"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    24%
                  </motion.div>
                </div>
                <div>
                  <div className="text-[9px] text-white/30">Memory</div>
                  <motion.div
                    className="text-xs font-bold text-cyan-400"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
                  >
                    1.2GB
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Panel 4 - AI */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '0px' }}
            transition={{ delay: 1.4, duration: 0.6, ease: 'easeOut' }}
            className="absolute bottom-[22%] right-[-2%] z-20 pointer-events-auto"
          >
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 1.5 }}
              className="w-40 rounded-xl border border-emerald-500/20 bg-[#0a1628]/80 backdrop-blur-xl p-4 shadow-[0_0_30px_rgba(16,185,129,0.12)] cursor-default transition-transform duration-200 hover:scale-105"
            >
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider">AI Model</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10">
                  <svg viewBox="0 0 36 36" className="w-10 h-10 -rotate-90" style={{ overflow: 'visible' }}>
                    <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                    <motion.circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="url(#aiGrad)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="94.2"
                      initial={{ strokeDashoffset: 94.2 }}
                      animate={{ strokeDashoffset: 94.2 * 0.05 }}
                      transition={{ delay: 1.3, duration: 1.2, ease: 'easeOut' }}
                    />
                    <defs>
                      <linearGradient id="aiGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#34d399" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-emerald-400">
                    95%
                  </span>
                </div>
                <div>
                  <div className="text-[9px] text-white/30">Accuracy</div>
                  <div className="text-xs font-bold text-emerald-400">Production</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Connecting lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            viewBox="0 0 600 600"
            style={{ overflow: 'visible' }}
          >
            <motion.line
              x1="120"
              y1="100"
              x2="300"
              y2="300"
              stroke="rgba(59,130,246,0.12)"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 0.8 }}
            />
            <motion.line
              x1="480"
              y1="120"
              x2="300"
              y2="300"
              stroke="rgba(139,92,246,0.12)"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 0.8 }}
            />
            <motion.line
              x1="110"
              y1="480"
              x2="300"
              y2="300"
              stroke="rgba(6,182,212,0.12)"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.4, duration: 0.8 }}
            />
            <motion.line
              x1="490"
              y1="460"
              x2="300"
              y2="300"
              stroke="rgba(16,185,129,0.12)"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.6, duration: 0.8 }}
            />
          </svg>
        </>
      )}
    </div>
  );
}