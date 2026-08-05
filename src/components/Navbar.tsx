import { useState } from 'react';
import { AraLogo } from './AraLogo';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Globe, Lock, Send } from 'lucide-react';

interface NavbarProps {
  onOpenAdmin?: () => void;
}

export function Navbar({ onOpenAdmin }: NavbarProps) {
  const { t, isGoogleTranslated, activeTranslationTag } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: t('nav_about'), href: '#about' },
    { name: t('nav_domains'), href: '#domaines' },
    { name: t('nav_process'), href: '#comment' },
    { name: t('nav_gallery'), href: '#galerie' },
    { name: t('nav_apply'), href: '#register/step1' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Top Google Translate Banner if #googtrans in URL */}
      {isGoogleTranslated && (
        <div className="bg-[#1A4B8C] text-white py-1.5 px-4 text-xs text-center font-semibold flex items-center justify-center gap-2 border-b border-[#F39C12]/30">
          <Globe className="w-3.5 h-3.5 text-[#F39C12]" />
          <span>Traduction Google Translate active : Mode {activeTranslationTag || 'FR'}</span>
          <span className="text-white/40">|</span>
          <a href="#register/step1" className="underline text-[#F1C40F] hover:text-white">Formulaire Étape 1</a>
        </div>
      )}

      <nav className="bg-[#0B1F3A]/95 backdrop-blur-md border-b-3 border-[#F39C12] px-4 md:px-8 py-3 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group text-left">
            <AraLogo size={46} />
            <div>
              <div className="font-playfair font-bold text-lg md:text-xl text-[#F39C12] leading-tight group-hover:text-[#F1C40F] transition-colors">
                ARA
              </div>
              <div className="text-[10px] md:text-[11px] text-white/60 tracking-[2px] uppercase font-medium">
                Agir · Résous · Assurance
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/85 hover:text-[#F39C12] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Button, Admin Access & Language Selector */}
          <div className="hidden sm:flex items-center gap-3">
            <LanguageSelector />

            <a
              href="#register/step1"
              className="bg-gradient-to-r from-[#F39C12] to-[#e67e22] text-white font-extrabold px-4 py-2.5 rounded-full text-xs xl:text-sm flex items-center gap-2 shadow-[0_4px_18px_rgba(243,156,18,0.4)] hover:-translate-y-0.5 transition-transform"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>{t('nav_apply')}</span>
            </a>

            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                title="Accès Administrateur - Consulter les candidatures"
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white/90 hover:text-[#F39C12] font-semibold p-2.5 rounded-full text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4 text-[#F39C12]" />
                <span className="hidden xl:inline text-xs">Espace Administrateur</span>
              </button>
            )}
          </div>

          {/* Mobile Buttons */}
          <div className="flex sm:hidden items-center gap-2">
            <LanguageSelector />
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                title="Espace Admin"
                className="text-[#F39C12] bg-white/10 p-2 rounded-lg cursor-pointer"
              >
                <Lock className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white/90 hover:text-[#F39C12] p-2 focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B1F3A] border-b border-white/10 px-4 py-6 mt-3 space-y-4 rounded-b-2xl animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-white/90 hover:text-[#F39C12] font-semibold text-base py-1"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#register/step1"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-gradient-to-r from-[#F39C12] to-[#e67e22] text-white font-extrabold px-5 py-3 rounded-full text-sm flex items-center justify-center gap-2.5 shadow-[0_4px_18px_rgba(243,156,18,0.4)]"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>{t('nav_apply')}</span>
            </a>
            {onOpenAdmin && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="w-full bg-white/10 border border-white/20 text-[#F39C12] font-bold px-5 py-2.5 rounded-full text-xs flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Espace Administrateur (Liste des candidats)</span>
              </button>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}


