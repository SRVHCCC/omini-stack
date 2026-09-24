import React from 'react';
import { Scale, FileText, CheckCircle2 } from 'lucide-react';

const Terms = () => {
  return (
    <main className="pt-32 pb-24 min-h-screen bg-white dark:bg-[#050505] font-sans selection:bg-orange-500/30 dark:selection:bg-orange-500/30 transition-colors duration-500 relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-violet-400/10 dark:bg-violet-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[120px] animate-blob"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 text-orange-500 mb-6 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
            <Scale className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight mb-6 transition-colors duration-300">
            Terms & Conditions
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-12 animate-fade-up opacity-0" style={{ animationDelay: '0.2s' }}>
          
          <section className="p-8 md:p-12 rounded-[2.5rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none transition-colors duration-300 hover:border-orange-500/50">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-3">
              <FileText className="w-6 h-6 text-orange-500" /> 1. Agreement to Terms
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium mb-4">
              By accessing our website and using our services, you agree to be bound by these Terms and Conditions and agree that you are responsible for the agreement with any applicable local laws. If you disagree with any of these terms, you are prohibited from accessing this site.
            </p>
          </section>

          <section className="p-8 md:p-12 rounded-[2.5rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none transition-colors duration-300 hover:border-orange-500/50">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">
              2. Intellectual Property Rights
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium mb-4">
              Other than the content you own, under these Terms, OmniStack and/or its licensors own all the intellectual property rights and materials contained in this Website. You are granted limited license only for purposes of viewing the material contained on this Website.
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-600 dark:text-gray-400 font-medium marker:text-violet-500">
              <li>Republishing material from this Website</li>
              <li>Selling, renting, or sub-licensing material from the Website</li>
              <li>Reproducing, duplicating, or copying material from the Website</li>
            </ul>
          </section>

          <section className="p-8 md:p-12 rounded-[2.5rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none transition-colors duration-300 hover:border-orange-500/50">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">
              3. Service Limitations
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-orange-500 shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-200 mb-2">No Warranties</h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">This Website is provided "as is," with all faults, and OmniStack expresses no representations or warranties, of any kind related to this Website or the materials contained on this Website.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-orange-500 shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-200 mb-2">Limitation of Liability</h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">In no event shall OmniStack, nor any of its officers, directors, and employees, be held liable for anything arising out of or in any way connected with your use of this Website.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-violet-500/10 to-orange-500/10 dark:from-violet-500/20 dark:to-orange-500/20 border border-violet-200 dark:border-violet-500/30 text-center transition-colors duration-300">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-4">
              Questions regarding our terms?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 font-medium mb-6">
              If you have any questions or require clarification about our Terms & Conditions, reach out to our legal team.
            </p>
            <a href="mailto:legal@omnistack.com" className="inline-flex font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-orange-500 text-xl hover:opacity-80 transition-opacity">
              legal@omnistack.com
            </a>
          </section>

        </div>
      </div>
    </main>
  );
};

export default Terms;
