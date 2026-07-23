import React, { useState } from 'react';
import { 
  Layout, 
  Sparkles, 
  Video, 
  Palette, 
  Bot, 
  Camera, 
  Check, 
  ArrowRight,
  X,
  Send
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { ServiceItem } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface ServicesSectionProps {
  accentColor: string;
  onInquire: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ accentColor, onInquire }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-8 h-8" />;
      case 'Sparkles': return <Sparkles className="w-8 h-8" />;
      case 'Video': return <Video className="w-8 h-8" />;
      case 'Palette': return <Palette className="w-8 h-8" />;
      case 'Bot': return <Bot className="w-8 h-8" />;
      case 'Camera': return <Camera className="w-8 h-8" />;
      default: return <Layout className="w-8 h-8" />;
    }
  };

  return (
    <div className="py-16 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto space-y-12">
      {/* Section Header */}
      <ScrollReveal className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="h-[3px] w-12 rounded-full" style={{ backgroundColor: accentColor }} />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide uppercase font-['Raleway']">
            Services
          </h2>
        </div>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
          Creative UI/UX design, vibe coding, motion graphics, visual branding, and AI media production tailored for modern digital experiences.
        </p>
      </ScrollReveal>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, idx) => (
          <ScrollReveal
            key={service.title}
            delay={idx * 80}
            duration={600}
            distance={24}
            className="bg-slate-900/50 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-8 space-y-6 transition-all duration-300 hover:translate-y-[-6px] shadow-xl group flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Icon */}
              <div 
                className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center transition-colors group-hover:bg-slate-800"
                style={{ color: accentColor }}
              >
                {renderServiceIcon(service.iconName)}
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors font-['Raleway']">
                {service.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {service.description}
              </p>

              {/* Features List */}
              <ul className="space-y-2 pt-2 border-t border-slate-800/60">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action */}
            <button
              onClick={() => setSelectedService(service)}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-2 border border-slate-700/60"
            >
              <span>Service Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </ScrollReveal>
        ))}
      </div>

      {/* Service Detail / Inquiry Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl p-8 shadow-2xl relative space-y-6">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800 hover:bg-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-slate-800 text-white" style={{ color: accentColor }}>
                {renderServiceIcon(selectedService.iconName)}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-['Raleway']">{selectedService.title}</h3>
                <p className="text-xs text-slate-400">Professional Engineering Service</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedService.description}
            </p>

            <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Deliverables Included</h4>
              <ul className="space-y-2 pt-1">
                {selectedService.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onInquire(title);
                }}
                className="w-full py-3.5 rounded-xl font-semibold text-white text-sm transition-all flex items-center justify-center gap-2 shadow-xl hover:brightness-110"
                style={{ backgroundColor: accentColor }}
              >
                <Send className="w-4 h-4" />
                <span>Inquire About {selectedService.title}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
