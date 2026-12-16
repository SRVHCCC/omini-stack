import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Smartphone, Server, TrendingUp, ExternalLink, Sparkles, CheckCircle2, Shield, Zap, ArrowRight, Code2 } from 'lucide-react';
import SEO from '../components/SEO';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const team = [
    {
      name: "Himanshu Chaurasiya",
      role: "Full-Stack Dev & Automation Lead",
      initials: "HC",
      icon: <Bot className="w-5 h-5 text-[#009B72]" />,
      linkedin: "https://www.linkedin.com/in/himanshu-chaurasiya-b87432288/",
      responsibilities: [
        "MERN Stack & Full-Stack Architecture",
        "Meta Graph API & WhatsApp Automations",
        "AI Agents & Chatbot Integrations",
        "High-Concurrency Microservices"
      ]
    },
    {
      name: "Ankit Jatav",
      role: "App Developer & UI/UX Expert",
      initials: "AJ",
      icon: <Smartphone className="w-5 h-5 text-[#009B72]" />,
      linkedin: "https://www.linkedin.com/in/ankit-j-48b9b8257/",
      responsibilities: [
        "Cross-Platform Mobile Engineering",
        "Design Systems & Token Architecture",
        "Clean, Fluid Micro-Interactions",
        "User Journey & Conversion Optimization"
      ]
    },
    {
      name: "Ankesh Deharia",
      role: "Backend & Server Architecture Lead",
      initials: "AD",
      icon: <Server className="w-5 h-5 text-[#009B72]" />,
      linkedin: "https://www.linkedin.com/",
      responsibilities: [
        "Distributed Database Systems",
        "Cloud Deployment & Zero Downtime",
        "Security, Rate Limiting & Auth",
        "High-Throughput API Gateways"
      ]
    },
    {
      name: "Gaurav Malviy",
      role: "Digital Marketing & Growth Lead",
      initials: "GM",
      icon: <TrendingUp className="w-5 h-5 text-[#009B72]" />,
      linkedin: "https://www.linkedin.com/in/gaurav-malviya-a60445230/",
      responsibilities: [
        "Technical SEO & Core Web Vitals",
        "High-Conversion Lead Funnels",
        "Performance Paid Acquisition",
        "Data-Driven Growth Analytics"
      ]
    }
  ];

  const values = [
    {
      title: "Engineering First",
      desc: "We write clean, testable, maintainable code. No fragile shortcuts, unverified templates, or technical debt.",
      icon: <Code2 className="w-5 h-5 text-[#009B72]" />
    },
    {
      title: "Velocity with Precision",
      desc: "Weekly sprints with live demonstrations so you see tangible progress every 7 days without ambiguity.",
      icon: <Zap className="w-5 h-5 text-[#009B72]" />
    },
    {
      title: "Architected for Scale",
      desc: "From Day 1, we design databases, state systems, and server pipelines to effortlessly handle 100x traffic spikes.",
      icon: <Server className="w-5 h-5 text-[#009B72]" />
    },
    {
      title: "Full Client IP Ownership",
      desc: "Complete source code, documentation, and cloud environment credentials belong to you upon deployment.",
      icon: <Shield className="w-5 h-5 text-[#009B72]" />
    }
  ];

  return (
    <>
      <SEO
        title="About Hiritech — Engineering Leads & Philosophy"
        description="Learn about Hiritech's engineering-first philosophy, leadership team, and track record in delivering high-performance digital products."
        keywords="About Hiritech, engineering team, software company, full-stack developers"
        schema={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About Hiritech",
          "url": "https://hiritech.dev/about",
          "description": "The engineering team and philosophy behind Hiritech."
        }}
      />

      <main className="pt-36 sm:pt-40 lg:pt-44 pb-20 min-h-screen bg-white dark:bg-[#070B12] text-slate-900 dark:text-white transition-colors duration-300 relative overflow-hidden">
        
        {/* Subtle Ambient Emerald Backdrop Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-gradient-to-b from-[#009B72]/10 via-[#10B981]/5 to-transparent blur-3xl pointer-events-none -z-10" />

        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-16 sm:mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-800/50 text-[#065F46] dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <Sparkles className="w-4 h-4 text-[#009B72]" /> Engineering Excellence
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1528] dark:text-white mb-6 leading-[1.12]">
            The Minds Behind <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B72] to-[#10B981]">
              Hiritech
            </span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            We are a disciplined engineering studio combining senior full-stack craftsmanship, automated systems, and modern product design to build platforms that win.
          </p>
        </section>

        {/* Core Values Section */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div 
                key={i}
                className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200/80 dark:border-slate-800 shadow-2xs hover:-translate-y-1 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0]/60 dark:border-emerald-800/60 flex items-center justify-center mb-5">
                  {v.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{v.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership Team Grid */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1528] dark:text-white mb-4">
              Core Technical Leadership
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Experienced architects and domain specialists personally overseeing every client deliverable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {team.map((member, index) => (
              <div
                key={index}
                className="group rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0B1528] overflow-hidden hover:border-[#009B72]/50 shadow-xs hover:shadow-xl dark:hover:shadow-emerald-950/20 transition-all duration-300 p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#009B72] to-[#10B981] text-white flex items-center justify-center font-extrabold text-xl shadow-md shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#009B72] transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#009B72] dark:text-[#10B981]">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Focus Areas & Expertise:
                  </div>
                  <ul className="space-y-2.5 mb-8">
                    {member.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-[#009B72] shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Hiritech Engineering</span>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#009B72] hover:text-[#047857] transition-colors"
                  >
                    <span>Connect on LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto text-center">
          <div className="p-10 sm:p-14 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1528] dark:text-white mb-4">
              Want to Build With Our Team?
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
              Tell us about your requirements and let our senior leads architect the solution.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] text-white font-bold text-base shadow-md hover:shadow-lg transition-all"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
    </>
  );
};

export default About;