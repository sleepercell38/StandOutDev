'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Logo({ size = 40, showText = true }) {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <motion.div
        initial={{ rotate: -20, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        whileHover={{ rotate: 6, scale: 1.06 }}
        className="relative shrink-0"
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo.png"
          alt="StandoutDev Logo"
          width={size}
          height={size}
          priority
          className="object-contain drop-shadow-[0_0_12px_rgba(59,130,246,0.45)]"
        />
      </motion.div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-bold text-lg tracking-tight text-white">
            Standout
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Dev
            </span>
          </span>
          <span className="text-[9px] tracking-[0.2em] text-white/45 uppercase mt-0.5">
            We Build • You Stand Out
          </span>
        </div>
      )}
    </Link>
  );
}