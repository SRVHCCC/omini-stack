import React from 'react';
import { Bot, Smartphone, Server, TrendingUp, ExternalLink, Sparkles } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: "Himanshu Chaurasiya",
      role: "Full-Stack Dev & Automation Lead",
      image: "/img/about/himanshu.jpg", 
      icon: <Bot className="w-6 h-6 text-orange-600 dark:text-orange-500" />,
      linkedin: "https://www.linkedin.com/in/your-profile", 
      responsibilities: [
        "MERN Stack & Full-Stack Development",
        "Advanced AI & Chatbot Integrations",
        "WhatsApp, Instagram & Bulk Messaging",
        "Scalable Workflow Engineering"
      ]
    },
    {
      name: "Ankit Jatav",
      role: "App Developer & UI/UX Expert",
      image: "/img/about/ankit.jpg",
      icon: <Smartphone className="w-6 h-6 text-rose-600 dark:text-rose-500" />,
      linkedin: "https://www.linkedin.com/in/ankit-profile", 
      responsibilities: [
        "Cross-platform Mobile App Development",
        "Premium UI/UX & Web Design",
        "Seamless Frontend Engineering",
        "User Journey Optimization"
      ]
    },
    {
      name: "Ankesh Deharia",
      role: "Backend & Server Architecture Lead",
      image: "/img/about/ankesh.jpg",
      icon: <Server className="w-6 h-6 text-violet-600 dark:text-violet-500" />,
      linkedin: "https://www.linkedin.com/in/ankesh-profile", 
      responsibilities: [
        "Complex Backend Architectures",
        "Database Design & Optimization",
        "Server Deployment & Scaling",
        "Security & Zero Downtime Management"
      ]
    },
    {
      name: "Gaurav Malviy",
      role: "Digital Marketing & Growth Lead",
      image: "/img/about/gaurav.jpg",
      icon: <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-500" />,
      linkedin: "https://www.linkedin.com/in/gaurav-profile", 
      responsibilities: [
        "Performance Marketing & SEO",
        "High-quality Lead Generation",
        "Social Media & Brand Strategy",
        "Data-driven ROI Campaigns"
      ]
    }
  ];

  return (
    <main className="pt-32 pb-24 min-h-screen bg-white dark:bg-[#050505] transition-colors duration-500 overflow-hidden relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[20%] w-96 h-96 bg-orange-400/20 dark:bg-orange-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[100px] animate-blob"></div>
        <div className="absolute bottom-[20%] left-[10%] w-80 h-80 bg-violet-400/20 dark:bg-violet-600/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[100px] animate-blob [animation-delay:2s]"></div>
      </div>

      {/* --- ABOUT HERO SECTION --- */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24 text-center z-10">
        
        <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-wide uppercase backdrop-blur-md shadow-sm dark:shadow-none">
            <Sparkles className="w-4 h-4" /> Who We Are
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-6 transition-colors duration-300">
            The Minds Behind <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 bg-gradient-animate">
              OmniStack
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed transition-colors duration-300">
            We are a collective of passionate full-stack developers, app creators, designers, and growth experts. We don't just write code; we engineer scalable digital businesses.
          </p>
        </div>
      </section>

      {/* --- TEAM SECTION (2 CARDS PER ROW) --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {team.map((member, index) => (
            <div 
              key={index} 
              className="animate-fade-up opacity-0 relative group rounded-[2.5rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a] overflow-hidden hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-all duration-500 shadow-xl dark:shadow-none hover:shadow-2xl hover:shadow-orange-500/20 dark:hover:shadow-orange-500/10 flex flex-col"
              style={{ animationDelay: `${0.2 + (index * 0.1)}s` }}
            >
              {/* Profile Image Area */}
              <div className="w-full h-[350px] sm:h-[450px] overflow-hidden bg-gray-100 dark:bg-gray-900 relative transition-colors duration-300">
                <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
                
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 relative z-10 opacity-90 group-hover:opacity-100 filter group-hover:contrast-110"
                  onError={(e) => {
                    e.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(member.name) + '&background=050505&color=f97316&size=500';
                  }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute bottom-0 left-0 w-full h-3/4 bg-gradient-to-t from-white via-white/80 dark:from-[#0a0a0a] dark:via-[#0a0a0a]/80 to-transparent z-20 transition-colors duration-300"></div>
              </div>

              {/* Content Area */}
              <div className="p-8 sm:p-12 relative z-30 -mt-24 flex-grow flex flex-col bg-transparent">
                {/* Icons & LinkedIn Header */}
                <div className="flex justify-between items-end mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white dark:bg-[#050505] border border-gray-200 dark:border-white/10 shadow-lg dark:shadow-none transition-colors duration-300 group-hover:-translate-y-2 group-hover:rotate-3">
                    {member.icon}
                  </div>
                  <a 
                    href={member.linkedin} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white dark:hover:bg-orange-500 dark:hover:text-white transition-all shadow-sm dark:shadow-none"
                    aria-label={`Visit ${member.name}'s LinkedIn`}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white mb-2 transition-colors duration-300">{member.name}</h3>
                <p className="text-sm font-bold uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500 mb-8">
                  {member.role}
                </p>

                {/* Bullet Points for Responsibilities */}
                <ul className="space-y-4 flex-grow">
                  {member.responsibilities.map((task, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300 font-medium text-base leading-relaxed transition-colors duration-300">
                      <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0 mt-2 shadow-[0_0_10px_rgba(249,115,22,0.8)]"></span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- MINI STATS / TRUST BANNER --- */}
      <section className="mt-32 relative z-10 border-y border-gray-200 dark:border-white/10 bg-white/50 dark:bg-[#0a0a0a]/50 backdrop-blur-xl py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.4s' }}>
            <h4 className="text-5xl font-black text-gray-900 dark:text-white mb-3 transition-colors duration-300">100%</h4>
            <p className="text-sm text-orange-500 dark:text-orange-400 uppercase tracking-widest font-bold transition-colors duration-300">Client Satisfaction</p>
          </div>
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.5s' }}>
            <h4 className="text-5xl font-black text-gray-900 dark:text-white mb-3 transition-colors duration-300">24/7</h4>
            <p className="text-sm text-rose-500 dark:text-rose-400 uppercase tracking-widest font-bold transition-colors duration-300">Server Uptime</p>
          </div>
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.6s' }}>
            <h4 className="text-5xl font-black text-gray-900 dark:text-white mb-3 transition-colors duration-300">MERN</h4>
            <p className="text-sm text-violet-500 dark:text-violet-400 uppercase tracking-widest font-bold transition-colors duration-300">Tech Stack</p>
          </div>
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.7s' }}>
            <h4 className="text-5xl font-black text-gray-900 dark:text-white mb-3 transition-colors duration-300">ROI</h4>
            <p className="text-sm text-orange-500 dark:text-orange-400 uppercase tracking-widest font-bold transition-colors duration-300">Data-Driven Growth</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;