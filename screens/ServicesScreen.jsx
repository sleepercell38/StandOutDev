'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Palette, Code2, Smartphone, Brain, Cloud, Zap, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import AnimatedBackground from '@/components/AnimatedBackground';
import SectionHeading from '@/components/SectionHeading';

const services = [
  {
    icon: Palette,
    title: 'UI / UX Design',
    desc: 'From research to pixel-perfect design systems, we craft interfaces users love and businesses grow with.',
    items: ['User Research & Strategy', 'Wireframing & Prototyping', 'Design Systems', 'Motion & Interaction Design'],
    tools: ['Figma', 'Framer', 'Adobe XD'],
  },
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Modern web apps built with Next.js, React, and Node. Fast, SEO-friendly, and infinitely scalable.',
    items: ['SaaS Platforms', 'Marketing Websites', 'E-commerce', 'Custom Dashboards'],
    tools: ['Next.js', 'React', 'Node.js', 'Tailwind'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Native-quality iOS and Android apps using React Native and Flutter. Ship faster, delight users.',
    items: ['iOS & Android Apps', 'Cross-Platform Development', 'App Store Optimization', 'Backend Integration'],
    tools: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
  },
  {
    icon: Brain,
    title: 'AI Development',
    desc: 'LLM-powered features, autonomous agents, RAG systems and computer vision — shipped to production.',
    items: ['LLM Integration', 'AI Agents & Copilots', 'RAG & Vector Search', 'Computer Vision'],
    tools: ['OpenAI', 'Claude', 'LangChain', 'Pinecone'],
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    desc: 'Production-grade infrastructure, CI/CD pipelines and observability. Sleep well at night.',
    items: ['AWS / GCP / Azure', 'Kubernetes', 'CI/CD Pipelines', 'Monitoring & Alerts'],
    tools: ['Docker', 'K8s', 'Terraform', 'GitHub Actions'],
  },
  {
    icon: Zap,
    title: 'Automation & Integrations',
    desc: 'Workflow automation, custom integrations and internal tools that free your team from repetitive work.',
    items: ['Workflow Automation', 'API Integrations', 'Internal Tools', 'Data Pipelines'],
    tools: ['n8n', 'Zapier', 'Retool', 'Python'],
  },
];

export default function ServicesScreen() {
  return (
    <div>
      <section className="relative pt-40 pb-16">
        <AnimatedBackground />
        <div className="container relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter"
          >
            Our <span className="gradient-text">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground"
          >
            End-to-end software solutions crafted to help your brand stand out and scale.
          </motion.p>
        </div>
      </section>

      <section className="container pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-3xl border border-border bg-card p-8 overflow-hidden hover:border-primary/50 transition-colors"
            >
              <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-colors" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <s.icon className="w-6 h-6" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.desc}</p>
                <div className="mt-6 grid grid-cols-2 gap-2">
                  {s.items.map((it) => (
                    <div key={it} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span>{it}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.tools.map((t) => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container pb-24">
        <div className="rounded-3xl border border-border bg-card p-10 md:p-16 text-center">
          <SectionHeading center eyebrow="Get started" title="Not sure which service fits?" subtitle="Book a free 30-min discovery call. We'll help you scope the right solution for your goals." />
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-semibold hover:scale-105 transition-transform">
            Book a Call <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
