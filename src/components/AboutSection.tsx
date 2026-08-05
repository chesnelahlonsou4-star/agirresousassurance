import { useLanguage } from '../context/LanguageContext';

export function AboutSection() {
  const { t } = useLanguage();

  const tags = [
    { label: t('about_tag_1'), bg: 'bg-[#F39C12]/15 border-[#F39C12]/40 text-[#F1C40F]' },
    { label: t('about_tag_2'), bg: 'bg-[#1ABC9C]/15 border-[#1ABC9C]/40 text-[#1ABC9C]' },
    { label: t('about_tag_3'), bg: 'bg-[#2980B9]/15 border-[#2980B9]/40 text-[#7EC8E3]' },
    { label: t('about_tag_4'), bg: 'bg-[#E74C3C]/15 border-[#E74C3C]/40 text-[#FF9999]' },
  ];

  return (
    <section id="about" className="py-24 px-4 md:px-8 bg-gradient-to-br from-[#132d52] via-[#0B1F3A] to-[#0d2440] relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left: Image Stack */}
        <div className="relative h-[380px] sm:h-[420px] w-full max-w-md mx-auto lg:max-w-none">
          <img
            src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&q=80"
            alt="Solidarité et entraide"
            className="w-[75%] h-[320px] sm:h-[360px] object-cover rounded-2xl border-3 border-[#2980B9] shadow-[0_20px_55px_rgba(41,128,185,0.25)] absolute left-0 top-0"
          />
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80"
            alt="Réunion d'équipe"
            className="w-[55%] h-[200px] sm:h-[235px] object-cover rounded-2xl border-3 border-[#1ABC9C] shadow-[0_16px_40px_rgba(26,188,156,0.2)] absolute right-0 bottom-0"
          />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-[#F39C12] to-[#e67e22] text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-full shadow-[0_8px_24px_rgba(243,156,18,0.5)] whitespace-nowrap flex items-center gap-2">
            <span>{t('about_badge')}</span>
          </div>
        </div>

        {/* Right: Info */}
        <div>
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#1A4B8C]/30 border border-[#2980B9]/50 text-[#7EC8E3] text-xs font-bold tracking-widest uppercase mb-4">
            {t('about_label')}
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl font-black text-white leading-tight mb-6">
            {t('about_title')} <span className="text-[#F39C12]">{t('about_title_highlight')}</span>
          </h2>

          <div className="space-y-4 text-white/80 text-sm sm:text-base leading-relaxed">
            <p>{t('about_p1')}</p>
            <p>{t('about_p2')}</p>
            <p>{t('about_p3')}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2.5 mt-8">
            {tags.map((tag) => (
              <span
                key={tag.label}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-transform hover:-translate-y-0.5 cursor-default ${tag.bg}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
