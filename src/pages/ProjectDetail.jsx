import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronRight, ExternalLink } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectsData.find(p => p.id === id);
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  return (
    <main className="pt-28 pb-24 min-h-screen bg-white dark:bg-[#050505] font-sans selection:bg-orange-500/30 dark:selection:bg-orange-500/30 transition-colors duration-500 overflow-hidden relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[-5%] left-[20%] w-[500px] h-[500px] bg-rose-400/10 dark:bg-rose-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[120px] animate-blob"></div>
      </div>

      {/* Lightbox for Gallery */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 z-[100] bg-white/95 dark:bg-[#050505]/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer transition-colors duration-300"
          onClick={() => setLightboxImg(null)}
        >
          <img src={lightboxImg} alt="Preview" className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl" />
        </div>
      )}

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 relative z-10">
        <Link to="/work" className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-500 dark:text-gray-400 dark:hover:text-white transition-colors text-sm font-bold uppercase tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
      </div>

      {/* --- HERO SECTION --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a] text-gray-800 dark:text-gray-200 text-xs font-black tracking-widest uppercase shadow-sm dark:shadow-none transition-colors duration-300">
            {project.category}
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight mb-8 transition-colors duration-300 leading-tight">
            {project.name}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-10 font-medium transition-colors duration-300">
            {project.fullDescription}
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            {project.tags.map((tag, i) => (
              <span key={i} className="px-4 py-2 rounded-lg bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 text-sm font-bold border border-orange-200 dark:border-orange-500/20 transition-colors duration-300">
                {tag}
              </span>
            ))}
          </div>

          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)]">
              View Live Project <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>

        <div className="animate-fade-up opacity-0 relative rounded-[2.5rem] overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl h-[450px] transition-colors duration-300" style={{ animationDelay: '0.2s' }}>
           <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay z-10 transition-colors duration-300"></div>
           <img src={project.heroImage} alt={project.name} className="w-full h-full object-cover filter contrast-110" />
        </div>
      </section>

      {/* --- METRICS BAR --- */}
      <section className="bg-gray-50 dark:bg-[#0a0a0a] border-y border-gray-200 dark:border-white/5 py-12 mb-24 transition-colors duration-300 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-200 dark:divide-white/10 text-center">
           <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.3s' }}>
             <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2 transition-colors duration-300">Client</h4>
             <p className="text-xl font-black text-gray-900 dark:text-white transition-colors duration-300">{project.client}</p>
           </div>
           <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.4s' }}>
             <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2 transition-colors duration-300">Timeline</h4>
             <p className="text-xl font-black text-gray-900 dark:text-white transition-colors duration-300">{project.timeline}</p>
           </div>
           <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.5s' }}>
             <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2 transition-colors duration-300">Platform</h4>
             <p className="text-xl font-black text-gray-900 dark:text-white transition-colors duration-300">{project.platform}</p>
           </div>
           <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.6s' }}>
             <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2 transition-colors duration-300">Role</h4>
             <p className="text-xl font-black text-gray-900 dark:text-white transition-colors duration-300">{project.role}</p>
           </div>
        </div>
      </section>

      {/* --- CHALLENGE & SOLUTION --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="animate-fade-up opacity-0 p-10 rounded-[2rem] border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-950/10 shadow-lg dark:shadow-none transition-colors duration-300" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-2xl font-black text-red-600 dark:text-red-400 mb-6 transition-colors duration-300">The Challenge</h3>
            <p className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed transition-colors duration-300">{project.challenge}</p>
          </div>
          <div className="animate-fade-up opacity-0 p-10 rounded-[2rem] border border-emerald-200 dark:border-emerald-900/30 bg-emerald-50 dark:bg-emerald-950/10 shadow-lg dark:shadow-none transition-colors duration-300" style={{ animationDelay: '0.5s' }}>
            <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mb-6 transition-colors duration-300">The Solution</h3>
            <p className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed transition-colors duration-300">{project.solution}</p>
          </div>
        </div>
      </section>

      {/* --- KEY FEATURES (CHECKLIST) --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24 relative z-10">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-10 text-center transition-colors duration-300">Key Deliverables</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.keyFeatures.map((feature, i) => (
            <div key={i} className="animate-fade-up opacity-0 flex items-center gap-4 p-6 rounded-2xl bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-none hover:border-orange-500/50 hover:shadow-orange-500/10 transition-all hover:-translate-y-1" style={{ animationDelay: `${0.2 + (i * 0.1)}s` }}>
              <CheckCircle2 className="w-8 h-8 text-orange-500 shrink-0 transition-colors duration-300" />
              <span className="text-lg font-bold text-gray-800 dark:text-gray-200 transition-colors duration-300">{feature}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- GALLERY --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24 relative z-10">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-10 text-center transition-colors duration-300">Project Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.gallery.map((img, i) => (
            <div 
              key={i} 
              className="animate-fade-up opacity-0 group rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 h-80 cursor-pointer shadow-md dark:shadow-none transition-colors duration-300" 
              onClick={() => setLightboxImg(img)}
              style={{ animationDelay: `${0.3 + (i * 0.1)}s` }}
            >
              <img src={img} alt={`Screenshot ${i}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100 filter contrast-110" />
            </div>
          ))}
        </div>
      </section>

      {/* --- RESULTS / IMPACT --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-24 relative z-10">
        <div className="animate-fade-up opacity-0 p-12 md:p-16 rounded-[3rem] bg-gradient-to-br from-orange-500/10 to-violet-500/10 dark:from-orange-500/20 dark:to-violet-500/20 border border-orange-200 dark:border-orange-500/30 text-center transition-colors duration-300" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-8 transition-colors duration-300">The Impact</h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 font-bold italic leading-relaxed transition-colors duration-300">
            "{project.results}"
          </p>
        </div>
      </section>

      {/* --- NEXT PROJECT CTA --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center relative z-10 border-t border-gray-200 dark:border-white/10 pt-16 transition-colors duration-300">
        <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-8 transition-colors duration-300">Inspired by this project?</h3>
        <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-950 font-black text-lg hover:scale-105 transition-all shadow-[0_0_30px_rgba(249,115,22,0.3)]">
          Start Your Project <ChevronRight className="w-6 h-6" />
        </Link>
      </section>

    </main>
  );
};

export default ProjectDetail;