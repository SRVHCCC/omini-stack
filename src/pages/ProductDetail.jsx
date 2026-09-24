import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronDown, ChevronUp, Shield, Workflow, Lock, ExternalLink } from 'lucide-react';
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
    <main className="pt-28 pb-24 min-h-screen bg-white dark:bg-[#050505] font-sans selection:bg-orange-500/30 dark:selection:bg-orange-500/30 transition-colors duration-500 overflow-hidden relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[0%] right-[10%] w-[500px] h-[500px] bg-orange-400/10 dark:bg-orange-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[120px] animate-blob"></div>
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="fixed inset-0 z-[100] bg-white/95 dark:bg-[#050505]/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer transition-colors duration-300" onClick={() => setLightboxImg(null)}>
          <img src={lightboxImg} alt="Preview" className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl" />
        </div>
      )}

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
        <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-500 dark:text-gray-400 dark:hover:text-white transition-colors text-sm font-bold uppercase tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>
      </div>

      {/* --- HERO --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-lg dark:shadow-none transition-colors duration-300">
              {product.logo}
            </div>
            {product.status === 'LIVE' && (
              <span className="px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-black tracking-widest border border-emerald-200 dark:border-emerald-500/20 transition-colors duration-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> LIVE
              </span>
            )}
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight mb-4 transition-colors duration-300 leading-tight">{product.name}</h1>
          <h2 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 mb-6 transition-colors duration-300">{product.tagline}</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg font-medium leading-relaxed mb-10 transition-colors duration-300">{product.fullDescription}</p>
          
          <div className="flex flex-wrap gap-4">
            {product.status === 'LIVE' ? (
              <>
                <a href={product.liveUrl} target="_blank" rel="noreferrer" className="px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black hover:scale-105 transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)]">Get Started</a>
                <Link to="/contact" className="px-8 py-4 rounded-full border border-gray-300 dark:border-white/20 bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white font-black hover:bg-gray-200 dark:hover:bg-white/10 transition-all backdrop-blur-sm">Book a Demo</Link>
              </>
            ) : (
              <span className="px-8 py-4 rounded-full bg-gray-200 dark:bg-white/10 text-gray-500 dark:text-gray-400 font-black cursor-not-allowed transition-colors duration-300">Product in Development</span>
            )}
          </div>
        </div>

        <div className="animate-fade-up opacity-0 relative rounded-[2.5rem] border border-gray-200 dark:border-white/10 overflow-hidden shadow-2xl h-[450px] transition-colors duration-300" style={{ animationDelay: '0.2s' }}>
          <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay z-10 pointer-events-none transition-colors duration-300"></div>
          <img src={product.heroImage} alt="Dashboard" className="w-full h-full object-cover filter contrast-110" />
        </div>
      </section>

      {/* Continue rendering sections only if product has data */}
      {product.problem && product.problem.length > 0 && (
        <>
          {/* --- THE PROBLEM --- */}
          <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-20 relative z-10">
            <div className="animate-fade-up opacity-0 p-10 rounded-[2.5rem] bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-center transition-colors duration-300" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-2xl font-black text-red-600 dark:text-red-400 mb-8 transition-colors duration-300">The Old Way is Broken</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {product.problem.map((prob, i) => (
                  <span key={i} className="px-5 py-2.5 rounded-full bg-white dark:bg-[#050505] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 text-sm font-bold shadow-sm dark:shadow-none transition-colors duration-300">{prob}</span>
                ))}
              </div>
            </div>
          </section>

          {/* --- THE SOLUTION --- */}
          <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-32 relative z-10">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="animate-fade-up opacity-0 p-10 rounded-[2.5rem] bg-gray-100 dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 flex flex-col justify-center text-center transition-colors duration-300 shadow-sm dark:shadow-none" style={{ animationDelay: '0.4s' }}>
                  <span className="text-xs font-black tracking-widest text-gray-500 uppercase mb-4 transition-colors duration-300">Before</span>
                  <p className="text-gray-700 dark:text-gray-400 font-bold transition-colors duration-300">{product.solution.before}</p>
                </div>
                <div className="animate-fade-up opacity-0 p-10 rounded-[2.5rem] bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 flex flex-col justify-center text-center shadow-md dark:shadow-[0_0_30px_rgba(249,115,22,0.1)] transition-colors duration-300" style={{ animationDelay: '0.5s' }}>
                  <span className="text-xs font-black tracking-widest text-orange-600 dark:text-orange-400 uppercase mb-4 transition-colors duration-300">With {product.name}</span>
                  <p className="text-gray-900 dark:text-white font-black transition-colors duration-300">{product.solution.after}</p>
                </div>
             </div>
          </section>
        </>
      )}

      {/* --- FEATURES GRID --- */}
      {product.features && product.features.length > 0 && (
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-32 relative z-10">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-12 text-center transition-colors duration-300">Powerful Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.features.map((feat, i) => (
              <div key={i} className="animate-fade-up opacity-0 p-8 rounded-3xl bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-all shadow-sm dark:shadow-none hover:-translate-y-1 hover:shadow-lg" style={{ animationDelay: `${0.2 + (i * 0.1)}s` }}>
                <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-500 mb-6 transition-colors duration-300">
                  {feat.icon}
                </div>
                <h4 className="text-xl font-black text-gray-900 dark:text-white mb-3 transition-colors duration-300">{feat.name}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium leading-relaxed transition-colors duration-300">{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --- HOW IT WORKS --- */}
      {product.workflow && product.workflow.length > 0 && (
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-32 relative z-10">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-16 text-center transition-colors duration-300">How It Works</h2>
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-[1.7rem] md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-orange-500 before:via-rose-500 before:to-transparent">
            {product.workflow.map((step, i) => (
              <div key={i} className="animate-fade-up opacity-0 relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group" style={{ animationDelay: `${0.3 + (i * 0.1)}s` }}>
                <div className="flex items-center justify-center w-14 h-14 rounded-full border-4 border-white dark:border-[#050505] bg-orange-500 text-white font-black text-xl shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(249,115,22,0.4)] z-10 transition-colors duration-300">
                  0{i+1}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-8 rounded-3xl bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-lg dark:shadow-none transition-colors duration-300 hover:border-orange-500/50">
                  <h4 className="text-xl font-black text-gray-900 dark:text-white transition-colors duration-300">{step}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --- GALLERY --- */}
      {product.screenshots && product.screenshots.length > 0 && (
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-32 relative z-10">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-10 text-center transition-colors duration-300">Product Interface</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.screenshots.map((img, i) => (
              <div key={i} className="animate-fade-up opacity-0 rounded-[2rem] overflow-hidden border border-gray-200 dark:border-white/10 h-80 cursor-pointer group shadow-lg dark:shadow-none transition-colors duration-300" onClick={() => setLightboxImg(img)} style={{ animationDelay: `${0.2 + (i * 0.1)}s` }}>
                <img src={img} alt={`Preview ${i}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 dark:opacity-80 group-hover:opacity-100 filter contrast-110" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --- INFO GRIDS (Use Cases, Integrations, Security) --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-32 grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        
        {/* Use Cases */}
        {product.useCases && product.useCases.length > 0 && (
          <div className="animate-fade-up opacity-0 p-10 rounded-[2.5rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-lg dark:shadow-none transition-colors duration-300" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300">Designed For</h3>
            <ul className="space-y-4">
              {product.useCases.map((uc, i) => (
                <li key={i} className="text-gray-700 dark:text-gray-300 font-medium text-base flex items-start gap-3 transition-colors duration-300">
                  <CheckCircle2 className="w-6 h-6 text-orange-500 shrink-0 transition-colors duration-300" /> {uc}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Integrations */}
        {product.integrations && product.integrations.length > 0 && (
          <div className="animate-fade-up opacity-0 p-10 rounded-[2.5rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-lg dark:shadow-none transition-colors duration-300" style={{ animationDelay: '0.5s' }}>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300">Integrations</h3>
            <div className="flex flex-wrap gap-3">
              {product.integrations.map((int, i) => (
                <span key={i} className="px-5 py-2.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/5 text-gray-800 dark:text-gray-200 text-sm font-bold transition-colors duration-300">
                  {int}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Security */}
        {product.security && product.security.length > 0 && (
          <div className="animate-fade-up opacity-0 p-10 rounded-[2.5rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-lg dark:shadow-none transition-colors duration-300" style={{ animationDelay: '0.6s' }}>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-3 transition-colors duration-300"><Lock className="w-6 h-6 text-violet-500"/> Security & Trust</h3>
            <ul className="space-y-4">
              {product.security.map((sec, i) => (
                <li key={i} className="text-gray-700 dark:text-gray-300 font-medium text-base flex items-start gap-3 transition-colors duration-300">
                  <Shield className="w-6 h-6 text-violet-500 shrink-0 transition-colors duration-300" /> {sec}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* --- PRICING SECTION --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto mb-32 text-center relative z-10">
         <div className="animate-fade-up opacity-0 p-12 md:p-16 rounded-[3rem] border border-gray-200 dark:border-white/10 bg-gradient-to-b from-gray-50 to-white dark:from-[#0a0a0a] dark:to-[#050505] shadow-xl dark:shadow-none transition-colors duration-300" style={{ animationDelay: '0.5s' }}>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300">Simple, Transparent Pricing</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium mb-10 transition-colors duration-300">We build scalable solutions tailored to your specific business volume.</p>
            <Link to="/contact" className="inline-flex px-10 py-5 rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-950 font-black text-lg hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,0,0,0.2)] dark:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              Get a Custom Quote
            </Link>
         </div>
      </section>

      {/* --- FAQ SECTION --- */}
      {product.faqs && product.faqs.length > 0 && (
        <section className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto mb-32 relative z-10">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-12 text-center transition-colors duration-300">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {product.faqs.map((faq, i) => (
              <div key={i} className="animate-fade-up opacity-0 rounded-[1.5rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a] overflow-hidden shadow-sm dark:shadow-none transition-all duration-300" style={{ animationDelay: `${0.2 + (i * 0.1)}s` }}>
                <button 
                  className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-black text-lg text-gray-900 dark:text-white transition-colors duration-300">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="w-6 h-6 text-orange-500" /> : <ChevronDown className="w-6 h-6 text-gray-400" />}
                </button>
                {openFaq === i && (
                  <div className="px-8 pb-6 text-gray-600 dark:text-gray-400 text-base font-medium leading-relaxed border-t border-gray-100 dark:border-white/5 pt-6 transition-colors duration-300">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --- FINAL CTA --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center relative z-10">
        <div className="animate-fade-up opacity-0 p-12 md:p-16 rounded-[3rem] bg-gradient-to-br from-orange-500/10 via-rose-500/5 to-violet-500/10 dark:from-orange-500/20 dark:via-[#0a0a0a] dark:to-violet-500/20 border border-orange-200 dark:border-orange-500/30 relative overflow-hidden shadow-xl dark:shadow-2xl transition-colors duration-300" style={{ animationDelay: '0.6s' }}>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300">
              Ready to simplify the way you work?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg font-medium mb-10 max-w-2xl mx-auto transition-colors duration-300">
              Start using technology that works for your business.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {product.status === 'LIVE' && (
                <a href={product.liveUrl} target="_blank" rel="noreferrer" className="px-10 py-5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-lg hover:scale-105 transition-all shadow-[0_0_30px_rgba(249,115,22,0.4)]">Get Started</a>
              )}
              <Link to="/contact" className="px-10 py-5 rounded-full border border-gray-300 dark:border-white/20 bg-white dark:bg-[#050505] text-gray-900 dark:text-white font-black text-lg hover:bg-gray-50 dark:hover:bg-white/10 transition-all">Book a Demo</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default ProductDetail;