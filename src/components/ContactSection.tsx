import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Copy,
  Check,
  Mail
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

interface ContactSectionProps {
  accentColor: string;
  prefillSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ accentColor, prefillSubject = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: prefillSubject || '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && PERSONAL_INFO.email) {
      navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1200);
  };

  const contactInfo = [
    {
      title: "Location",
      value: PERSONAL_INFO.city,
      subtitle: "Open to global remote & onsite roles",
      icon: <MapPin className="w-6 h-6" />
    },
    {
      title: "Call / WhatsApp",
      value: PERSONAL_INFO.phone,
      subtitle: "Direct telephone & messaging",
      icon: <Phone className="w-6 h-6" />
    },
    {
      title: "Working Hours",
      value: "Mon - Fri: 9am - 8pm",
      subtitle: "India Standard Time (IST / GMT +5:30)",
      icon: <Clock className="w-6 h-6" />
    }
  ];

  return (
    <div className="py-16 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto space-y-12">
      {/* Section Header */}
      <ScrollReveal className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="h-[3px] w-12 rounded-full" style={{ backgroundColor: accentColor }} />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide uppercase font-['Raleway']">
            Contact
          </h2>
        </div>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
          Interested in starting a new project, hiring for a full stack engineering role, or discussing custom software solutions? Get in touch today.
        </p>
      </ScrollReveal>

      {/* Info Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {contactInfo.map((info, idx) => (
          <ScrollReveal
            key={info.title}
            delay={idx * 70}
            duration={550}
            distance={20}
            className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-6 space-y-3 shadow-xl hover:border-slate-700/80 transition-all duration-300"
          >
            <div className="p-3 rounded-xl bg-slate-800/80 w-fit" style={{ color: accentColor }}>
              {info.icon}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">{info.title}</h3>
              <p className="text-xs sm:text-sm lg:text-[13px] xl:text-sm font-semibold text-white mt-1 whitespace-nowrap overflow-hidden text-ellipsis" title={info.value}>{info.value}</p>
              <p className="text-xs text-slate-500 mt-1">{info.subtitle}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Map & Contact Form Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Visual Map Card */}
        <ScrollReveal delay={150} className="lg:col-span-5 bg-slate-900/50 border border-slate-800/80 rounded-3xl p-6 shadow-2xl space-y-4 relative overflow-hidden h-full flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white font-['Raleway'] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400" />
              <span>Based in {PERSONAL_INFO.city}</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Available for remote engineering projects globally across US, European, Asian, and Australian timezones.
            </p>
          </div>

          {/* Map Image Graphic */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video my-4 group">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80" 
              alt="Location map"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-75 contrast-125 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-cyan-950/20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-cyan-500 border-2 border-white shadow-xl"></span>
              </span>
              <span className="mt-2 text-[10px] font-bold text-white bg-slate-900/90 px-2.5 py-1 rounded-full border border-slate-700 backdrop-blur-md">
                Deepak's Studio
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 text-xs text-slate-300 flex items-center justify-between gap-3 relative">
            <div>
              <p className="font-semibold text-white flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>Direct Email:</span>
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-cyan-400 font-medium text-xs sm:text-sm">{PERSONAL_INFO.email}</span>
                <button
                  onClick={handleCopyEmail}
                  className={`p-1.5 rounded-lg border transition-all inline-flex items-center justify-center shrink-0 ${
                    copied
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                      : 'bg-slate-900 hover:bg-slate-800 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                  title="Copy Email Address"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Column: Contact Form */}
        <ScrollReveal delay={250} className="lg:col-span-7 bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-white font-['Raleway']">Send a Message</h3>
            <p className="text-xs text-slate-400">Fill in the details below to start a conversation.</p>
          </div>

          {submitSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-start gap-3 animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Message sent successfully!</p>
                <p className="text-xs text-emerald-300/80 mt-0.5">
                  Thank you for reaching out. Deepak Sharma will respond to your email ({formData.email || 'provided address'}) shortly.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="sarah@company.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Inquiry / Job Opportunity"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Message *</label>
              <textarea
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project goals, timelines, or technology requirements..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl font-bold text-white text-sm transition-all flex items-center justify-center gap-2 shadow-xl hover:brightness-110 disabled:opacity-50"
              style={{ backgroundColor: accentColor }}
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </ScrollReveal>
      </div>

      {/* Floating Toast Feedback for Copied Email */}
      {copied && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-emerald-500/50 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-full">
            <Check className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">Email Copied to Clipboard!</p>
            <p className="text-[11px] text-slate-400 font-mono mt-0.5">{PERSONAL_INFO.email}</p>
          </div>
        </div>
      )}
    </div>
  );
};
