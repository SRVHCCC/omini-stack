import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Scale, FileText, CheckCircle2, ChevronRight, Shield } from 'lucide-react';
import SEO from '../components/SEO';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Terms of Service & Engagement"
        description="Review OmniStack's Terms of Service governing project delivery, IP ownership, confidentiality, and platform usage."
        keywords="OmniStack terms of service, legal terms, software agreement"
      />

      <main className="pt-36 sm:pt-40 lg:pt-44 pb-20 min-h-screen bg-white dark:bg-[#070B12] text-slate-900 dark:text-white transition-colors duration-300 relative overflow-hidden">
        
        {/* Subtle Ambient Emerald Backdrop Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-gradient-to-b from-[#009B72]/10 via-[#10B981]/5 to-transparent blur-3xl pointer-events-none -z-10" />

        {/* Breadcrumb Navigation */}
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mb-8 sm:mb-10">
          <nav className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#009B72] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-900 dark:text-white">Terms of Service</span>
          </nav>
        </div>

        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[#009B72] mb-5">
              <Scale className="w-7 h-7" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1528] dark:text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Effective Date: September 2026 | Version 2.4
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            <section className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#009B72]" /> 1. Scope of Engagement
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                OmniStack Technologies ("OmniStack", "we", "us") provides bespoke software development, SaaS engineering, artificial intelligence workflow automation, and digital advisory services. By contracting our services or utilizing our web properties, you agree to comply with these Terms of Service.
              </p>
            </section>

            <section className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#009B72]" /> 2. Intellectual Property & Code Ownership
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Unless otherwise explicitly agreed upon in a customized Master Services Agreement (MSA), client intellectual property policy is governed as follows:
              </p>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#009B72] shrink-0 mt-0.5" />
                  <span><strong>Custom Deliverables:</strong> Full intellectual property rights to custom-developed code, database schemas, and UX assets transfer to the client upon final milestone invoice settlement.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#009B72] shrink-0 mt-0.5" />
                  <span><strong>Proprietary Platforms:</strong> In-house platforms (e.g. Cinfy) are provided on a software-as-a-service licensing tier with strict non-exclusive usage rights.</span>
                </li>
              </ul>
            </section>

            <section className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                3. Warranties & Service Level Standards
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                We warrant that all code authored by OmniStack adheres to modern security standards, passes agreed-upon unit tests, and operates without critical defects at the time of formal deployment. We provide a standard 30-day bug warranty period post-deployment.
              </p>
            </section>

            <section className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                4. Contact Information
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                If you have legal inquiries or require an executed MSA/NDA, please reach out to our legal department directly at <a href="mailto:contact@omnistack.dev" className="text-[#009B72] font-semibold underline">contact@omnistack.dev</a>.
              </p>
            </section>
          </div>

          </div>
        </div>
      </main>
    </>
  );
};

export default Terms;
