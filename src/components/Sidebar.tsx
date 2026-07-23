import React from 'react';
import { 
  Home, 
  User, 
  FileText, 
  LayoutGrid, 
  Server, 
  Mail, 
  Twitter, 
  Facebook, 
  Instagram, 
  Github, 
  Linkedin,
  X
} from 'lucide-react';
import { NavSection } from '../types';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

// Imported generated avatar photo
import avatarPhoto from '../assets/images/herophoto.png';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  accentColor: string;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  accentColor,
  isOpenMobile = false,
  onCloseMobile
}) => {
  const renderSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Twitter': return <Twitter className="w-4 h-4" />;
      case 'Facebook': return <Facebook className="w-4 h-4" />;
      case 'Instagram': return <Instagram className="w-4 h-4" />;
      case 'Github': return <Github className="w-4 h-4" />;
      case 'Linkedin': return <Linkedin className="w-4 h-4" />;
      case 'Behance': return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 7h-7V5h7v2zm-1.708 11.233c-1.077.728-2.529 1.01-4.148 1.01-2.221 0-3.957-.696-5.116-2.046-1.121-1.309-1.611-3.136-1.611-5.412 0-2.203.582-4.041 1.787-5.32 1.229-1.303 2.924-1.928 5.101-1.928 2.053 0 3.659.588 4.747 1.733 1.097 1.152 1.579 2.766 1.579 4.887v1.173h-9.139c.078 1.332.502 2.302 1.258 2.898.746.588 1.758.85 2.986.85 1.396 0 2.433-.306 3.109-.915.352-.317.652-.756.883-1.304l2.564.874c-.58 1.488-1.583 2.585-2.999 3.295zm-6.236-7.868h5.289c-.068-1.026-.398-1.783-.984-2.247-.573-.454-1.373-.672-2.383-.672-1.002 0-1.815.228-2.395.694-.572.46-.889 1.205-.989 2.225zm-8.835 7.887h-5.221v-12.5h5.539c1.996 0 3.421.411 4.225 1.218.736.738 1.12 1.745 1.12 2.955 0 1.096-.328 1.986-.988 2.628-.431.42-.998.718-1.705.892 1.014.223 1.8.621 2.327 1.189.605.651.921 1.554.921 2.668 0 1.455-.478 2.597-1.422 3.38-.936.776-2.321 1.17-4.108 1.17zm-2.261-7.607h2.203c.895 0 1.531-.174 1.889-.516.347-.332.531-.818.531-1.428 0-.617-.181-1.088-.535-1.393-.363-.314-.993-.467-1.874-.467h-2.214v3.804zm0 5.485h2.47c.928 0 1.6-.192 1.996-.568.388-.369.593-.918.593-1.614 0-.712-.206-1.258-.604-1.609-.395-.348-1.084-.518-2.039-.518h-2.416v4.309z"/>
        </svg>
      );
      default: return <User className="w-4 h-4" />;
    }
  };

  const navItems = [
    { id: 'home' as NavSection, label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'about' as NavSection, label: 'About', icon: <User className="w-5 h-5" /> },
    { id: 'resume' as NavSection, label: 'Resume', icon: <FileText className="w-5 h-5" /> },
    { id: 'portfolio' as NavSection, label: 'Portfolio', icon: <LayoutGrid className="w-5 h-5" /> },
    { id: 'services' as NavSection, label: 'Services', icon: <Server className="w-5 h-5" /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpenMobile && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Main Sidebar Panel */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-[300px] bg-[#040b14] text-slate-200 border-r border-slate-800/60
        flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-in-out
        ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Mobile Close Button */}
        <button 
          onClick={onCloseMobile}
          className="lg:hidden absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800/80 rounded-full"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Profile Header */}
        <div className="pt-8 px-6 text-center">
          <div className="relative inline-block group">
            <div className="w-32 h-32 mx-auto rounded-full p-1.5 bg-[#141c2b] shadow-2xl overflow-hidden border-2 border-slate-700/60 transition-transform duration-500 group-hover:scale-105">
              <img 
                src={avatarPhoto} 
                alt={PERSONAL_INFO.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <span className="absolute bottom-1 right-2 w-4 h-4 bg-emerald-500 border-2 border-[#040b14] rounded-full" title="Available for work" />
          </div>

          <h1 className="mt-4 text-2xl font-bold text-white tracking-wide font-['Raleway']">
            {PERSONAL_INFO.name}
          </h1>

          {/* Social Icons */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={link.name}
                className="w-9 h-9 rounded-full bg-[#141c2b] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
                style={{
                  hoverBackgroundColor: accentColor
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = accentColor)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#141c2b')}
              >
                {renderSocialIcon(link.icon)}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-8 px-4 flex-1">
          <ul className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onSelectSection(item.id);
                      if (onCloseMobile) onCloseMobile();
                    }}
                    className={`
                      w-full flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                      ${isActive 
                        ? 'text-white bg-slate-800/70 shadow-sm' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/40'}
                    `}
                    style={{
                      color: isActive ? accentColor : undefined
                    }}
                  >
                    <span style={{ color: isActive ? accentColor : 'currentColor' }}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}

            {/* Contact Nav Item */}
            <li>
              <button
                onClick={() => {
                  onSelectSection('contact');
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`
                  w-full flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                  ${activeSection === 'contact' 
                    ? 'text-white bg-slate-800/70 shadow-sm' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'}
                `}
                style={{
                  color: activeSection === 'contact' ? accentColor : undefined
                }}
              >
                <span style={{ color: activeSection === 'contact' ? accentColor : 'currentColor' }}>
                  <Mail className="w-5 h-5" />
                </span>
                <span>Contact</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-6 text-center text-xs text-slate-500 border-t border-slate-800/40">
          <p>© 2026 <span className="text-slate-300 font-medium">Deepak Sharma</span></p>
          <p className="mt-1 text-[11px] text-slate-600">Visual Designer & UI/UX Specialist</p>
        </div>
      </aside>
    </>
  );
};
