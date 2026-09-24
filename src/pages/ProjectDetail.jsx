import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronRight, ExternalLink, Sparkles, Layers, Target, ShieldCheck, ArrowRight, X } from 'lucide-react';
import SEO from '../components/SEO';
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
    <>
      <SEO
        title={`${project.name} — Case Study`}
        description={project.shortDescription || project.overview}
        image={project.heroImage}
        schema={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": project.name,
          "applicationCategory": project.category,
          "description": project.shortDescription,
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
              <img src={lightboxImg} alt="Enlarged Case Study Visual" className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain" />
            </div>
          </div>
        )}

        {/* Breadcrumb Navigation */}
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mb-8 sm:mb-10">
          <nav className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#009B72] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/work" className="hover:text-[#009B72] transition-colors">Work</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-900 dark:text-white">{project.name}</span>
          </nav>
        </div>

        {/* Case Study Hero */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-950/60 border border-[#A7F3D0] dark:border-emerald-800 text-[#065F46] dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
                {project.category}
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1528] dark:text-white mb-6 leading-tight">
                {project.name}
              </h1>
              <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed mb-8">
                {project.overview || project.shortDescription}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags?.map((tag, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-[#009B72] dark:text-[#10B981] text-xs font-semibold border border-emerald-200 dark:border-emerald-800/60">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
                  >
                    <span>{project.ctaText || 'Visit Live Platform'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <span>Build Similar Solution</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Hero Image Showcase */}
            <div className="lg:col-span-6">
              <div 
                className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-slate-100 dark:bg-slate-900 cursor-zoom-in group aspect-video"
                onClick={() => setLightboxImg(project.heroImage)}
              >
                <img
                  src={project.heroImage}
                  alt={`${project.name} full interface preview`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold uppercase tracking-wider bg-slate-900/40">
                  Click to Expand
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Problem vs Solution vs Impact */}
        {(project.problem || project.solution || project.impact) && (
          <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {project.problem && (
                <div className="p-8 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-5 font-bold text-sm">
                    01
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">The Challenge</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.problem}
                  </p>
                </div>
              )}

              {project.solution && (
                <div className="p-8 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#009B72] dark:text-[#10B981] flex items-center justify-center mb-5 font-bold text-sm">
                    02
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Our Technical Solution</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              )}

              {project.impact && (
                <div className="p-8 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-5 font-bold text-sm">
                    03
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Business Impact</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.impact}
                  </p>
                </div>
              )}

            </div>
          </section>
        )}

        {/* Key Features & Architecture Breakdown */}
        {project.features && (
          <section className="px-4 sm:px-6 lg:px-8 xl:px-12 max-w-[90rem] mx-auto mb-20">
            <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8">
                Key Engineering Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-[#070B12] border border-slate-200/60 dark:border-slate-800">
                    <CheckCircle2 className="w-5 h-5 text-[#009B72] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{feat}</span>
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
              Inspired by {project.name}?
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
              Our engineering studio can build your next market-leading platform with the same architectural rigor.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] text-white font-bold text-base shadow-md hover:shadow-lg transition-all"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-base hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
              >
                <span>View More Work</span>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
};

export default ProjectDetail;