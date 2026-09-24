import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Zap, Users, Target, Rocket } from 'lucide-react';
import { servicesData } from '../data/servicesData';

const ServiceDetail = () => {
  const { id } = useParams();
  const service = servicesData.find(s => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <main className="pt-28 pb-24 min-h-screen bg-white dark:bg-[#050505] font-sans selection:bg-orange-500/30 dark:selection:bg-orange-500/30 transition-colors duration-500 overflow-hidden relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[0%] left-[10%] w-[500px] h-[500px] bg-orange-400/10 dark:bg-orange-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[120px] animate-blob"></div>
      </div>

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 relative z-10">
        <Link to="/services" className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-500 dark:text-gray-400 dark:hover:text-white transition-colors text-sm font-bold uppercase tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to all services
        </Link>
      </div>

      {/* --- HERO SECTION --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-orange-200 dark:border-white/10 bg-orange-50 dark:bg-white/5 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-wide uppercase shadow-sm dark:shadow-none transition-colors duration-300">
              {service.icon} Premium Service
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-6 leading-tight transition-colors duration-300">
              {service.title}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 font-medium leading-relaxed mb-8 transition-colors duration-300">
              {service.detailedIntro}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                Get Started
              </Link>
            </div>
          </div>
          
          <div className="animate-fade-up opacity-0 relative rounded-3xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl h-[400px] lg:h-[500px] transition-colors duration-300" style={{ animationDelay: '0.2s' }}>
             <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay z-10 transition-colors duration-300"></div>
             <img src={service.image} alt={service.title} className="w-full h-full object-cover filter contrast-110" />
          </div>
        </div>
      </section>

      {/* --- WHAT WE PROVIDE & FEATURES --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* What we provide */}
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-8 flex items-center gap-3 transition-colors duration-300">
              <Zap className="text-orange-500 transition-colors duration-300" /> What We Provide
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.whatWeProvide.map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a] hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-all shadow-sm dark:shadow-none hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-gray-900 dark:text-gray-200 font-bold transition-colors duration-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-8 flex items-center gap-3 transition-colors duration-300">
              <Target className="text-rose-500 transition-colors duration-300" /> Key Features
            </h3>
            <ul className="space-y-4">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-none transition-all hover:border-rose-500/50 hover:-translate-y-1 hover:shadow-lg">
                  <CheckCircle2 className="w-6 h-6 text-rose-500 shrink-0 transition-colors duration-300" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium transition-colors duration-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --- BENEFITS & HOW IT WORKS --- */}
      <section className="bg-gray-50 dark:bg-[#0a0a0a] border-y border-gray-200 dark:border-white/5 py-24 mb-24 transition-colors duration-300 relative z-10">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Benefits */}
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.5s' }}>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-8 transition-colors duration-300">Business Benefits</h3>
            <div className="space-y-6">
              {service.benefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 flex items-center justify-center shrink-0 transition-colors duration-300 shadow-sm">
                    <span className="text-violet-600 dark:text-violet-400 font-black transition-colors duration-300">{idx + 1}</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-lg text-gray-800 dark:text-gray-300 font-bold transition-colors duration-300">{benefit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How it Works */}
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.6s' }}>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-8 transition-colors duration-300">How It Works</h3>
            <div className="relative border-l-2 border-gray-200 dark:border-white/10 ml-6 space-y-10 transition-colors duration-300">
              {service.howItWorks.map((step, idx) => (
                <div key={idx} className="relative pl-8">
                  <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-[#050505] border-4 border-orange-500 transition-colors duration-300 shadow-[0_0_10px_rgba(249,115,22,0.5)]">
                  </div>
                  <h4 className="text-xl font-black text-gray-900 dark:text-white transition-colors duration-300">Step {idx + 1}</h4>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 font-medium transition-colors duration-300">{step}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* --- SUITABLE FOR & WHY CHOOSE US --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24 relative z-10">
        <div className="animate-fade-up opacity-0 text-center max-w-3xl mx-auto mb-16" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300">Why Choose OmniStack?</h2>
          <p className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500 font-bold italic transition-colors duration-300">"{service.whyChooseUs}"</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="animate-fade-up opacity-0 p-10 rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a] shadow-xl dark:shadow-none transition-colors duration-300 hover:border-violet-500/50 hover:shadow-violet-500/10 hover:-translate-y-1" style={{ animationDelay: '0.5s' }}>
            <h4 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-3 transition-colors duration-300">
              <Users className="text-violet-500" /> Perfect For
            </h4>
            <div className="flex flex-wrap gap-3">
              {service.suitableFor.map((item, idx) => (
                <span key={idx} className="px-5 py-2.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/5 text-gray-900 dark:text-white text-sm font-bold transition-colors duration-300 shadow-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-fade-up opacity-0 p-10 rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a] shadow-xl dark:shadow-none transition-colors duration-300 hover:border-orange-500/50 hover:shadow-orange-500/10 hover:-translate-y-1" style={{ animationDelay: '0.6s' }}>
            <h4 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-3 transition-colors duration-300">
              <Rocket className="text-orange-500" /> Common Use Cases
            </h4>
            <ul className="space-y-4">
              {service.useCases.map((useCase, idx) => (
                <li key={idx} className="text-gray-700 dark:text-gray-300 font-medium flex items-center gap-3 transition-colors duration-300">
                  <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_5px_rgba(249,115,22,0.8)]"></span> {useCase}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --- BOTTOM CTA --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-up opacity-0 p-12 rounded-[3rem] bg-gradient-to-br from-orange-500/10 to-rose-500/10 dark:from-orange-500/20 dark:to-rose-500/20 border border-orange-200 dark:border-orange-500/30" style={{ animationDelay: '0.7s' }}>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300">Let's build your {service.title}</h2>
          <p className="text-gray-700 dark:text-gray-300 text-lg font-medium mb-8 transition-colors duration-300">Discuss your project requirements with our technical team today.</p>
          <Link to="/contact" className="inline-flex px-10 py-5 rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-950 font-black text-lg hover:scale-105 transition-all shadow-[0_0_30px_rgba(249,115,22,0.3)]">
            Talk to Us Now
          </Link>
        </div>
      </section>

    </main>
  );
};

export default ServiceDetail;