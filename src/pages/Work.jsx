import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Code2, Workflow } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const Work = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [filteredProjects, setFilteredProjects] = useState(projectsData);

  const filters = ['All', 'AI & Automation', 'Web Development', 'Software / SaaS', 'Business Automation'];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (activeFilter === 'All') {
      setFilteredProjects(projectsData);
    } else {
      setFilteredProjects(projectsData.filter(project => project.category === activeFilter));
    }
  }, [activeFilter]);

  return (
    <main className="pt-32 pb-24 min-h-screen bg-white dark:bg-[#050505] font-sans selection:bg-orange-500/30 dark:selection:bg-orange-500/30 transition-colors duration-500 overflow-hidden relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-orange-400/20 dark:bg-orange-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[120px] animate-blob"></div>
      </div>

      {/* --- HERO SECTION --- */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20 text-center z-10">
        <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <h1 className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-6 transition-colors duration-300">
            Work That Makes <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 bg-gradient-animate">an Impact</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed mb-12 transition-colors duration-300">
            From AI-powered platforms to business automation, websites and custom software — we build digital products that solve real-world problems.
          </p>

          {/* Real Stats */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <div className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-md transition-colors duration-300 shadow-sm dark:shadow-none">
              <span className="text-gray-900 dark:text-white font-black transition-colors duration-300">4+</span>
              <span className="text-gray-600 dark:text-gray-400 text-sm font-bold uppercase tracking-wider transition-colors duration-300">Projects</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-md transition-colors duration-300 shadow-sm dark:shadow-none">
              <Bot className="w-5 h-5 text-rose-500" />
              <span className="text-gray-600 dark:text-gray-400 text-sm font-bold uppercase tracking-wider transition-colors duration-300">AI & Automation</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-md transition-colors duration-300 shadow-sm dark:shadow-none">
              <Code2 className="w-5 h-5 text-orange-500" />
              <span className="text-gray-600 dark:text-gray-400 text-sm font-bold uppercase tracking-wider transition-colors duration-300">Web & Software</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-md transition-colors duration-300 shadow-sm dark:shadow-none">
              <Workflow className="w-5 h-5 text-violet-500" />
              <span className="text-gray-600 dark:text-gray-400 text-sm font-bold uppercase tracking-wider transition-colors duration-300">Business Solutions</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- FILTERS --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12 flex flex-wrap justify-center gap-3 relative z-10">
        {filters.map((filter, index) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`animate-fade-up opacity-0 px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
              activeFilter === filter 
              ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]' 
              : 'bg-white dark:bg-[#0a0a0a] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-orange-500/50 hover:text-orange-500 dark:hover:text-white shadow-sm dark:shadow-none'
            }`}
            style={{ animationDelay: `${0.2 + (index * 0.05)}s` }}
          >
            {filter}
          </button>
        ))}
      </section>

      {/* --- PROJECTS GRID --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className="animate-fade-up opacity-0 group flex flex-col rounded-[2.5rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a] overflow-hidden hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-all duration-500 shadow-xl dark:shadow-none hover:shadow-2xl hover:shadow-orange-500/20 dark:hover:shadow-orange-500/10 hover:-translate-y-2"
              style={{ animationDelay: `${0.3 + (index * 0.1)}s` }}
            >
              {/* Image Preview */}
              <div className="h-72 w-full relative overflow-hidden bg-gray-100 dark:bg-[#050505] transition-colors duration-300">
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0a0a0a] to-transparent z-10 transition-colors duration-300"></div>
                <img 
                  src={project.heroImage} 
                  alt={project.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 dark:opacity-70 group-hover:opacity-100 filter group-hover:contrast-110"
                />
                <div className="absolute top-6 left-6 z-20 px-4 py-2 rounded-full bg-white/90 dark:bg-[#050505]/90 border border-gray-200 dark:border-white/10 backdrop-blur-md text-gray-900 dark:text-gray-200 text-xs font-black uppercase tracking-wider transition-colors duration-300 shadow-sm dark:shadow-none group-hover:border-orange-500/50">
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-10 flex-grow flex flex-col bg-transparent -mt-10 relative z-20">
                <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-rose-500 transition-colors duration-300">
                  {project.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-base font-medium leading-relaxed mb-8 flex-grow transition-colors duration-300">
                  {project.shortDescription}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 rounded-lg bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 text-xs font-bold border border-gray-200 dark:border-white/5 transition-colors duration-300">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link 
                  to={`/work/${project.id}`}
                  className="inline-flex items-center justify-center gap-2 text-sm font-black text-gray-900 dark:text-white bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-8 py-4 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-rose-500 hover:text-white hover:border-transparent transition-all duration-300 w-full group/btn shadow-sm dark:shadow-none hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                >
                  View Case Study
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- BOTTOM CTA --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center relative z-10">
        <div className="animate-fade-up opacity-0 p-12 md:p-16 rounded-[3rem] bg-gradient-to-br from-orange-500/10 via-rose-500/5 to-violet-500/10 dark:from-orange-500/20 dark:via-[#0a0a0a] dark:to-violet-500/20 border border-orange-200 dark:border-orange-500/30 relative overflow-hidden shadow-xl dark:shadow-2xl transition-colors duration-300" style={{ animationDelay: '0.6s' }}>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300">
              Have an idea? <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">Let's build it.</span>
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg font-medium mb-10 max-w-2xl mx-auto transition-colors duration-300">
              Tell us what you're trying to build, automate or improve — we'll turn it into a practical digital solution.
            </p>
            <Link to="/contact" className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(249,115,22,0.4)]">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Work;