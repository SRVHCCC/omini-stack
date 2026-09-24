import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Eye, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Privacy Policy & Data Protection"
        description="Learn how OmniStack protects your data, handles client confidentiality, and respects user privacy across all platforms and services."
        keywords="OmniStack privacy policy, data protection, confidentiality"
      />

      <main className="pt-36 sm:pt-40 lg:pt-44 pb-20 min-h-screen bg-white dark:bg-[#070B12] text-slate-900 dark:text-white transition-colors duration-300 relative overflow-hidden">
        
        {/* Subtle Ambient Emerald Backdrop Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-gradient-to-b from-[#009B72]/10 via-[#10B981]/5 to-transparent blur-3xl pointer-events-none -z-10" />

        {/* Breadcrumb Navigation */}
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mb-8 sm:mb-10">
          <nav className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#009B72] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-900 dark:text-white">Privacy Policy</span>
          </nav>
        </div>

        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[#009B72] mb-5">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1528] dark:text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Last updated: September 2026 | Compliant with Global Privacy Regulations
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            <section className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3">
                <Eye className="w-5 h-5 text-[#009B72]" /> 1. Information Collection & Usage
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                OmniStack Technologies operates on a principle of strict data minimization. When you interact with our website or submit project proposals, we collect only the necessary information:
              </p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400 pl-4 list-disc">
                <li>Contact identifiers (name, corporate email, phone/WhatsApp number).</li>
                <li>Project specification parameters, target budget, and feature descriptions.</li>
                <li>Aggregated telemetry data to monitor website performance and Core Web Vitals.</li>
              </ul>
            </section>

            <section className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3">
                <Lock className="w-5 h-5 text-[#009B72]" /> 2. Confidentiality & Security
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                All client proprietary architectures, database credentials, API secrets, and roadmap documents shared with OmniStack are treated under strict professional secrecy. We employ AES-256 encryption at rest and TLS 1.3 in transit for all client data streams.
              </p>
            </section>

            <section className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                3. Third-Party Integrations
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                When building automated systems (e.g. Meta Graph API, WhatsApp Business API, AWS, Vercel), client data is handled strictly in adherence with the respective third-party service provider privacy policies and developer agreements.
              </p>
            </section>

            <section className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                4. Data Protection Officer & Rights
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                You retain the right to request access, correction, or permanent deletion of any personal or corporate information held in our records. To exercise these rights, email <a href="mailto:contact@omnistack.dev" className="text-[#009B72] font-semibold underline">contact@omnistack.dev</a>.
              </p>
            </section>
          </div>

          </div>
        </div>
      </main>
    </>
  );
};

export default PrivacyPolicy;
