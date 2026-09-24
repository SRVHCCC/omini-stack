import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Bot, Layers, Smartphone, Sparkles, Zap, ChevronRight, Activity } from 'lucide-react';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="font-sans bg-white dark:bg-[#050505] selection:bg-orange-500/30 dark:selection:bg-orange-500/30 transition-colors duration-500 overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-rose-400/30 dark:bg-rose-600/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[80px] opacity-70 animate-blob"></div>
          <div className="absolute top-[30%] right-[10%] w-72 h-72 bg-orange-400/30 dark:bg-orange-500/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[80px] opacity-70 animate-blob [animation-delay:2s]"></div>
          <div className="absolute -bottom-[10%] left-[30%] w-96 h-96 bg-violet-400/30 dark:bg-violet-600/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[100px] opacity-70 animate-blob [animation-delay:4s]"></div>
        </div>

        {/* Grid Pattern Background */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] dark:opacity-[0.05] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#ffffff22_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 backdrop-blur-md mb-8 animate-fade-up opacity-0 shadow-sm dark:shadow-none" style={{ animationDelay: '0.1s' }}>
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-gray-800 dark:text-gray-200">Innovating the Digital Frontier</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-gray-900 dark:text-white mb-6 animate-fade-up opacity-0" style={{ animationDelay: '0.2s' }}>
            Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-orange-500 to-violet-500 bg-gradient-animate">Faster.</span> <br />
            Scale <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-orange-500 to-rose-500 bg-gradient-animate">Smarter.</span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mb-10 leading-relaxed animate-fade-up opacity-0 font-medium" style={{ animationDelay: '0.3s' }}>
            We engineer high-performance web applications, custom software, and intelligent AI automations that transform ambitious ideas into market-leading products.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-up opacity-0" style={{ animationDelay: '0.4s' }}>
            <Link to="/contact" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-gray-900 dark:bg-white dark:text-gray-950 rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.4)] overflow-hidden">
              <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
              <span className="relative flex items-center gap-2">
                Start Your Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link to="/work" className="inline-flex items-center justify-center px-8 py-4 font-bold text-gray-700 dark:text-white transition-all duration-300 bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 backdrop-blur-md">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* --- STATS BAR --- */}
      <section className="relative z-20 border-y border-gray-200 dark:border-white/10 bg-white/50 dark:bg-[#0a0a0a]/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-200 dark:divide-white/10 text-center">
            <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.5s' }}>
              <div className="text-4xl font-black text-gray-900 dark:text-white mb-1">50+</div>
              <div className="text-sm font-bold text-orange-500 uppercase tracking-wider">Projects Shipped</div>
            </div>
            <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.6s' }}>
              <div className="text-4xl font-black text-gray-900 dark:text-white mb-1">99%</div>
              <div className="text-sm font-bold text-rose-500 uppercase tracking-wider">Client Retention</div>
            </div>
            <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.7s' }}>
              <div className="text-4xl font-black text-gray-900 dark:text-white mb-1">24/7</div>
              <div className="text-sm font-bold text-violet-500 uppercase tracking-wider">Support Active</div>
            </div>
            <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.8s' }}>
              <div className="text-4xl font-black text-gray-900 dark:text-white mb-1">Top 1%</div>
              <div className="text-sm font-bold text-orange-500 uppercase tracking-wider">Dev Experts</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES EXPERTISE --- */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-6">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">Excellence</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
              We leverage modern technology stacks to build resilient, scalable, and high-conversion digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group p-8 rounded-[2rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-all duration-500 hover:-translate-y-2 shadow-xl dark:shadow-none hover:shadow-orange-500/20">
              <div className="w-16 h-16 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:rotate-3 duration-500">
                <Code2 className="w-8 h-8 text-orange-600 dark:text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Web & SaaS Development</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                Full-stack web applications, landing pages, and scalable SaaS platforms built with React, Node, and modern databases.
              </p>
              <Link to="/services" className="inline-flex items-center text-orange-600 dark:text-orange-400 font-bold group-hover:gap-2 transition-all">
                Learn more <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
              </Link>
            </div>

            {/* Service 2 */}
            <div className="group p-8 rounded-[2rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 hover:border-rose-500/50 dark:hover:border-rose-500/50 transition-all duration-500 hover:-translate-y-2 shadow-xl dark:shadow-none hover:shadow-rose-500/20">
              <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:rotate-3 duration-500">
                <Bot className="w-8 h-8 text-rose-600 dark:text-rose-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">AI & Automations</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                Intelligent chatbots, WhatsApp API integrations, and workflow automations that save hundreds of hours per week.
              </p>
              <Link to="/services" className="inline-flex items-center text-rose-600 dark:text-rose-400 font-bold group-hover:gap-2 transition-all">
                Learn more <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
              </Link>
            </div>

            {/* Service 3 */}
            <div className="group p-8 rounded-[2rem] bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 hover:border-violet-500/50 dark:hover:border-violet-500/50 transition-all duration-500 hover:-translate-y-2 shadow-xl dark:shadow-none hover:shadow-violet-500/20">
              <div className="w-16 h-16 rounded-2xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:rotate-3 duration-500">
                <Smartphone className="w-8 h-8 text-violet-600 dark:text-violet-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Mobile Experiences</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                High-performance iOS and Android applications designed with premium UX/UI to keep users engaged and retained.
              </p>
              <Link to="/services" className="inline-flex items-center text-violet-600 dark:text-violet-400 font-bold group-hover:gap-2 transition-all">
                Learn more <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW WE WORK / PROCESS --- */}
      <section className="py-24 relative bg-gray-50 dark:bg-[#0a0a0a] border-y border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
                Our Proven <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">Methodology</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
                We don't just write code. We partner with you to understand your business, architect the optimal solution, and deliver a product that drives measurable growth.
              </p>
              <Link to="/about" className="inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-gray-900 dark:bg-white dark:text-gray-950 rounded-full hover:scale-105">
                Meet the Team
              </Link>
            </div>

            <div className="lg:w-1/2 space-y-6">
              {[
                { step: '01', title: 'Discovery & Strategy', desc: 'Deep dive into your business goals, user needs, and technical requirements.' },
                { step: '02', title: 'Design & Architecture', desc: 'Crafting pixel-perfect UI and scalable database/server architectures.' },
                { step: '03', title: 'Agile Development', desc: 'Rapid sprint-based coding with complete transparency and weekly updates.' },
                { step: '04', title: 'Launch & Scale', desc: 'Rigorous testing, smooth deployment, and ongoing optimization.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 p-6 rounded-2xl bg-white dark:bg-[#050505] border border-gray-200 dark:border-white/5 shadow-md dark:shadow-none hover:-translate-y-1 transition-transform">
                  <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-orange-500 to-rose-500 pt-1">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-rose-500/10 to-violet-500/10"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl mb-8 animate-float">
            <Zap className="w-10 h-10 text-orange-500" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight mb-8">
            Ready to build something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">extraordinary?</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">
            Join visionary founders and companies who trust OmniStack to engineer their digital future.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center px-10 py-5 font-black text-lg text-white transition-all duration-300 bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.5)]">
            Start a Conversation <ArrowRight className="ml-2 w-6 h-6" />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default Home;