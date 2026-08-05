import { useLanguage } from '../context/LanguageContext';
import { Quote, Star } from 'lucide-react';

export function TestimonialSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24 px-4 md:px-8 bg-gradient-to-br from-[#132d52] via-[#0B1F3A] to-[#132d52] relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#1A4B8C]/30 border border-[#2980B9]/50 text-[#7EC8E3] text-xs font-bold tracking-widest uppercase mb-3">
            {t('testi_label')}
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-black text-white">
            {t('testi_title')} <span className="text-[#F39C12]">{t('testi_title_highlight')}</span>
          </h2>
        </div>

        <div className="relative bg-[#0B1F3A]/80 border-2 border-[#F39C12]/40 rounded-3xl p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <Quote className="absolute top-6 left-6 w-12 h-12 text-[#F39C12]/20" />
          
          <div className="flex items-center justify-center gap-1 mb-6 text-[#F1C40F]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#F1C40F]" />
            ))}
          </div>

          <p className="text-white/90 text-sm sm:text-lg italic leading-relaxed text-center mb-8 relative z-10">
            "{t('testi_quote')}"
          </p>

          <div className="text-center pt-6 border-t border-white/10">
            <h3 className="font-playfair font-bold text-white text-lg">
              {t('testi_author')}
            </h3>
            <p className="text-[#1ABC9C] text-xs font-semibold mt-1">
              {t('testi_role')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
