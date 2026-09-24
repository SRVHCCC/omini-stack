import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronDown, ChevronUp, ChevronRight, Shield, Workflow, Lock, ExternalLink, ArrowRight, X, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import { productsData } from '../data/productsData';

const ProductDetail = () => {
  const { id } = useParams();
  const product = productsData.find(p => p.id === id);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <Navigate to="/products" replace />;

  return (
    <>
      <SEO
        title={`${product.name} — ${product.tagline}`}
        description={product.fullDescription || product.shortDescription}
        image={product.heroImage}
        schema={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": product.name,
          "applicationCategory": product.category || "BusinessApplication",
          "description": product.fullDescription,
          "url": `https://omnistack.dev/products/${product.id}`,
          "author": {
            "@type": "Organization",
            "name": "OmniStack",
            "url": "https://omnistack.dev"
          }
        }}
      />

      <main className="pt-36 sm:pt-40 lg:pt-44 pb-20 min-h-screen bg-white dark:bg-[#070B12] text-slate-900 dark:text-white transition-colors duration-300 relative overflow-hidden">
        
        {/* Subtle Ambient Emerald Backdrop Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-gradient-to-b from-[#009B72]/10 via-[#10B981]/5 to-transparent blur-3xl pointer-events-none -z-10" />

        {/* Lightbox Modal */}
        {lightboxImg && (
          <div 
            className="fixed inset-0 z-[100] bg-slate-900/90 dark:bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setLightboxImg(null)}
          >
            <div className="relative max-w-5xl max-h-[90vh]">
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute -top-12 right-0 p-2 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors"
                aria-label="Close Preview"
              >
                <X className="w-6 h-6" />
              </button>
              <img src={lightboxImg} alt="Preview" className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain" />
            </div>
          </div>
        )}

        {/* Breadcrumb Navigation */}
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mb-8 sm:mb-10">
          <nav className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#009B72] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/products" className="hover:text-[#009B72] transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-900 dark:text-white">{product.name}</span>
          </nav>
        </div>

        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shadow-xs">
                  {product.logo}
                </div>
                {product.status && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#009B72] dark:text-[#10B981] border border-emerald-200 dark:border-emerald-800 text-xs font-bold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    {product.status}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1528] dark:text-white mb-3 leading-tight">
                {product.name}
              </h1>
              <h2 className="text-lg sm:text-xl font-bold text-[#009B72] dark:text-[#10B981] mb-6">
                {product.tagline}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed mb-8">
                {product.fullDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {product.liveUrl && (
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] hover:from-[#058562] hover:to-[#059669] text-white font-bold text-base shadow-[0_10px_25px_-5px_rgba(0,155,114,0.4)] transition-all"
                  >
                    <span>Launch Platform</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-base hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <span>Request Custom Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Showcase Visual */}
            <div className="lg:col-span-6">
              <div 
                className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-slate-100 dark:bg-slate-900 cursor-zoom-in group aspect-video"
                onClick={() => setLightboxImg(product.heroImage)}
              >
                <img
                  src={product.heroImage}
                  alt={`${product.name} interface`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold uppercase tracking-wider">
                  Click to Expand
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Problem & Solution */}
        {product.solution && (
          <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Old Operational Friction</h3>
                <div className="space-y-3">
                  {product.problem?.map((prob, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                      <span>{prob}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 sm:p-10 rounded-3xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60">
                <h3 className="text-xl font-bold text-[#0B1528] dark:text-white mb-4">The OmniStack Advantage</h3>
                <div className="p-4 rounded-2xl bg-white dark:bg-[#070B12] border border-emerald-200/80 dark:border-emerald-800/80 mb-3">
                  <div className="text-xs text-slate-400 mb-1">Before:</div>
                  <div className="text-xs sm:text-sm font-semibold text-rose-500">{product.solution.before}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#ECFDF5] dark:bg-emerald-950/60 border border-[#A7F3D0] dark:border-emerald-700/60">
                  <div className="text-xs text-[#065F46] dark:text-emerald-400 mb-1">With {product.name}:</div>
                  <div className="text-xs sm:text-sm font-bold text-[#009B72] dark:text-[#10B981]">{product.solution.after}</div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Features Grid */}
        {product.features && (
          <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20">
            <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8">
                Core Capabilities & Architecture
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product.features.map((feat, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-slate-50 dark:bg-[#070B12] border border-slate-200/60 dark:border-slate-800">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#009B72] flex items-center justify-center mb-4">
                      {feat.icon}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{feat.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        {product.faqs && (
          <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-6 text-center">
                Frequently Asked Questions
              </h2>
            <div className="space-y-3">
              {product.faqs.map((faq, idx) => (
                <div 
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1528] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 dark:text-white"
                  >
                    <span>{faq.q}</span>
                    {openFaq === idx ? <ChevronUp className="w-4 h-4 text-[#009B72]" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto text-center">
          <div className="p-10 sm:p-14 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1528] dark:text-white mb-4">
              Ready to deploy {product.name} for your organization?
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
              Contact our product team for an enterprise walkthrough, custom integration support, and pilot access.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] text-white font-bold text-base shadow-md hover:shadow-lg transition-all"
              >
                <span>Request Enterprise Access</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
};

export default ProductDetail;