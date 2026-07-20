'use client';
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import TrustedBySection from '@/components/sections/TrustedBySection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  useEffect(() => {
    // Prevent any hydration issues
    if (typeof window !== 'undefined') {
      document.documentElement.style.scrollBehavior = 'smooth';
    }
  }, []);

  return (
    <div className="bg-[#020810] text-white min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TrustedBySection />
      <ServicesSection />
      <ProjectsSection />
      <WhyUsSection />
      <CTASection />
    </div>
  );
}