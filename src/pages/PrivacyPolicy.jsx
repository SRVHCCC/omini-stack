import React from 'react';
import { Shield, Lock, FileText, CheckCircle2 } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <main className="pt-32 pb-24 min-h-screen bg-white dark:bg-[#050505] font-sans selection:bg-orange-500/30 dark:selection:bg-orange-500/30 transition-colors duration-500 relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-rose-400/10 dark:bg-rose-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[120px] animate-blob"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 text-orange-500 mb-6 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
            <Lock className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight mb-6 transition-colors duration-300">
            Privacy Policy
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-12 animate-fade-up opacity-0" style={{ animationDelay: '0.2s' }}>
          
          <section className="p-8 md:p-12 rounded-[2.5rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none transition-colors duration-300 hover:border-orange-500/50">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-3">
              <Shield className="w-6 h-6 text-orange-500" /> Introduction
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium mb-4">
              At OmniStack, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
              Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
            </p>
          </section>

          <section className="p-8 md:p-12 rounded-[2.5rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none transition-colors duration-300 hover:border-orange-500/50">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">
              Information We Collect
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-rose-500 shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-200 mb-2">Personal Data</h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">Personally identifiable information, such as your name, shipping address, email address, and telephone number, and demographic information that you voluntarily give to us when you register or contact us.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-rose-500 shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-200 mb-2">Derivative Data</h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">Information our servers automatically collect when you access the site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the site.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="p-8 md:p-12 rounded-[2.5rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none transition-colors duration-300 hover:border-orange-500/50">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">
              Use of Your Information
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium mb-6">
              Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-600 dark:text-gray-400 font-medium marker:text-orange-500">
              <li>Create and manage your account.</li>
              <li>Deliver targeted advertising, coupons, newsletters, and other information regarding promotions.</li>
              <li>Email you regarding your account or order.</li>
              <li>Fulfill and manage purchases, orders, payments, and other transactions related to the site.</li>
              <li>Improve the efficiency and operation of the site.</li>
            </ul>
          </section>

          <section className="p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-orange-500/10 to-rose-500/10 dark:from-orange-500/20 dark:to-rose-500/20 border border-orange-200 dark:border-orange-500/30 text-center transition-colors duration-300">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-4">
              Contact Us About Privacy
            </h2>
            <p className="text-gray-700 dark:text-gray-300 font-medium mb-6">
              If you have questions or comments about this Privacy Policy, please contact us at:
            </p>
            <a href="mailto:privacy@omnistack.com" className="inline-flex font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500 text-xl hover:opacity-80 transition-opacity">
              privacy@omnistack.com
            </a>
          </section>

        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
