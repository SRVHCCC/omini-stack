import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Box, ArrowRight, Star } from 'lucide-react';
import { productsData } from '../data/productsData';

const Products = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-24 min-h-screen bg-white dark:bg-[#050505] font-sans selection:bg-orange-500/30 dark:selection:bg-orange-500/30 transition-colors duration-500 overflow-hidden relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[5%] right-[10%] w-[500px] h-[500px] bg-violet-400/20 dark:bg-violet-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[120px] animate-blob"></div>
      </div>

      {/* --- HERO SECTION --- */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20 text-center z-10">
        <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-wide uppercase backdrop-blur-md shadow-sm dark:shadow-none transition-colors duration-300">
            <Box className="w-4 h-4" /> OmniStack Products
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-6 transition-colors duration-300">
            Tools Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 bg-gradient-animate">Growth</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed mb-10 transition-colors duration-300">
            Explore our proprietary SaaS platforms and digital products designed to automate workflows and accelerate revenue.
          </p>
        </div>
      </section>

      {/* --- PRODUCTS GRID --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {productsData.map((product, index) => (
            <div 
              key={product.id} 
              className="animate-fade-up opacity-0 group flex flex-col rounded-[2.5rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a] overflow-hidden hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-all duration-500 shadow-xl dark:shadow-none hover:shadow-2xl hover:shadow-orange-500/20 dark:hover:shadow-orange-500/10 hover:-translate-y-2 relative"
              style={{ animationDelay: `${0.2 + (index * 0.1)}s` }}
            >
              
              {/* Product Visual Header */}
              <div className="h-[300px] w-full relative overflow-hidden bg-gray-100 dark:bg-[#050505] transition-colors duration-300">
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0a0a0a] to-transparent z-10 transition-colors duration-300"></div>
                <img 
                  src={product.heroImage} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 dark:opacity-70 group-hover:opacity-100 filter group-hover:contrast-110"
                />
                
                {/* Status Badge */}
                <div className="absolute top-6 right-6 z-20">
                  {product.status === 'LIVE' ? (
                    <span className="px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 text-xs font-black tracking-widest backdrop-blur-md shadow-sm transition-colors duration-300 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> LIVE
                    </span>
                  ) : (
                    <span className="px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-500/20 text-xs font-black tracking-widest backdrop-blur-md shadow-sm transition-colors duration-300 flex items-center gap-2">
                      IN DEVELOPMENT
                    </span>
                  )}
                </div>
              </div>

              {/* Product Content */}
              <div className="p-10 flex-grow flex flex-col relative z-20 bg-transparent -mt-10">
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-[#050505] border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-lg dark:shadow-none group-hover:-translate-y-1 transition-transform duration-300">
                    {product.logo}
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-rose-500 transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest transition-colors duration-300">{product.tagline}</p>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-base font-medium leading-relaxed mb-8 flex-grow transition-colors duration-300">
                  {product.shortDescription}
                </p>

                {/* Features Mini-list */}
                <div className="mb-10 space-y-3">
                  {product.features?.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 text-sm font-bold transition-colors duration-300">
                      <Star className="w-4 h-4 text-orange-500 shrink-0" /> {feat.name}
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Link 
                  to={`/products/${product.id}`}
                  className="inline-flex items-center justify-center gap-2 text-sm font-black text-gray-900 dark:text-white bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-8 py-4 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-rose-500 hover:text-white hover:border-transparent transition-all duration-300 w-full group/btn shadow-sm dark:shadow-none hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                >
                  View Product Details
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA / UPCOMING --- */}
      <section className="mt-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center relative z-10">
        <div className="animate-fade-up opacity-0 p-12 md:p-16 rounded-[3rem] bg-gradient-to-br from-orange-500/10 via-rose-500/5 to-violet-500/10 dark:from-orange-500/20 dark:via-[#0a0a0a] dark:to-violet-500/20 border border-orange-200 dark:border-orange-500/30 relative overflow-hidden shadow-xl dark:shadow-2xl transition-colors duration-300" style={{ animationDelay: '0.4s' }}>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300">
              Need a Custom Product?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg font-medium mb-10 max-w-2xl mx-auto transition-colors duration-300">
              We specialize in building bespoke SaaS applications and internal tools tailored to your exact business requirements.
            </p>
            <Link to="/contact" className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 text-white font-black text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(249,115,22,0.4)]">
              Discuss Your Idea
            </Link>
          </div>
        </div>
      </section>
      
    </main>
  );
};

export default Products;