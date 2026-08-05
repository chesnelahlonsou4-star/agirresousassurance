import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import { Globe, ChevronDown } from 'lucide-react';

const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
];

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-[#1A4B8C]/25 hover:bg-[#1A4B8C]/40 border border-[#2980B9]/40 hover:border-[#F39C12] text-white px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shadow-sm"
        title="Sélectionnez votre langue / Select language / Sprache wählen"
      >
        <Globe className="w-3.5 h-3.5 text-[#F39C12]" />
        <span className="text-sm">{currentLang.flag}</span>
        <span className="uppercase text-white/90">{currentLang.code}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-white/60 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-[#0d2847] border border-[#F39C12]/40 rounded-2xl shadow-2xl py-2 z-50 backdrop-blur-md animate-fadeIn">
          <div className="px-3 py-1 text-[10px] uppercase font-bold text-[#F39C12] tracking-wider border-b border-white/10 mb-1">
            Langue / Language
          </div>
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between hover:bg-white/10 transition-colors ${
                language === lang.code ? 'text-[#F39C12] bg-[#F39C12]/10' : 'text-white/80'
              }`}
            >
              <div className="flex items-center gap-2">
                <span>{lang.flag}</span>
                <span>{lang.label}</span>
              </div>
              {language === lang.code && <span className="text-xs">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
