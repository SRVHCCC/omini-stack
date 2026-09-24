import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Box, ArrowRight, ExternalLink, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import { productsData } from '../data/productsData';

const Products = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Proprietary Software Products & SaaS"
        description="Discover OmniStack's in-house software platforms, CRM ecosystems, and AI tools built to solve core business workflow bottlenecks."
        keywords="OmniStack products, Cinfy CRM, SaaS platforms, automation software"
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "OmniStack Software Products",
          "url": "https://omnistack.dev/products",
          "description": "Proprietary software tools and SaaS platforms created by OmniStack."
        }}
      />

      <main className="pt-32 sm:pt-36 lg:pt-40 pb-20 min-h-screen bg-white dark:bg-[#070B12] text-slate-900 dark:text-white transition-colors duration-300 relative overflow-hidden">

        {/* Subtle Ambient Emerald Backdrop Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-80 bg-gradient-to-b from-[#009B72]/10 via-[#10B981]/5 to-transparent blur-3xl pointer-events-none -z-10" />

        {/* Header Section */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-16 w-full max-w-[100rem] mx-auto mb-16 sm:mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-800/50 text-[#065F46] dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <Box className="w-4 h-4 text-[#009B72]" /> Proprietary Technologies
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-[#0B1528] dark:text-white mb-6 leading-[1.12]">
            Software Products Built for <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B72] to-[#10B981]">
              Unstoppable Growth
            </span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
            Alongside client engineering, we incubate and scale specialized SaaS products designed to solve deep operational bottlenecks.
          </p>
        </section>

        {/* Products Grid */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-16 w-full max-w-[100rem] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {productsData.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0B1528] overflow-hidden hover:border-[#009B72]/50 shadow-xs hover:shadow-xl dark:hover:shadow-emerald-950/20 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div>
                  {/* Hero image preview */}
                  <div className="h-64 sm:h-72 w-full relative overflow-hidden bg-slate-100 dark:bg-slate-900">
                    <img
                      src={product.heroImage}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0B1528] via-transparent to-transparent" />

                    {/* Status Badge */}
                    <div className="absolute top-5 right-5">
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50/90 dark:bg-emerald-950/80 text-[#009B72] dark:text-[#10B981] border border-emerald-200 dark:border-emerald-800 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                        {product.status || 'Active Product'}
                      </span>
                    </div>

                    {/* Logo/Icon */}
                    <div className="absolute top-5 left-5 w-14 h-14 rounded-2xl bg-white/95 dark:bg-[#070B12]/95 border border-slate-200/80 dark:border-slate-700/80 backdrop-blur-md flex items-center justify-center shadow-md">
                      {product.logo}
                    </div>
                  </div>

                  <div className="p-8 sm:p-10 -mt-6 relative z-10">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#009B72] dark:text-[#10B981] mb-1">
                      {product.category}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-[#009B72] transition-colors">
                      {product.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4">
                      {product.tagline}
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {product.shortDescription}
                    </p>

                    {/* Highlights */}
                    {product.features && (
                      <div className="mb-6 space-y-2">
                        {product.features.slice(0, 3).map((f, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#009B72] shrink-0" />
                            <span className="font-semibold">{f.name}:</span>
                            <span className="text-slate-500 dark:text-slate-400 truncate">{f.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card footer */}
                <div className="px-8 sm:px-10 py-4 bg-slate-50/80 dark:bg-[#070B12]/80 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <Link
                    to={`/products/${product.id}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-[#009B72] to-[#10B981] hover:from-[#058562] hover:to-[#059669] px-6 py-2.5 rounded-full transition-all shadow-sm"
                  >
                    <span>Product Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {product.liveUrl && (
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#009B72] transition-colors"
                    >
                      <span>Visit Platform</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-24 px-4 sm:px-6 lg:px-8 xl:px-16 w-full max-w-[100rem] mx-auto text-center">
          <div className="p-10 sm:p-14 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1528] dark:text-white mb-4">
              Need a Custom Product Built from Scratch?
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
              Our engineering team can build your venture’s proprietary SaaS or enterprise tool with end-to-end delivery.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] text-white font-bold text-base shadow-md hover:shadow-lg transition-all"
            >
              <span>Build Your Product</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
    </>
  );
};

export default Products;