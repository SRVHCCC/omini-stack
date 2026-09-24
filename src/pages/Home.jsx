import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Play, Code2, Bot, Layers, Smartphone, Sparkles,
  Rocket, Users, Calendar, Star, CheckCircle2, ChevronRight,
  TrendingUp, Shield, Cpu, ExternalLink, Zap
} from 'lucide-react';
import SEO from '../components/SEO';
import { projectsData } from '../data/projectsData';

const Home = () => {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Trust Bar Metrics matching reference
  const metrics = [
    {
      icon: <Rocket className="w-5 h-5 text-[#009B72] dark:text-[#10B981]" />,
      value: '50+',
      label: 'Projects Delivered',
    },
    {
      icon: <Users className="w-5 h-5 text-[#009B72] dark:text-[#10B981]" />,
      value: '30+',
      label: 'Happy Clients',
    },
    {
      icon: <Calendar className="w-5 h-5 text-[#009B72] dark:text-[#10B981]" />,
      value: '4+',
      label: 'Years Experience',
    },
    {
      icon: <Star className="w-5 h-5 text-[#009B72] dark:text-[#10B981]" />,
      value: '100%',
      label: 'Client Satisfaction',
    },
  ];

  // Core Services
  const coreServices = [
    {
      id: 'website-development',
      title: 'Web Applications',
      tagline: 'Modern, Scalable & High-Performing',
      icon: <Layers className="w-6 h-6 text-[#009B72]" />,
      description: 'Full-stack enterprise web platforms, custom dashboards, and high-conversion SaaS applications engineered with modern react stacks and resilient backends.',
      points: ['Full-Stack SaaS Architecture', 'High-Speed React/Next.js Frontends', 'API-First Scalable Databases'],
    },
    {
      id: 'whatsapp-automation',
      title: 'AI Automation',
      tagline: 'Turn Ideas into Intelligent Solutions',
      icon: <Cpu className="w-6 h-6 text-[#009B72]" />,
      description: 'Intelligent AI agents, automated customer workflows, and Meta Graph API integrations (WhatsApp & Instagram) that eliminate manual overhead.',
      points: ['Autonomous AI Chatbots', 'Meta Graph API Automation', 'Zero-Downtime Webhooks'],
    },
    {
      id: 'custom-software',
      title: 'Custom Software',
      tagline: 'Tailored for Your Business Goals',
      icon: <Code2 className="w-6 h-6 text-[#009B72]" />,
      description: 'Bespoke enterprise tools, CRM dashboards, and cloud integrations built from scratch to match your exact operational requirements.',
      points: ['Custom Workflow Automation', 'Secure Role-Based Portals', 'Legacy System Modernization'],
    },
    {
      id: 'mobile-app-development',
      title: 'Product Development',
      tagline: 'From Concept to Market-Ready',
      icon: <Smartphone className="w-6 h-6 text-[#009B72]" />,
      description: 'Native and cross-platform mobile apps with frictionless UX, rapid onboarding, and real-time backend synchronization.',
      points: ['iOS & Android Applications', 'Offline-First Data Storage', 'High-Retention UX Design'],
    },
  ];

  return (
    <>
      <SEO
        title="OmniStack — Build Faster. Scale Smarter."
        description="We engineer high-performance web applications, custom software, and intelligent AI automations that transform ambitious ideas into market-leading products."
        keywords="OmniStack, custom software, AI automation, web applications, SaaS development, React, digital engineering studio"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "OmniStack",
          "url": "https://omnistack.dev"
        }}
      />

      <main className="min-h-screen bg-white dark:bg-[#070B12] text-slate-900 dark:text-white transition-colors duration-300 overflow-x-hidden">

        {/* ========================================================= */}
        {/* HERO SECTION - Faithfully styled according to reference */}
        {/* ========================================================= */}
        <section className="relative pt-24 sm:pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden">

          {/* Subtle Ambient Emerald Backdrop Glow */}
          <div className="absolute top-1/4 right-[12%] w-[480px] h-[480px] bg-gradient-to-tr from-[#009B72]/15 to-[#10B981]/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute top-1/3 left-0 w-80 h-80 bg-slate-100/50 dark:bg-emerald-950/20 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">

              {/* LEFT COLUMN: Headline, Pill, Subtitle & Buttons */}
              <div className="lg:col-span-6 xl:col-span-6 z-10 flex flex-col items-start justify-center text-left">

                {/* Pill Badge: Green dot + Innovating the Digital Frontier */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-800/50 mb-5 sm:mb-6 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#065F46] dark:text-emerald-300">
                    Innovating the Digital Frontier
                  </span>
                </div>

                {/* Primary Hero Headline matching reference */}
                <h1 className="text-[2.65rem] xs:text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08] text-[#0B1528] dark:text-white mb-5 sm:mb-6">
                  Build{' '}
                  <span className="text-[#009B72] dark:text-[#10B981]">
                    Faster.
                  </span>
                  <br />
                  Scale{' '}
                  <span className="text-[#009B72] dark:text-[#10B981]">
                    Smarter.
                  </span>
                </h1>

                {/* Subheadline matching reference */}
                <p className="text-sm sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-xl mb-7 sm:mb-8 leading-relaxed font-normal">
                  We engineer high-performance web applications, custom software, and intelligent{' '}
                  <strong className="font-semibold text-slate-900 dark:text-white">AI automations</strong>{' '}
                  that transform ambitious ideas into market-leading products.
                </p>

                {/* Action Buttons matching reference */}
                <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3 sm:gap-5">
                  {/* Primary CTA: "Start Your Project ->" */}
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] hover:from-[#058562] hover:to-[#059669] text-white font-bold text-sm sm:text-base tracking-wide shadow-[0_10px_25px_-5px_rgba(0,155,114,0.45)] hover:shadow-[0_14px_32px_-5px_rgba(0,155,114,0.6)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 group text-center"
                  >
                    <span>Start Your Project</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1 shrink-0" />
                  </Link>

                  {/* Secondary CTA: "View Our Work" with Play Icon */}
                  <Link
                    to="/work"
                    className="inline-flex items-center justify-center gap-3 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-bold text-sm sm:text-base border border-slate-200 dark:border-slate-700/80 shadow-2xs hover:shadow-xs transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 group text-center"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#0B1528] dark:bg-white text-white dark:text-[#0B1528] flex items-center justify-center transition-transform group-hover:scale-110 shrink-0">
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </span>
                    <span>View Our Work</span>
                  </Link>
                </div>

              </div>

              {/* RIGHT COLUMN: Realistic Laptop Scene with Soft Emerald Disc Halo */}
              <div className="lg:col-span-6 xl:col-span-6 relative mt-4 lg:mt-0 flex items-center justify-center overflow-hidden">
                <div className="relative w-full max-w-lg lg:max-w-none">

                  {/* Distinctive Emerald Circular Backdrop Disc matching reference */}
                  <div className="absolute -top-10 -right-6 sm:-right-8 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-[#10B981]/20 dark:bg-[#10B981]/15 filter blur-xs -z-10 pointer-events-none" />

                  {/* Laptop Scene Container */}
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl dark:shadow-slate-950/80 border border-slate-200/60 dark:border-slate-800/80">
                    <img
                      src="/images/hero-laptop.webp"
                      alt="OmniStack Cloud Software Platform dashboard running on modern laptop workspace"
                      width="565"
                      height="385"
                      fetchPriority="high"
                      className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-500"
                    />
                  </div>

                </div>
              </div>

            </div>

            {/* TRUST BAR / STATS METRICS (Inline below hero matching reference) */}
            <div className="mt-12 sm:mt-20 lg:mt-24 pt-8 sm:pt-10 border-t border-slate-200/80 dark:border-slate-800/80">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
                {metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 sm:gap-4 py-2 sm:py-0"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#ECFDF5] dark:bg-emerald-950/40 border border-[#A7F3D0]/60 dark:border-emerald-800/40 flex items-center justify-center shrink-0 shadow-2xs">
                      {React.cloneElement(m.icon, { className: "w-4 h-4 sm:w-5 sm:h-5 text-[#009B72] dark:text-[#10B981]" })}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xl sm:text-3xl font-extrabold text-[#0B1528] dark:text-white tracking-tight truncate">
                        {m.value}
                      </div>
                      <div className="text-[11px] sm:text-sm font-semibold text-slate-500 dark:text-slate-400 truncate">
                        {m.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* CORE CAPABILITIES & SERVICES SHOWCASE */}
        {/* ========================================================= */}
        <section className="py-16 sm:py-24 lg:py-28 bg-slate-50/50 dark:bg-[#060A10]/50 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">

            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-[#009B72] dark:text-[#10B981] mb-3">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                Comprehensive Capabilities
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                Engineered for Performance. <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B72] to-[#10B981]">
                  Architected for Scale.
                </span>
              </h2>
              <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-400 px-2 sm:px-0">
                From bespoke SaaS platforms to automated WhatsApp enterprise funnels, we provide end-to-end digital engineering.
              </p>
            </div>

            {/* Services Grid (4 Cards matching the 4 floating cards in hero) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {coreServices.map((svc) => (
                <div
                  key={svc.id}
                  className="group relative p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 hover:border-[#009B72]/50 dark:hover:border-[#10B981]/50 shadow-xs hover:shadow-xl dark:hover:shadow-emerald-950/20 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  <div>
                    {/* Icon container */}
                    <div className="w-12 h-12 rounded-xl bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0]/70 dark:border-emerald-800/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      {svc.icon}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#009B72] dark:text-[#10B981] mb-1">
                      {svc.tagline}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {svc.description}
                    </p>

                    {/* Bullet Points */}
                    <ul className="space-y-2 mb-6">
                      {svc.points.map((pt, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#009B72] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/services/${svc.id}`}
                    className="inline-flex items-center text-sm font-bold text-[#009B72] dark:text-[#10B981] group-hover:gap-2 transition-all mt-2"
                  >
                    <span>Explore Capability</span>
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1 shrink-0" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-[#009B72] dark:hover:text-[#10B981] transition-colors"
              >
                <span>View all 8 specialized service offerings</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* FEATURED CASE STUDIES / PORTFOLIO SECTION */}
        {/* ========================================================= */}
        <section className="py-16 sm:py-24 lg:py-28 bg-white dark:bg-[#070B12]">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">

            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-[#009B72] dark:text-[#10B981] mb-3">
                  Proven Track Record
                </div>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Selected Work & <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B72] to-[#10B981]">
                    Client Case Studies
                  </span>
                </h2>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-sm hover:bg-[#009B72] hover:text-white dark:hover:bg-[#009B72] transition-colors self-start md:self-auto"
              >
                <span>Browse Full Portfolio</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            {/* Case Studies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {projectsData.slice(0, 4).map((project) => (
                <div
                  key={project.id}
                  className="group rounded-3xl bg-slate-50/70 dark:bg-[#0B1528]/70 border border-slate-200/80 dark:border-slate-800 overflow-hidden hover:border-[#009B72]/40 transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
                >
                  <div className="p-6 sm:p-8">
                    {/* Category & Tags */}
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] dark:bg-emerald-950/70 text-[#065F46] dark:text-emerald-300 text-xs font-bold">
                        {project.category}
                      </span>
                      {project.tags.slice(0, 2).map((t, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-full bg-slate-200/60 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-medium">
                          {t}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white mb-3 group-hover:text-[#009B72] transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3">
                      {project.shortDescription}
                    </p>

                    {/* Preview Image with WebP support */}
                    <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/60 aspect-video bg-slate-200 dark:bg-slate-800">
                      <img
                        src={project.heroImage}
                        alt={`${project.name} - OmniStack Case Study`}
                        loading="lazy"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 py-4 bg-white/60 dark:bg-[#0B1528] border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between">
                    <Link
                      to={`/work/${project.id}`}
                      className="text-sm font-bold text-[#009B72] dark:text-[#10B981] inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      <span>Read Full Case Study</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </Link>
                    {project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* PROVEN METHODOLOGY (Step-by-step) */}
        {/* ========================================================= */}
        <section className="py-16 sm:py-24 lg:py-28 bg-slate-50/60 dark:bg-[#060A10]/60 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-[#009B72] dark:text-[#10B981] mb-3">
                  Engineering Process
                </div>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
                  How We Turn Complex Ideas Into <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B72] to-[#10B981]">
                    Flawless Reality
                  </span>
                </h2>
                <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  We don’t cut corners or rely on cookie-cutter templates. Every project follows a disciplined engineering pipeline designed for transparency, agility, and uncompromising quality.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0B1528] dark:bg-white text-white dark:text-[#0B1528] font-bold text-sm hover:bg-[#009B72] dark:hover:bg-[#10B981] dark:hover:text-white transition-colors"
                >
                  <span>Meet Our Engineering Team</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {[
                  {
                    step: '01',
                    title: 'Discovery & Architecture',
                    desc: 'We define the technical blueprint, system scope, database models, and target performance metrics before writing a single line of code.',
                  },
                  {
                    step: '02',
                    title: 'Precision UI/UX & Prototyping',
                    desc: 'Clean, modern, human-centric design tokens and high-fidelity prototypes that streamline user journeys and maximize retention.',
                  },
                  {
                    step: '03',
                    title: 'Agile Sprint Engineering',
                    desc: 'Modular, clean code built in rapid weekly milestones with continuous testing, automated CI/CD pipelines, and client demonstrations.',
                  },
                  {
                    step: '04',
                    title: 'Production Launch & Optimization',
                    desc: 'Rigorous security checks, Core Web Vitals optimization, cloud deployment, and 24/7 telemetry monitoring.',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 shadow-2xs hover:-translate-y-1 transition-transform"
                  >
                    <div className="text-xl sm:text-2xl font-black text-[#009B72] dark:text-[#10B981] font-mono shrink-0 pt-0.5">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* FINAL CONVERSION CALLOUT */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-gradient-to-b from-white to-slate-50 dark:from-[#070B12] dark:to-[#0B1528]">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#ECFDF5] dark:bg-emerald-950/60 border border-[#A7F3D0] dark:border-emerald-800 flex items-center justify-center mx-auto mb-8 shadow-sm">
                <Zap className="w-8 h-8 text-[#009B72] dark:text-[#10B981]" />
              </div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0B1528] dark:text-white tracking-tight mb-6">
                Ready to build something <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B72] to-[#10B981]">
                  extraordinary?
                </span>
              </h2>
              <p className="text-sm sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed px-4 sm:px-0">
                Book a strategic consultation with our technical leads. We’ll review your architecture, discuss your roadmap, and provide an actionable proposal.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] hover:from-[#058562] hover:to-[#059669] text-white font-bold text-base shadow-[0_12px_28px_-6px_rgba(0,155,114,0.5)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 group"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 shrink-0" />
                </Link>
                <Link
                  to="/work"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-base border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Explore Case Studies
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
};

export default Home;