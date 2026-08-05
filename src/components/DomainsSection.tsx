import { useLanguage } from '../context/LanguageContext';
import { Sprout, ShoppingBag, Building2, Laptop, GraduationCap, HeartPulse, Palette, Zap } from 'lucide-react';

export function DomainsSection() {
  const { t } = useLanguage();

  const domains = [
    { title: t('dom_1'), icon: Sprout, color: 'text-[#1ABC9C] bg-[#1ABC9C]/10 border-[#1ABC9C]/30' },
    { title: t('dom_2'), icon: ShoppingBag, color: 'text-[#F39C12] bg-[#F39C12]/10 border-[#F39C12]/30' },
    { title: t('dom_3'), icon: Building2, color: 'text-[#7EC8E3] bg-[#2980B9]/10 border-[#2980B9]/30' },
    { title: t('dom_4'), icon: Laptop, color: 'text-[#9B59B6] bg-[#9B59B6]/10 border-[#9B59B6]/30' },
    { title: t('dom_5'), icon: GraduationCap, color: 'text-[#F1C40F] bg-[#F1C40F]/10 border-[#F1C40F]/30' },
    { title: t('dom_6'), icon: HeartPulse, color: 'text-[#E74C3C] bg-[#E74C3C]/10 border-[#E74C3C]/30' },
    { title: t('dom_7'), icon: Palette, color: 'text-[#E67E22] bg-[#E67E22]/10 border-[#E67E22]/30' },
    { title: t('dom_8'), icon: Zap, color: 'text-[#2ECC71] bg-[#2ECC71]/10 border-[#2ECC71]/30' },
  ];

  return (
    <section id="domaines" className="py-24 px-4 md:px-8 bg-gradient-to-b from-[#0B1F3A] to-[#132d52]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#1A4B8C]/30 border border-[#2980B9]/50 text-[#7EC8E3] text-xs font-bold tracking-widest uppercase mb-3">
            {t('domains_label')}
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-black text-white">
            {t('domains_title')} <span className="text-[#F39C12]">{t('domains_title_highlight')}</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#F39C12] to-[#2980B9] mx-auto rounded-full my-4" />
          <p className="text-white/60 text-sm sm:text-base">
            {t('domains_sub')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {domains.map((dom, idx) => {
            const IconComp = dom.icon;
            return (
              <div
                key={idx}
                className="bg-[#0B1F3A]/70 border border-[#2980B9]/20 rounded-2xl p-6 hover:border-[#F39C12]/60 hover:-translate-y-1.5 transition-all duration-300 shadow-xl group flex flex-col items-center text-center"
              >
                <div className={`p-4 rounded-2xl border mb-4 group-hover:scale-110 transition-transform ${dom.color}`}>
                  <IconComp className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-white text-base group-hover:text-[#F39C12] transition-colors">
                  {dom.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
