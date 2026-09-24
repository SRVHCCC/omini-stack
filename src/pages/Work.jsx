import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Code2, Workflow, ExternalLink, Briefcase, Sparkles, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import { projectsData } from '../data/projectsData';

const Work = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [filteredProjects, setFilteredProjects] = useState(projectsData);

  const filters = ['All', 'AI & Automation', 'Software / SaaS', 'Business Automation'];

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
    <>
      <SEO
        title="Our Work & Case Studies"
        description="Explore OmniStack's portfolio of custom software, AI automation platforms, and full-stack web applications delivering tangible business growth."
        keywords="OmniStack portfolio, software case studies, CLIF.AI, EIM, Cinfy, web development portfolio"
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "OmniStack Portfolio & Case Studies",
          "url": "https://omnistack.dev/work",
          "description": "Selected software development and AI automation client projects."
        }}
      />

      <main className="pt-32 sm:pt-36 lg:pt-40 pb-20 min-h-screen bg-white dark:bg-[#070B12] text-slate-900 dark:text-white transition-colors duration-300 relative overflow-hidden">

        {/* Subtle Ambient Emerald Backdrop Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-80 bg-gradient-to-b from-[#009B72]/10 via-[#10B981]/5 to-transparent blur-3xl pointer-events-none -z-10" />

        {/* Header Section */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-16 w-full max-w-[100rem] mx-auto mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-800/50 text-[#065F46] dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <Briefcase className="w-4 h-4 text-[#009B72]" /> Real Outcomes & Impact
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-[#0B1528] dark:text-white mb-6 leading-[1.12]">
            Work That Delivers <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B72] to-[#10B981]">
              Measurable Results
            </span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
            From automated incubation portals to intelligent career platforms, explore how we partner with ambitious teams to deliver world-class digital products.
          </p>

          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {filters.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${active
                    ? 'bg-gradient-to-r from-[#009B72] to-[#10B981] text-white shadow-[0_8px_18px_-4px_rgba(0,155,114,0.4)] scale-105'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-700/60'
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {/* Projects Grid */}
        <section className="px-4 sm:px-6 lg:px-8 xl:px-16 w-full max-w-[100rem] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0B1528] overflow-hidden hover:border-[#009B72]/50 shadow-xs hover:shadow-xl dark:hover:shadow-emerald-950/20 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="p-7 sm:p-9">
                  {/* Category & Tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#ECFDF5] dark:bg-emerald-950/80 text-[#065F46] dark:text-emerald-300 text-xs font-bold">
                      {project.category}
                    </span>
                    {project.tags?.slice(0, 2).map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-medium">
                        {t}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3 group-hover:text-[#009B72] transition-colors">
                    {project.name}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3">
                    {project.shortDescription}
                  </p>

                  {/* Project Screenshot with WebP */}
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 aspect-video bg-slate-100 dark:bg-slate-900">
                    <img
                      src={project.heroImage}
                      alt={`${project.name} - Showcase`}
                      loading="lazy"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-7 sm:px-9 py-4 bg-slate-50/80 dark:bg-[#070B12]/80 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <Link
                    to={`/work/${project.id}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#009B72] dark:text-[#10B981] group-hover:gap-2.5 transition-all"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="mt-24 px-4 sm:px-6 lg:px-8 xl:px-16 w-full max-w-[100rem] mx-auto text-center">
          <div className="p-10 sm:p-14 rounded-3xl bg-slate-50 dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1528] dark:text-white mb-4">
              Have an Ambitious Project in Mind?
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
              Let’s explore how OmniStack can bring your idea to life with precision engineering and high-velocity delivery.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#009B72] to-[#10B981] text-white font-bold text-base shadow-md hover:shadow-lg transition-all"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
    </>
  );
};

export default Work;