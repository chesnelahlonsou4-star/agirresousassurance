import { useLanguage } from '../context/LanguageContext';

export function StatsSection() {
  const { t } = useLanguage();

  const stats = [
    { number: "500+", label: t('stat_1_label'), colorClass: "text-[#F39C12]" },
    { number: "15+", label: t('stat_2_label'), colorClass: "text-[#1ABC9C]" },
    { number: "98%", label: t('stat_3_label'), colorClass: "text-[#7EC8E3]" },
    { number: "48h", label: t('stat_4_label'), colorClass: "text-[#F1C40F]" },
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-[#0B1F3A] relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#1A4B8C]/30 border border-[#2980B9]/50 text-[#7EC8E3] text-xs font-bold tracking-widest uppercase mb-3">
            {t('stats_label')}
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-black text-white">
            {t('stats_title')}
          </h2>
          <p className="text-white/60 text-sm sm:text-base mt-2">
            {t('stats_sub')}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#132d52]/60 border border-[#2980B9]/30 rounded-2xl p-6 text-center hover:border-[#F39C12]/50 hover:-translate-y-1 transition-all shadow-xl"
            >
              <div className={`font-playfair text-4xl sm:text-5xl font-black mb-2 ${stat.colorClass}`}>
                {stat.number}
              </div>
              <div className="text-white/80 font-bold text-xs sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
