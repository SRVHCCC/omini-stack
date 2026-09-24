import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Search } from 'lucide-react';
import SEO from '../components/SEO';

const NotFound = () => {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you were looking for does not exist on OmniStack."
      />
      <main className="min-h-[75vh] flex items-center justify-center px-4 pt-36 sm:pt-40 pb-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-72 bg-gradient-to-b from-[#009B72]/10 via-[#10B981]/5 to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="max-w-md">
          <div className="text-7xl font-extrabold text-[#009B72] dark:text-[#10B981] mb-4">
            404
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
            Page Not Found
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            The page or route you are attempting to reach has either been relocated, removed, or never existed.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] text-white font-bold text-sm shadow-md"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};

export default NotFound;
