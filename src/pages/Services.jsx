import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowRight } from 'lucide-react';
import { servicesData } from '../data/servicesData';

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-24 min-h-screen bg-white dark:bg-[#050505] transition-colors duration-500 overflow-hidden relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-orange-400/20 dark:bg-orange-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[100px] animate-blob"></div>
        <div className="absolute top-[30%] right-[10%] w-80 h-80 bg-rose-400/20 dark:bg-rose-600/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[100px] animate-blob [animation-delay:2s]"></div>
      </div>

      {/* --- HEADER SECTION --- */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20 text-center z-10">
        <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-wide uppercase backdrop-blur-md shadow-sm dark:shadow-none transition-colors duration-300">
            <Layers className="w-4 h-4" /> What We Do
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-6 transition-colors duration-300">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 bg-gradient-animate">Services</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed transition-colors duration-300">
            We engineer intelligent, scalable, and automated digital solutions to help your business operate efficiently and grow faster.
          </p>
        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {servicesData.map((service, index) => (
            <div 
              key={service.id} 
              className="animate-fade-up opacity-0 group flex flex-col rounded-[2.5rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a] overflow-hidden hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-all duration-500 shadow-xl dark:shadow-none hover:shadow-2xl hover:shadow-orange-500/20 dark:hover:shadow-orange-500/10 hover:-translate-y-2"
              style={{ animationDelay: `${0.2 + (index * 0.1)}s` }}
            >
              {/* Premium Image Header */}
              <div className="h-72 w-full relative overflow-hidden bg-gray-100 dark:bg-[#050505] transition-colors duration-300">
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0a0a0a] to-transparent z-10 transition-colors duration-300"></div>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 dark:opacity-70 group-hover:opacity-100 filter group-hover:contrast-110"
                />
                <div className="absolute top-6 left-6 z-20 w-16 h-16 rounded-2xl bg-white/90 dark:bg-[#050505]/90 border border-gray-200 dark:border-white/10 backdrop-blur-md flex items-center justify-center shadow-lg dark:shadow-none group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                  {service.icon}
                </div>
                {/* Key Benefit Badge */}
                <div className="absolute top-6 right-6 z-20 px-4 py-2 rounded-full bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 backdrop-blur-md text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider shadow-sm transition-colors duration-300">
                  {service.keyBenefit}
                </div>
              </div>

              {/* Service Content */}
              <div className="p-10 flex-grow flex flex-col relative z-20 bg-transparent -mt-10">
                <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-rose-500 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-base font-medium leading-relaxed mb-10 flex-grow transition-colors duration-300">
                  {service.shortDesc}
                </p>

                {/* Explore Button Linked to Details Page */}
                <Link 
                  to={`/services/${service.id}`}
                  className="inline-flex items-center justify-center gap-2 text-sm font-black text-gray-800 dark:text-white bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-8 py-4 rounded-full hover:text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-rose-500 hover:border-transparent hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-300 w-full sm:w-fit group/btn"
                >
                  Explore Service
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="mt-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center relative z-10">
        <div className="animate-fade-up opacity-0 p-12 md:p-16 rounded-[3rem] bg-gradient-to-br from-orange-500/10 via-rose-500/5 to-violet-500/10 dark:from-orange-500/20 dark:via-[#0a0a0a] dark:to-violet-500/20 border border-orange-200 dark:border-orange-500/30 relative overflow-hidden shadow-xl dark:shadow-2xl transition-colors duration-300" style={{ animationDelay: '0.6s' }}>
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300">
              Ready to transform your business?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg font-medium mb-10 max-w-2xl mx-auto transition-colors duration-300">
              Choose a service above to see how we can help, or get in touch directly to discuss your custom requirements.
            </p>
            <Link to="/contact" className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 text-white font-black text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(249,115,22,0.4)]">
              Talk to Our Experts
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;