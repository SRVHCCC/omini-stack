import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Zap, Users, Target, Rocket, ArrowRight, ShieldCheck, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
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
    <>
      <SEO
        title={`${service.title} — Digital Engineering`}
        description={service.detailedIntro || service.shortDesc}
        keywords={`${service.title}, OmniStack services, ${service.title} agency`}
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": service.title,
          "serviceType": service.title,
          "provider": {
            "@type": "Organization",
            "name": "OmniStack",
            "url": "https://omnistack.dev"
          },
          "description": service.detailedIntro,
          "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/InStock",
            "price": "Contact for quote"
          }
        }}
      />

      <main className="pt-36 sm:pt-40 lg:pt-44 pb-20 min-h-screen bg-white dark:bg-[#070B12] text-slate-900 dark:text-white transition-colors duration-300 relative overflow-hidden">
        
        {/* Subtle Ambient Emerald Backdrop Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-gradient-to-b from-[#009B72]/10 via-[#10B981]/5 to-transparent blur-3xl pointer-events-none -z-10" />

        {/* Breadcrumb Navigation */}
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mb-8 sm:mb-10">
          <nav className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#009B72] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/services" className="hover:text-[#009B72] transition-colors">Services</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-900 dark:text-white">{service.title}</span>
          </nav>
        </div>

        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-950/60 border border-[#A7F3D0] dark:border-emerald-800 text-[#065F46] dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
                {service.icon} Specialized Service
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1528] dark:text-white mb-6 leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed mb-8">
                {service.detailedIntro}
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] hover:from-[#058562] hover:to-[#059669] text-white font-bold text-base shadow-[0_10px_25px_-5px_rgba(0,155,114,0.4)] transition-all"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-base hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <span>View Case Studies</span>
                </Link>
              </div>
            </div>
            
            <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl h-[360px] sm:h-[440px]">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/90 dark:bg-[#0B1528]/90 backdrop-blur-md border border-slate-200/60 dark:border-slate-700/60 text-xs">
                <div className="font-bold text-[#009B72] mb-0.5">Key Performance Impact:</div>
                <div className="font-semibold text-slate-800 dark:text-slate-200">{service.keyBenefit}</div>
              </div>
            </div>

          </div>
        </section>

        {/* Deliverables & Features Grid */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* What We Provide */}
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center mb-6 text-[#009B72]">
                <Zap className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">What We Provide</h2>
              <div className="space-y-4">
                {service.whatWeProvide?.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#009B72] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Features */}
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center mb-6 text-[#009B72]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Technical Capabilities</h2>
              <div className="space-y-4">
                {service.features?.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#009B72] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Benefits & Ideal Use Cases */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Business Benefits</h3>
              <ul className="space-y-2.5">
                {service.benefits?.map((b, i) => (
                  <li key={i} className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#009B72] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Suitable For</h3>
              <ul className="space-y-2.5">
                {service.suitableFor?.map((s, i) => (
                  <li key={i} className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#009B72] shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Popular Use Cases</h3>
              <ul className="space-y-2.5">
                {service.useCases?.map((u, i) => (
                  <li key={i} className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#009B72] shrink-0" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </section>

        {/* Why Choose Us */}
        {service.whyChooseUs && (
          <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20 text-center">
            <div className="p-8 sm:p-10 rounded-3xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60">
              <h3 className="text-xl font-bold text-[#0B1528] dark:text-white mb-3">Why OmniStack for {service.title}?</h3>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {service.whyChooseUs}
              </p>
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto text-center">
          <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-[#009B72] to-[#10B981] text-white shadow-xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
              Ready to implement {service.title}?
            </h2>
            <p className="text-base text-emerald-50 mb-8 max-w-xl mx-auto">
              Schedule a strategic consultation to discuss requirements, architecture, and timeline.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0B1528] font-bold text-base hover:bg-slate-50 transition-all shadow-md"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
    </>
  );
};

export default ServiceDetail;