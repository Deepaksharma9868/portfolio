import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Layout, 
  CircleDot, 
  BarChart3, 
  SlidersHorizontal,
  Layers,
  Wrench,
  Cpu,
  Palette,
  Video,
  Search
} from 'lucide-react';
import { SKILLS, TOOLS_AND_TECHNOLOGIES } from '../data/portfolioData';
import { SkillItem } from '../types';

interface SkillsSectionProps {
  accentColor: string;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ accentColor }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'combined' | 'circular' | 'linear'>('combined');
  const [isAnimated, setIsAnimated] = useState<boolean>(false);

  // Trigger animation after mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimated(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Unique categories
  const categories = ['All', ...Array.from(new Set(SKILLS.map(s => s.category)))];

  const filteredSkills = selectedCategory === 'All' 
    ? SKILLS 
    : SKILLS.filter(s => s.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Design': return <Palette className="w-4 h-4" />;
      case 'Vibe Coding': return <Cpu className="w-4 h-4" />;
      case 'Motion': return <Video className="w-4 h-4" />;
      case 'AI Tools': return <Sparkles className="w-4 h-4" />;
      case 'Research': return <Search className="w-4 h-4" />;
      default: return <Wrench className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8 pt-6">
      {/* Section Sub-Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Raleway'] tracking-tight flex items-center gap-2.5">
            <span>Skills & Proficiency</span>
            <span 
              className="px-2.5 py-0.5 text-xs rounded-full font-semibold border bg-slate-900"
              style={{ color: accentColor, borderColor: `${accentColor}40` }}
            >
              {SKILLS.length} Expertise Areas
            </span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 pt-1">
            Visual breakdown of core technical proficiencies, design craft, and vibe coding capabilities.
          </p>
        </div>

        {/* View Switcher Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-slate-900/90 border border-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setViewMode('combined')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'combined' 
                ? 'bg-slate-800 text-white shadow-md' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layout className="w-3.5 h-3.5" />
            <span>Combined</span>
          </button>

          <button
            onClick={() => setViewMode('circular')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'circular' 
                ? 'bg-slate-800 text-white shadow-md' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CircleDot className="w-3.5 h-3.5" />
            <span>Circular</span>
          </button>

          <button
            onClick={() => setViewMode('linear')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'linear' 
                ? 'bg-slate-800 text-white shadow-md' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Linear</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs text-slate-500 font-medium flex items-center gap-1 shrink-0 mr-1">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filter:</span>
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
              selectedCategory === cat
                ? 'text-white shadow-lg'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
            style={
              selectedCategory === cat
                ? { backgroundColor: accentColor, borderColor: accentColor }
                : {}
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {/* VIEW MODE 1: COMBINED (Top Circular Ring Cards + All Linear Bars) */}
      {viewMode === 'combined' && (
        <div className="space-y-10">
          {/* Circular Rings for Top Skills */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center gap-2">
              <CircleDot className="w-4 h-4" style={{ color: accentColor }} />
              <span>Key Skill Matrices (Radial Gauges)</span>
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {filteredSkills.slice(0, 4).map((skill) => (
                <CircularSkillCard 
                  key={skill.name} 
                  skill={skill} 
                  accentColor={accentColor} 
                  isAnimated={isAnimated} 
                />
              ))}
            </div>
          </div>

          {/* Linear Progress Bars for All Skills */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" style={{ color: accentColor }} />
              <span>Detailed Proficiency Breakdown (Linear Bars)</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 bg-slate-900/40 p-5 sm:p-6 rounded-2xl border border-slate-800/80">
              {filteredSkills.map((skill) => (
                <LinearSkillBar 
                  key={skill.name} 
                  skill={skill} 
                  accentColor={accentColor} 
                  isAnimated={isAnimated} 
                  icon={getCategoryIcon(skill.category)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW MODE 2: CIRCULAR GAUGES GRID */}
      {viewMode === 'circular' && (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => (
            <CircularSkillCard 
              key={skill.name} 
              skill={skill} 
              accentColor={accentColor} 
              isAnimated={isAnimated} 
            />
          ))}
        </div>
      )}

      {/* VIEW MODE 3: LINEAR BARS GRID */}
      {viewMode === 'linear' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 bg-slate-900/40 p-5 sm:p-6 rounded-2xl border border-slate-800/80">
          {filteredSkills.map((skill) => (
            <LinearSkillBar 
              key={skill.name} 
              skill={skill} 
              accentColor={accentColor} 
              isAnimated={isAnimated} 
              icon={getCategoryIcon(skill.category)}
            />
          ))}
        </div>
      )}

      {/* Tools & Tech Stack Highlights */}
      <div className="pt-4 border-t border-slate-800/80 space-y-4">
        <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 flex items-center gap-2">
          <Layers className="w-4 h-4" style={{ color: accentColor }} />
          <span>Tools & Workflow Ecosystem</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TOOLS_AND_TECHNOLOGIES.map((tech) => (
            <div 
              key={tech.category}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700/80 transition-all space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
                  {tech.category}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Verified Stack</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                {tech.items}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Animated Circular Skill Card Component (SVG Radial Progress Ring)          */
/* -------------------------------------------------------------------------- */

interface CircularSkillCardProps {
  skill: SkillItem;
  accentColor: string;
  isAnimated: boolean;
}

const CircularSkillCard: React.FC<CircularSkillCardProps> = ({ skill, accentColor, isAnimated }) => {
  const [currentLevel, setCurrentLevel] = useState<number>(0);

  // SVG dimensions
  const radius = 38;
  const strokeWidth = 7;
  const circumference = 2 * Math.PI * radius; // ~238.76
  
  // Dash offset
  const strokeDashoffset = isAnimated 
    ? circumference - (skill.level / 100) * circumference 
    : circumference;

  // Counter animation
  useEffect(() => {
    if (!isAnimated) return;
    const duration = 1200;
    const steps = 25;
    const stepTime = duration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      setCurrentLevel(Math.min(Math.round(skill.level * progress), skill.level));
      if (step >= steps) clearInterval(interval);
    }, stepTime);

    return () => clearInterval(interval);
  }, [isAnimated, skill.level]);

  return (
    <div className="bg-slate-900/80 border border-slate-800/90 hover:border-slate-700/90 rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center space-y-3 transition-all hover:-translate-y-1 shadow-lg group">
      
      {/* Category Tag */}
      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded-full border border-slate-800">
        {skill.category}
      </span>

      {/* SVG Radial Gauge */}
      <div className="relative w-24 h-24 flex items-center justify-center my-1">
        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
          {/* Background Ring */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#1e293b"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Animated Progress Ring */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={accentColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0px 0px 6px ${accentColor}60)`
            }}
          />
        </svg>

        {/* Center Percentage Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl font-extrabold text-white tracking-tight font-mono">
            {currentLevel}%
          </span>
        </div>
      </div>

      {/* Skill Name */}
      <h5 className="text-xs sm:text-sm font-bold text-slate-200 line-clamp-2 leading-snug group-hover:text-white transition-colors">
        {skill.name}
      </h5>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Animated Linear Skill Bar Component                                        */
/* -------------------------------------------------------------------------- */

interface LinearSkillBarProps {
  skill: SkillItem;
  accentColor: string;
  isAnimated: boolean;
  icon: React.ReactNode;
}

const LinearSkillBar: React.FC<LinearSkillBarProps> = ({ skill, accentColor, isAnimated, icon }) => {
  const [currentLevel, setCurrentLevel] = useState<number>(0);

  useEffect(() => {
    if (!isAnimated) return;
    const duration = 1200;
    const steps = 25;
    const stepTime = duration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      setCurrentLevel(Math.min(Math.round(skill.level * progress), skill.level));
      if (step >= steps) clearInterval(interval);
    }, stepTime);

    return () => clearInterval(interval);
  }, [isAnimated, skill.level]);

  return (
    <div className="space-y-2">
      {/* Label and Percentage */}
      <div className="flex justify-between items-center text-xs sm:text-sm">
        <span className="font-semibold text-slate-200 flex items-center gap-2">
          <span className="p-1 rounded bg-slate-800 text-slate-400 shrink-0">
            {icon}
          </span>
          <span className="line-clamp-1">{skill.name}</span>
        </span>

        <div className="flex items-center gap-2 shrink-0 ml-2">
          <span className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/50">
            {skill.category}
          </span>
          <span className="font-bold font-mono text-white text-xs sm:text-sm">
            {currentLevel}%
          </span>
        </div>
      </div>

      {/* Linear Bar Track */}
      <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800 shadow-inner relative">
        <div 
          className="h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
          style={{ 
            width: isAnimated ? `${skill.level}%` : '0%',
            backgroundColor: accentColor,
            boxShadow: `0 0 10px ${accentColor}80`
          }}
        >
          {/* Shimmer Tip Effect */}
          <div className="absolute top-0 right-0 bottom-0 w-3 bg-white/40 blur-[1px]" />
        </div>
      </div>
    </div>
  );
};
