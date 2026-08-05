import { AraLogo } from './AraLogo';
import { useLanguage } from '../context/LanguageContext';
import { Shield, MapPin, ArrowUp, Lock } from 'lucide-react';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#071526] text-white pt-16 pb-8 border-t-3 border-[#F39C12] relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        
        {/* Col 1: Brand & Slogan */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <AraLogo size={42} showSubtitle />
            <div>
              <div className="font-playfair font-black text-xl text-[#F39C12]">ARA</div>
              <div className="text-[10px] text-white/50 tracking-widest uppercase font-medium">Agir · Résous · Assurance</div>
            </div>
          </div>
          <p className="text-white/70 text-xs sm:text-sm max-w-md leading-relaxed">
            {t('footer_desc')}
          </p>
          <div className="inline-block px-3 py-1 rounded-full bg-[#F39C12]/15 border border-[#F39C12]/40 text-[#F1C40F] text-xs font-semibold italic">
            {t('footer_slogan')}
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div className="space-y-3">
          <h4 className="font-playfair font-bold text-white text-base border-b border-[#F39C12]/40 pb-2 w-fit">
            {t('footer_nav_title')}
          </h4>
          <ul className="space-y-2 text-xs text-white/70">
            <li><a href="#about" className="hover:text-[#F39C12] transition-colors">{t('nav_about')}</a></li>
            <li><a href="#domaines" className="hover:text-[#F39C12] transition-colors">{t('nav_domains')}</a></li>
            <li><a href="#comment" className="hover:text-[#F39C12] transition-colors">{t('nav_process')}</a></li>
            <li><a href="#galerie" className="hover:text-[#F39C12] transition-colors">{t('nav_gallery')}</a></li>
            <li><a href="#contact" className="hover:text-[#F39C12] transition-colors">{t('nav_apply')}</a></li>
          </ul>
        </div>

        {/* Col 3: Informations Officielle */}
        <div className="space-y-3">
          <h4 className="font-playfair font-bold text-white text-base border-b border-[#F39C12]/40 pb-2 w-fit">
            {t('footer_contact_title')}
          </h4>
          <div className="space-y-2.5 text-xs text-white/75">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#1ABC9C]" />
              <span>Portail officiel sécurisé de dépôt de candidatures</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#F39C12]" />
              <span>France & Outre-Mer (Polynésie, Martinique, Guadeloupe, Guyane, Réunion)</span>
            </div>
            <div className="pt-2">
              <button
                onClick={onOpenAdmin}
                className="w-full bg-[#F39C12]/20 hover:bg-[#F39C12]/30 border border-[#F39C12]/50 text-[#F1C40F] font-bold px-3 py-2 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Lock className="w-4 h-4 text-[#F39C12]" />
                <span>Espace Administrateur (Privé)</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#1ABC9C]" />
          <span>© {new Date().getFullYear()} ARA – Agir Résous Assurance. Tous droits réservés. {t('footer_rights')}</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 text-white/60 hover:text-[#F39C12] transition-colors cursor-pointer border border-white/10 px-2.5 py-1 rounded-md text-[11px]"
          >
            <Lock className="w-3.5 h-3.5 text-[#F39C12]" />
            <span>Espace Administration</span>
          </button>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/10 transition-colors cursor-pointer"
          >
            <span>{t('footer_top')}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
