import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { Language } from '../data/translations';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t, isRTL } = useLanguage();
  const location = useLocation();
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navItems = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.products, path: '/products' },
    { name: t.nav.about, path: '/about' },
    { name: t.nav.contact, path: '/contact' },
  ];

  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <nav className={cn(
      'fixed w-full z-50 transition-all duration-300',
      isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-sm py-4'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn("flex justify-between items-center", isRTL ? "flex-row-reverse" : "flex-row")}>
          <Link to="/" className={cn("flex items-center space-x-2", isRTL ? "space-x-reverse" : "space-x-2")}>
            <div className="w-10 h-10 bg-primary-600 rounded flex items-center justify-center text-white font-bold text-xl">
              L
            </div>
            <span className="font-bold text-xl text-primary-900 hidden sm:block">LeadTech Solution</span>
          </Link>

          {/* Desktop Nav */}
          <div className={cn("hidden md:flex items-center space-x-8", isRTL ? "space-x-reverse" : "space-x-8")}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary-600',
                  location.pathname === item.path ? 'text-primary-600' : 'text-slate-600'
                )}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Language Dropdown */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-1 text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{currentLang.name}</span>
                <ChevronDown className={cn("w-3 h-3 transition-transform", isLangOpen && "rotate-180")} />
              </button>
              
              {isLangOpen && (
                <div className={cn(
                  "absolute top-full mt-2 w-40 bg-white border border-slate-100 rounded-xl shadow-xl py-2 z-50",
                  isRTL ? "left-0" : "right-0"
                )}>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={cn(
                        "w-full px-4 py-2 text-left text-sm hover:bg-slate-50 transition-colors flex items-center justify-between",
                        language === lang.code ? "text-primary-600 font-bold" : "text-slate-600",
                        isRTL && "text-right flex-row-reverse"
                      )}
                    >
                      <span>{lang.name}</span>
                      <span className="text-base">{lang.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className={cn("md:hidden flex items-center space-x-4", isRTL ? "space-x-reverse" : "space-x-4")}>
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="p-2 text-slate-600 hover:text-primary-600"
              >
                <Globe className="w-5 h-5" />
              </button>
              {isLangOpen && (
                <div className={cn(
                  "absolute top-full mt-2 w-40 bg-white border border-slate-100 rounded-xl shadow-xl py-2 z-50",
                  isRTL ? "left-0" : "right-0"
                )}>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={cn(
                        "w-full px-4 py-2 text-left text-sm hover:bg-slate-50 transition-colors flex items-center justify-between",
                        language === lang.code ? "text-primary-600 font-bold" : "text-slate-600",
                        isRTL && "text-right flex-row-reverse"
                      )}
                    >
                      <span>{lang.name}</span>
                      <span className="text-base">{lang.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-primary-600"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'block px-3 py-2 rounded-md text-base font-medium transition-colors',
                  location.pathname === item.path
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-slate-600 hover:bg-slate-50',
                  isRTL && "text-right"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
