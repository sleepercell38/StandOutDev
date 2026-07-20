'use client';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const partners = ['Agrova', 'Nexus', 'BioDrops', 'CropyDeals', 'Invasio', 'SatAgro', 'Rouge', 'CropGen'];

export default function TrustedBySection() {
  return (
    <motion.section
      className="relative border-t border-white/5 py-12 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#020810] via-[#07101f] to-[#020810]" />
      <div className="container relative mb-8">
        <motion.p
          className="text-center text-[10px] uppercase tracking-[0.35em] text-white/25"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Trusted by Innovative Companies
        </motion.p>
      </div>
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#020810] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#020810] to-transparent z-10 pointer-events-none" />
        <div className="flex gap-14 animate-marquee whitespace-nowrap">
          {[...partners, ...partners, ...partners].map((p, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3 text-white/15 hover:text-blue-400/60 transition-colors duration-500 font-bold text-sm uppercase tracking-[0.2em] cursor-default shrink-0"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-6 h-6 rounded-md border border-white/10 bg-white/5 flex items-center justify-center">
                <Sparkles className="w-3 h-3" />
              </div>
              {p}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}