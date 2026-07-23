import React, { useState } from 'react';
import { 
  ExternalLink, 
  Eye, 
  X, 
  Code
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

interface PortfolioSectionProps {
  accentColor: string;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ accentColor }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const categories = ['All', 'UI/UX', 'Video Editing', 'Graphic Design', 'Photography', 'Animation'];

  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="py-16 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto space-y-12">
      {/* Section Header */}
      <ScrollReveal className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="h-[3px] w-12 rounded-full" style={{ backgroundColor: accentColor }} />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide uppercase font-['Raleway']">
            Portfolio
          </h2>
        </div>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
          Explore a showcase of my recent full-stack web applications, AI tools, UI/UX design systems, and mobile prototypes.
        </p>
      </ScrollReveal>

      {/* Filter Tabs */}
      <ScrollReveal delay={100} className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 bg-slate-900/60 p-2 rounded-2xl border border-slate-800/80 max-w-fit mx-auto">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedProjectId(null);
              }}
              className={`
                px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300
                ${isActive 
                  ? 'text-white shadow-lg' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}
              `}
              style={{
                backgroundColor: isActive ? accentColor : undefined
              }}
            >
              {cat}
            </button>
          );
        })}
      </ScrollReveal>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, idx) => {
          const isOpen = selectedProjectId === project.id;

          return (
            <ScrollReveal
              key={project.id}
              delay={(idx % 6) * 70}
              duration={600}
              distance={24}
              className={`group relative bg-slate-900/50 border rounded-2xl shadow-xl transition-all duration-300 flex flex-col justify-between ${
                isOpen 
                  ? 'z-30 overflow-visible border-slate-600 ring-2 ring-offset-2 ring-offset-slate-950 shadow-2xl' 
                  : 'overflow-hidden border-slate-800 hover:border-slate-700/80 hover:-translate-y-1.5'
              }`}
            >
              {/* Image Thumbnail Container */}
              <div className="relative aspect-video overflow-hidden bg-slate-950 rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-xs">
                  <button
                    onClick={() => setSelectedProjectId(project.id)}
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-transform hover:scale-110 shadow-2xl"
                    title="Quick View Details"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-900/90 border border-slate-700 text-white backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/50 text-[11px] font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProjectId(project.id)}
                    className="w-full py-2.5 rounded-xl border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition-colors flex items-center justify-center gap-2 mt-2 bg-slate-900/80 hover:bg-slate-800"
                  >
                    <span>Project Overview</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* FLOATING IN-FRONT POP-OUT CARD OVERVIEW */}
              {isOpen && (
                <>
                  {/* Subtle backdrop overlay for focus */}
                  <div 
                    className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-xs"
                    onClick={() => setSelectedProjectId(null)}
                  />

                  {/* Pop-out Card directly in front of clicked project */}
                  <div 
                    className="absolute -top-4 -left-4 -right-4 -bottom-4 z-40 bg-slate-900/98 backdrop-blur-md p-5 sm:p-6 rounded-2xl flex flex-col justify-between border-2 border-slate-600 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] animate-in fade-in zoom-in-95 duration-200"
                    style={{
                      boxShadow: `0 20px 50px -10px ${accentColor}30, 0 0 30px rgba(0,0,0,0.8)`
                    }}
                  >
                    <div className="space-y-3.5 overflow-y-auto pr-1">
                      {/* Top Bar with Image Thumbnail & Category & Close */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span 
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white inline-block"
                            style={{ backgroundColor: accentColor }}
                          >
                            {project.category}
                          </span>
                          <h3 className="text-lg font-bold text-white leading-snug">
                            {project.title}
                          </h3>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProjectId(null);
                          }}
                          className="p-1.5 text-slate-400 hover:text-white rounded-full bg-slate-800 hover:bg-slate-700 transition-colors shrink-0"
                          title="Close Overview"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Small Banner Preview inside Pop-out */}
                      <div className="rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-800">
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Description */}
                      <p className="text-xs text-slate-300 leading-relaxed pt-1">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
                          <Code className="w-3.5 h-3.5" style={{ color: accentColor }} />
                          <span>Technologies Used</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] font-medium text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-slate-800 mt-3 flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 rounded-xl font-semibold text-white text-xs text-center transition-all flex items-center justify-center gap-2 shadow-md hover:brightness-110"
                          style={{ backgroundColor: accentColor }}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open Live Link</span>
                        </a>
                      )}
                      <button
                        onClick={() => setSelectedProjectId(null)}
                        className="px-3.5 py-2 rounded-xl border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-medium transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </>
              )}
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
};
