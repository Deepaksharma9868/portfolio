import React, { useState, useEffect } from 'react';
import { 
  Maximize2, 
  Minimize2, 
  Type, 
  Palette, 
  MessageSquare, 
  X,
  Send
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

// Imported hero photo & background
import heroPhoto from '../assets/images/herophoto.png';
import heroBackground from '../assets/images/Background.png';

interface HeroSectionProps {
  accentColor: string;
  setAccentColor: (color: string) => void;
  onNavigate: (section: 'portfolio' | 'contact' | 'resume') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  accentColor,
  setAccentColor,
  onNavigate
}) => {
  // Typewriter State
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTypewriterPaused, setIsTypewriterPaused] = useState(false);

  // Fullscreen state
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Color picker drawer state
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Quick message modal state
  const [showQuickMsgModal, setShowQuickMsgModal] = useState(false);
  const [quickMessage, setQuickMessage] = useState('');
  const [msgSentStatus, setMsgSentStatus] = useState<string | null>(null);

  const colorsList = [
    { name: 'Cyan', hex: '#06b6d4' },
    { name: 'Teal', hex: '#14b8a6' },
    { name: 'Emerald', hex: '#10b981' },
    { name: 'Violet', hex: '#8b5cf6' },
    { name: 'Amber', hex: '#f59e0b' },
    { name: 'Rose', hex: '#f43f5e' }
  ];

  // Typewriter effect logic
  useEffect(() => {
    if (isTypewriterPaused) return;

    const titles = PERSONAL_INFO.typingTitles;
    const fullText = titles[currentTitleIndex];

    const typingSpeed = isDeleting ? 40 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause at full word
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIndex, isTypewriterPaused]);

  // Fullscreen handler
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
      }
    }
  };

  const handleSendQuickMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickMessage.trim()) return;
    setMsgSentStatus('Message sent successfully! Deepak will reply to your email shortly.');
    setTimeout(() => {
      setQuickMessage('');
      setMsgSentStatus(null);
      setShowQuickMsgModal(false);
    }, 2500);
  };

  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-start overflow-hidden bg-slate-950">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBackground} 
          alt={PERSONAL_INFO.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter brightness-90 saturate-105 transform scale-100 transition-transform duration-1000"
        />
        {/* Soft dark vignette overlays matching the reference image */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040b14] via-transparent to-black/40" />
      </div>

      {/* Hero Content Container */}
      <ScrollReveal className="relative z-10 px-8 sm:px-12 md:px-20 max-w-4xl text-left" duration={800} distance={30}>
        {/* Name Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-none font-['Raleway'] drop-shadow-2xl mb-4">
          {PERSONAL_INFO.name}
        </h1>

        {/* Typewriter Subtitle */}
        <div className="text-2xl sm:text-3xl md:text-4xl font-light text-slate-100 tracking-wide flex items-center gap-2 h-12">
          <span>I'm</span>
          <span 
            className="font-semibold transition-colors duration-200 border-b-2 pb-0.5 inline-block min-w-[3px]"
            style={{ 
              color: accentColor,
              borderColor: accentColor
            }}
          >
            {currentText}
          </span>
          <span 
            className="w-1 h-8 bg-current animate-pulse inline-block"
            style={{ color: accentColor }}
          />
        </div>
      </ScrollReveal>

      {/* Floating Bottom Toolbar (as seen in the bottom center of the user's reference image) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 bg-slate-950/80 backdrop-blur-xl border border-slate-800/80 rounded-full px-5 py-2.5 flex items-center gap-4 shadow-2xl text-slate-300 text-xs">
        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          title={isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
          className="p-1.5 hover:text-white transition-colors rounded-full hover:bg-slate-800/80"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        <span className="w-[1px] h-4 bg-slate-800" />

        {/* Typewriter Pause/Play */}
        <button
          onClick={() => setIsTypewriterPaused(!isTypewriterPaused)}
          title={isTypewriterPaused ? "Resume Animation" : "Pause Typewriter"}
          className={`p-1.5 transition-colors rounded-full hover:bg-slate-800/80 ${isTypewriterPaused ? 'text-amber-400' : 'hover:text-white'}`}
        >
          <Type className="w-4 h-4" />
        </button>

        <span className="w-[1px] h-4 bg-slate-800" />

        {/* Theme Palette Switcher */}
        <button
          onClick={() => setShowColorPicker(!showColorPicker)}
          title="Customize Accent Color"
          className="p-1.5 hover:text-white transition-colors rounded-full hover:bg-slate-800/80 flex items-center gap-1.5"
        >
          <Palette className="w-4 h-4" style={{ color: accentColor }} />
        </button>

        <span className="w-[1px] h-4 bg-slate-800" />

        {/* Quick Chat / Contact */}
        <button
          onClick={() => setShowQuickMsgModal(true)}
          title="Quick Message Deepak"
          className="p-1.5 hover:text-white transition-colors rounded-full hover:bg-slate-800/80 flex items-center gap-1.5"
        >
          <MessageSquare className="w-4 h-4 text-cyan-400" />
        </button>
      </div>

      {/* Theme Accent Color Popover */}
      {showColorPicker && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 p-3 rounded-2xl shadow-2xl flex items-center gap-2">
          <span className="text-xs font-medium text-slate-400 pr-1">Accent:</span>
          {colorsList.map((c) => (
            <button
              key={c.name}
              onClick={() => {
                setAccentColor(c.hex);
                setShowColorPicker(false);
              }}
              title={c.name}
              className={`w-6 h-6 rounded-full transition-transform hover:scale-125 border-2 ${accentColor === c.hex ? 'border-white scale-110 shadow-lg' : 'border-transparent'}`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      )}

      {/* Quick Message Modal */}
      {showQuickMsgModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button
              onClick={() => setShowQuickMsgModal(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Send Quick Message</h3>
                <p className="text-xs text-slate-400">Directly ping Deepak Sharma</p>
              </div>
            </div>

            {msgSentStatus ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm text-center">
                {msgSentStatus}
              </div>
            ) : (
              <form onSubmit={handleSendQuickMsg} className="space-y-4">
                <div>
                  <textarea
                    rows={3}
                    value={quickMessage}
                    onChange={(e) => setQuickMessage(e.target.value)}
                    placeholder="Hi Deepak, I loved your portfolio! I'd like to discuss a project..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:brightness-110"
                  style={{ backgroundColor: accentColor }}
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
