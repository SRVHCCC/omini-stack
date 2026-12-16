import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-50/60 dark:bg-[#060A10] text-slate-900 dark:text-white border-t border-slate-200/80 dark:border-slate-800/80 pt-16 sm:pt-20 pb-12 transition-colors duration-300 relative overflow-hidden">
      
      {/* Subtle emerald ambient backdrop glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[90rem] h-96 bg-gradient-to-t from-emerald-500/5 to-transparent pointer-events-none" />

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        
        {/* Pre-Footer CTA Banner matching brand */}
        <div className="mb-16 sm:mb-20 p-8 sm:p-12 lg:p-14 rounded-3xl bg-gradient-to-br from-white to-slate-50 dark:from-[#0B1528] dark:to-[#070B12] border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-sm dark:shadow-none">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Accepting New Projects
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
              Ready to engineer your <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B72] to-[#10B981]">
                next digital breakthrough?
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
              Partner with Hiritech to build high-performance web applications, custom software, and intelligent AI automations.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] hover:from-[#058562] hover:to-[#059669] text-white font-bold text-base shadow-[0_10px_25px_-5px_rgba(0,155,114,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(0,155,114,0.55)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 group"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          
          {/* Brand Column (4 Cols) */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4 pr-0 lg:pr-6">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4 group cursor-pointer" aria-label="Hiritech Home">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#009B72] to-[#10B981] flex items-center justify-center text-white shadow-sm shadow-emerald-500/30 group-hover:scale-105 transition-transform shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="4" width="3.5" height="16" rx="1.75" fill="currentColor" />
                  <rect x="16.5" y="4" width="3.5" height="16" rx="1.75" fill="currentColor" />
                  <path d="M7.5 11.25L16.5 9.25V13.25L7.5 15.25V11.25Z" fill="currentColor" />
                </svg>
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Hiri<span className="text-[#009B72] dark:text-[#10B981]">tech.</span>
              </span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              An engineering-first software studio building high-performance web applications, proprietary SaaS, and automated systems for visionary businesses worldwide.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-white hover:bg-[#009B72] dark:hover:bg-[#009B72] transition-colors shadow-2xs"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-white hover:bg-[#009B72] dark:hover:bg-[#009B72] transition-colors shadow-2xs"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-white hover:bg-[#009B72] dark:hover:bg-[#009B72] transition-colors shadow-2xs"
                aria-label="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="mailto:contact@hiritech.dev"
                className="w-9 h-9 rounded-full bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-white hover:bg-[#009B72] dark:hover:bg-[#009B72] transition-colors shadow-2xs"
                aria-label="Email Us"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Core Navigation (2 Cols) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services' },
                { name: 'Work', path: '/work' },
                { name: 'Products', path: '/products' },
                { name: 'About', path: '/about' },
                { name: 'Contact', path: '/contact' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center text-sm text-slate-600 dark:text-slate-400 hover:text-[#009B72] dark:hover:text-[#10B981] transition-colors font-medium group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 ml-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column (3 Cols) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Core Capabilities
            </h3>
            <ul className="space-y-2.5">
              {[
                { name: 'Custom Software Development', path: '/services/website-development' },
                { name: 'AI & Workflow Automation', path: '/services/whatsapp-automation' },
                { name: 'Full-Stack Web Applications', path: '/services/website-development' },
                { name: 'Mobile App Engineering', path: '/services/mobile-app-development' },
                { name: 'Instagram & WhatsApp APIs', path: '/services/instagram-automation' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#009B72] dark:hover:text-[#10B981] transition-colors font-medium block truncate"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Legal (3 Cols) */}
          <div className="col-span-2 md:col-span-4 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Featured Software
            </h3>
            <ul className="space-y-2.5 mb-6">
              {[
                { name: 'Cinfy — Omnichannel CRM', path: '/products/cinfy' },
                { name: 'CLIF.AI — AI Career Intelligence', path: '/work/clif-ai' },
                { name: 'EIM — Incubation Ecosystem', path: '/work/eim' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#009B72] dark:hover:text-[#10B981] transition-colors font-medium block truncate"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Trust & Legal
            </h4>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Link to="/privacy" className="hover:text-[#009B72] dark:hover:text-[#10B981] transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link to="/terms" className="hover:text-[#009B72] dark:hover:text-[#10B981] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright and System Status */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Hiritech Technologies. All rights reserved.
          </p>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>All Systems Operational (99.98% Uptime)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;