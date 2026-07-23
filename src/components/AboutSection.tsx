import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  Smile, 
  FolderCheck, 
  Headphones, 
  Award,
  Sparkles
} from 'lucide-react';
import { PERSONAL_INFO, STATS } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';
import { SkillsSection } from './SkillsSection';

// Avatar photo import
import avatarPhoto from '../assets/images/herophoto.png';

interface AboutSectionProps {
  accentColor: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ accentColor }) => {
  const [animatedStats, setAnimatedStats] = useState<number[]>(STATS.map(() => 0));

  // Count up stats animation
  useEffect(() => {
    const duration = 1500;
    const steps = 30;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setAnimatedStats(
        STATS.map((stat) => Math.floor(stat.value * Math.min(progress, 1)))
      );

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const renderStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smile': return <Smile className="w-7 h-7" />;
      case 'FolderCheck': return <FolderCheck className="w-7 h-7" />;
      case 'Headphones': return <Headphones className="w-7 h-7" />;
      case 'Award': return <Award className="w-7 h-7" />;
      default: return <Sparkles className="w-7 h-7" />;
    }
  };

  const col1Details = [
    { label: "Birthday:", value: PERSONAL_INFO.birthday },
    { label: "Phone:", value: PERSONAL_INFO.phone },
    { label: "City:", value: PERSONAL_INFO.city },
  ];

  const col2Details = [
    { label: "Age:", value: PERSONAL_INFO.age.toString() },
    { label: "Degree:", value: PERSONAL_INFO.degree },
    { label: "Email:", value: PERSONAL_INFO.email },
    { label: "Freelance:", value: PERSONAL_INFO.freelance },
  ];

  return (
    <div className="py-12 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto space-y-12 text-slate-200">
      
      {/* Section Header */}
      <ScrollReveal className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-['Raleway']">
            About
          </h2>
          <div 
            className="h-1 w-12 rounded-full" 
            style={{ backgroundColor: accentColor }} 
          />
        </div>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-5xl">
          Creative UI/UX and Interaction Designer with a strong foundation in user-centred design, visual storytelling, and digital experience craft. Skilled in translating complex requirements into clean, accessible designs — and bringing ideas to life rapidly through AI-driven, prompt-to-UI workflows.
        </p>
      </ScrollReveal>

      {/* Main Content Grid: Image + Details */}
      <ScrollReveal delay={150} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
        
        {/* Left Column Image */}
        <div className="md:col-span-4">
          <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900/80 shadow-2xl">
            <img 
              src={avatarPhoto} 
              alt={PERSONAL_INFO.name}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover rounded-lg aspect-[4/5]"
            />
          </div>
        </div>

        {/* Right Column Content */}
        <div className="md:col-span-8 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Raleway'] tracking-tight">
            UI/UX Designer & Interaction Designer.
          </h3>

          <p className="text-slate-300 italic text-sm sm:text-base leading-relaxed">
            Designing intuitive interfaces across web and mobile using Figma, Adobe XD, and the Adobe Creative Suite, and shipping production-ready UI through AI-driven tools like Cursor, Lovable, Framer, and v0.
          </p>

          {/* Details 2-Column List with Chevron right icons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 pt-1 text-xs sm:text-sm">
            {/* Column 1 */}
            <div className="space-y-3">
              {col1Details.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <ChevronRight 
                    className="w-4 h-4 shrink-0 transition-transform" 
                    style={{ color: accentColor }} 
                  />
                  <span className="font-bold text-white shrink-0">{item.label}</span>
                  <span className="text-slate-300 whitespace-nowrap">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="space-y-3">
              {col2Details.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <ChevronRight 
                    className="w-4 h-4 shrink-0 transition-transform" 
                    style={{ color: accentColor }} 
                  />
                  <span className="font-bold text-white shrink-0">{item.label}</span>
                  <span className="text-slate-300 whitespace-nowrap">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Committed to delivering impactful, data-informed digital experiences that are as functional as they are beautiful. Skilled in translating user research and brand requirements into clear wireframes, interactive prototypes, scalable design systems, and responsive layouts.
            </p>
          </div>
        </div>

      </ScrollReveal>

      {/* Skills Section with Animated Circular Gauges & Linear Progress Bars */}
      <ScrollReveal delay={200}>
        <SkillsSection accentColor={accentColor} />
      </ScrollReveal>

    </div>
  );
};

