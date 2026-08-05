import { AraLogo } from './AraLogo';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 md:py-0">
      {/* Background Gradients & Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B1F3A] via-[#132d52] to-[#0B1F3A]" />
      
      {/* Radial glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#1A4B8C]/30 blur-[120px]" />
        <div className="absolute top-[10%] right-[-5%] w-[450px] h-[450px] rounded-full bg-[#1ABC9C]/15 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] rounded-full bg-[#F39C12]/12 blur-[100px]" />
      </div>

      {/* Hero background overlay photo */}
      <img
        src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&q=80"
        alt="Équipe ARA"
        className="absolute right-0 top-0 h-full w-full md:w-[52%] object-cover opacity-15 md:opacity-25 pointer-events-none [mask-image:linear-gradient(to_left,rgba(0,0,0,0.85)_0%,transparent_100%)]"
      />

      {/* Floating ARA Logo on right desktop */}
      <div className="hidden lg:block absolute right-[8%] top-1/2 -translate-y-1/2 z-10 animate-float-logo">
        <div className="p-4 bg-[#1A4B8C]/20 backdrop-blur-md rounded-full border border-[#F39C12]/40 shadow-[0_0_50px_rgba(243,156,18,0.2)]">
          <AraLogo size={180} showSubtitle={true} />
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#F39C12]/15 border border-[#F39C12]/50 text-[#F1C40F] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#F39C12]" />
            <span>{t('hero_badge')}</span>
          </div>

          {/* Title */}
          <h1 className="font-playfair text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.15] mb-6">
            {t('hero_title_1')} <span className="text-[#1ABC9C]">{t('hero_title_2')}</span><br />
            <span className="text-[#F39C12]">{t('hero_title_3')}</span>
          </h1>

          {/* Subtitle / Paragraph */}
          <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
            {t('hero_desc')}
            <strong className="text-[#F1C40F] font-semibold">
              {t('hero_desc_highlight')}
            </strong>
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#register/step1"
              className="bg-gradient-to-r from-[#F39C12] to-[#e67e22] text-white font-extrabold px-8 py-4 rounded-full text-base shadow-[0_8px_28px_rgba(243,156,18,0.4)] hover:-translate-y-1 transition-all text-center flex items-center justify-center gap-2 group"
            >
              <span>{t('hero_btn_apply')}</span>
            </a>
            <a
              href="#comment"
              className="bg-white/10 hover:bg-white/15 border-2 border-white/30 hover:border-[#1ABC9C] text-white hover:text-[#1ABC9C] font-bold px-8 py-4 rounded-full text-base transition-all text-center flex items-center justify-center gap-2"
            >
              <span>{t('hero_btn_how')}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

