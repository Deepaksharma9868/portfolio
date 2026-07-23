import React, { useState } from 'react';
import { 
  Download, 
  Check, 
  MapPin,
  Phone,
  Mail,
  FileText,
  Printer,
  X,
  Sparkles,
  Globe,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderKanban,
  Languages
} from 'lucide-react';
import { 
  EXPERIENCES, 
  EDUCATION, 
  PERSONAL_INFO, 
  CORE_SKILLS, 
  SKILLS,
  TOOLS_AND_TECHNOLOGIES, 
  SELECTED_PROJECTS_RESUME, 
  LANGUAGES 
} from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

interface ResumeSectionProps {
  accentColor: string;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ accentColor }) => {
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);

  const handleDownload = () => {
    setIsDownloaded(true);
    setTimeout(() => setIsDownloaded(false), 3000);
    // Trigger window.print() so user can save directly as PDF or print
    window.print();
  };

  return (
    <div className="py-12 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto space-y-12 text-slate-200">
      
      {/* Top Header Section */}
      <ScrollReveal className="space-y-4 border-b border-slate-800/80 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-['Raleway']">
              Resume
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm pt-1">
              {PERSONAL_INFO.title}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPreviewModal(true)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 hover:text-white hover:border-slate-600 transition-all text-xs font-semibold flex items-center gap-2 shadow-lg"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Preview CV</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2.5 rounded-xl text-white transition-all text-xs font-semibold flex items-center gap-2 shadow-xl hover:brightness-110"
              style={{ backgroundColor: accentColor }}
            >
              {isDownloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
              <span>{isDownloaded ? 'Opening PDF...' : 'Download CV'}</span>
            </button>
          </div>
        </div>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-4xl font-normal pt-1">
          {PERSONAL_INFO.bioLong}
        </p>
      </ScrollReveal>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        {/* Left Column (5 Cols) */}
        <div className="lg:col-span-5 space-y-10">
          
          {/* Summary / Contact */}
          <ScrollReveal delay={100} className="space-y-4">
            <h3 className="text-2xl font-bold text-white font-['Raleway'] tracking-wide">
              Summary
            </h3>

            <div className="relative pl-6 space-y-3">
              <div 
                className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-950"
                style={{ borderColor: accentColor }}
              />

              <h4 className="text-base font-bold text-white tracking-wide uppercase">
                {PERSONAL_INFO.name}
              </h4>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                {PERSONAL_INFO.bioShort}
              </p>

              <div className="space-y-2 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-3.5 h-3.5" style={{ color: accentColor }} />
                  <span>{PERSONAL_INFO.city}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5" style={{ color: accentColor }} />
                  <span>{PERSONAL_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-2.5 whitespace-nowrap">
                  <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                  <span className="whitespace-nowrap">{PERSONAL_INFO.email}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Education */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white font-['Raleway'] tracking-wide">
              Education
            </h3>

            <div className="space-y-6">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="relative pl-6 space-y-1">
                  <div 
                    className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-950"
                    style={{ borderColor: accentColor }}
                  />

                  <h4 className="text-sm sm:text-base font-bold text-white tracking-wide uppercase">
                    {edu.degree}
                  </h4>

                  <div className="text-xs font-semibold" style={{ color: accentColor }}>
                    {edu.period}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 italic">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Skills & Proficiency Levels */}
          <div className="space-y-4">
            <div className="relative pl-6 flex items-center">
              <div 
                className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-950"
                style={{ borderColor: accentColor }}
              />
              <h3 className="text-2xl font-bold text-white font-['Raleway'] tracking-wide">
                Core Skills & Proficiency
              </h3>
            </div>

            {/* Linear Progress Bars for Resume Skills */}
            <div className="space-y-3 bg-slate-900/60 border border-slate-800/80 rounded-xl p-4">
              {SKILLS.map((skill) => (
                <div key={skill.name} className="space-y-1 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-200">{skill.name}</span>
                    <span className="font-bold text-white font-mono">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: `${skill.level}%`,
                        backgroundColor: accentColor,
                        boxShadow: `0 0 8px ${accentColor}60`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {CORE_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-800 text-slate-300 text-[11px] font-medium hover:border-slate-700 hover:text-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="space-y-4">
            <div className="relative pl-6 flex items-center">
              <div 
                className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-950"
                style={{ borderColor: accentColor }}
              />
              <h3 className="text-2xl font-bold text-white font-['Raleway'] tracking-wide">
                Tools & Technologies
              </h3>
            </div>

            <div className="space-y-3 pt-1">
              {TOOLS_AND_TECHNOLOGIES.map((tool) => (
                <div key={tool.category} className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3.5 text-xs">
                  <span className="font-bold text-white block pb-1">{tool.category}:</span>
                  <span className="text-slate-300 leading-relaxed">{tool.items}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-3">
            <div className="relative pl-6 flex items-center">
              <div 
                className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-950"
                style={{ borderColor: accentColor }}
              />
              <h3 className="text-2xl font-bold text-white font-['Raleway'] tracking-wide">
                Languages
              </h3>
            </div>

            <div className="flex gap-4 pt-1">
              {LANGUAGES.map((lang) => (
                <span key={lang} className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-medium">
                  {lang}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (7 Cols): Professional Experience & Selected Projects */}
        <div className="lg:col-span-7 space-y-12">
          
          {/* Professional Experience */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white font-['Raleway'] tracking-wide">
              Professional Experience
            </h3>

            <div className="space-y-8">
              {EXPERIENCES.map((exp) => (
                <div key={exp.role} className="relative pl-6 space-y-2">
                  <div 
                    className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-950"
                    style={{ borderColor: accentColor }}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm sm:text-base font-bold text-white tracking-wide uppercase">
                      {exp.role} — <span className="text-slate-300 font-medium normal-case">{exp.company}</span>
                    </h4>
                    <span className="text-xs font-semibold" style={{ color: accentColor }}>
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 italic">
                    {exp.location}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                    {exp.description.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="inline-block w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: accentColor }} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Projects */}
          <div className="space-y-6 pt-4 border-t border-slate-800/80">
            <h3 className="text-2xl font-bold text-white font-['Raleway'] tracking-wide">
              Selected Projects
            </h3>

            <div className="space-y-6">
              {SELECTED_PROJECTS_RESUME.map((proj) => (
                <div key={proj.title} className="relative pl-6 space-y-1.5">
                  <div 
                    className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-950"
                    style={{ borderColor: accentColor }}
                  />

                  <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                    {proj.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* CV Preview Modal (Paper / Document View matching user's PDF resume) */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl relative flex flex-col">
            
            {/* Top Modal Toolbar */}
            <div className="sticky top-0 z-20 bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-slate-200 font-semibold text-sm">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Resume Preview — {PERSONAL_INFO.name}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                
                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Document Paper Container */}
            <div className="p-6 sm:p-12 bg-white text-slate-900 font-sans space-y-6 text-sm leading-normal selection:bg-cyan-100">
              
              {/* Document Header */}
              <div className="text-center space-y-1.5 pb-2">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 uppercase font-['Raleway']">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 tracking-wide">
                  {PERSONAL_INFO.title}
                </p>
                <p className="text-xs text-slate-600 font-medium">
                  {PERSONAL_INFO.city} • {PERSONAL_INFO.phone} • {PERSONAL_INFO.email}
                </p>
              </div>

              <hr className="border-slate-800 border-t-2 my-2" />

              {/* PROFESSIONAL SUMMARY */}
              <div className="space-y-1.5">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Professional Summary
                </h2>
                <p className="text-xs text-slate-800 text-justify leading-relaxed">
                  {PERSONAL_INFO.bioLong}
                </p>
              </div>

              <hr className="border-slate-300 border-t" />

              {/* CORE SKILLS */}
              <div className="space-y-1.5">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Core Skills
                </h2>
                <p className="text-xs text-slate-800 leading-relaxed font-medium">
                  {CORE_SKILLS.join(' • ')}
                </p>
              </div>

              <hr className="border-slate-300 border-t" />

              {/* TOOLS & TECHNOLOGIES */}
              <div className="space-y-1.5">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Tools & Technologies
                </h2>
                <div className="space-y-1 text-xs text-slate-800">
                  {TOOLS_AND_TECHNOLOGIES.map((t) => (
                    <div key={t.category}>
                      <span className="font-bold">{t.category}: </span>
                      <span>{t.items}</span>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="border-slate-300 border-t" />

              {/* PROFESSIONAL EXPERIENCE */}
              <div className="space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Professional Experience
                </h2>

                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.role} className="space-y-1 text-xs">
                      <div className="flex justify-between items-baseline font-bold text-slate-900">
                        <span>{exp.role} — <span className="font-semibold">{exp.company}</span></span>
                        <span className="italic text-slate-700">{exp.period}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 italic">{exp.location}</p>
                      <ul className="list-disc list-inside space-y-0.5 text-slate-800 pt-0.5">
                        {exp.description.map((bullet, idx) => (
                          <li key={idx} className="leading-snug">{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="border-slate-300 border-t" />

              {/* SELECTED PROJECTS */}
              <div className="space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Selected Projects
                </h2>

                <div className="space-y-2.5">
                  {SELECTED_PROJECTS_RESUME.map((proj) => (
                    <div key={proj.title} className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900">• {proj.title}</p>
                      <p className="text-slate-800 leading-relaxed pl-3">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="border-slate-300 border-t" />

              {/* EDUCATION */}
              <div className="space-y-2">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Education
                </h2>

                <div className="space-y-1.5">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="flex justify-between items-baseline text-xs text-slate-800">
                      <div>
                        <span className="font-bold text-slate-900">{edu.degree}</span>
                        <p className="text-slate-600 italic text-[11px]">{edu.institution}</p>
                      </div>
                      <span className="font-semibold text-slate-700 italic">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="border-slate-300 border-t" />

              {/* LANGUAGES */}
              <div className="space-y-1">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Languages
                </h2>
                <p className="text-xs text-slate-800 font-medium">
                  • {LANGUAGES.join(' • ')}
                </p>
              </div>

            </div>

            {/* Bottom Modal Actions */}
            <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl text-white text-xs font-semibold flex items-center gap-2 hover:brightness-110 shadow-lg"
                style={{ backgroundColor: accentColor }}
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save as PDF</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
