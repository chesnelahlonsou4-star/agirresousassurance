import { useLanguage } from '../context/LanguageContext';
import { FileText, SearchCheck, UserCheck, CheckCircle2 } from 'lucide-react';

export function ProcessSection() {
  const { t } = useLanguage();

  const steps = [
    {
      number: 1,
      icon: FileText,
      title: t('step_1_title'),
      description: t('step_1_desc'),
      color: "text-[#F39C12] border-[#F39C12]/40 bg-[#F39C12]/10"
    },
    {
      number: 2,
      icon: SearchCheck,
      title: t('step_2_title'),
      description: t('step_2_desc'),
      color: "text-[#1ABC9C] border-[#1ABC9C]/40 bg-[#1ABC9C]/10"
    },
    {
      number: 3,
      icon: UserCheck,
      title: t('step_3_title'),
      description: t('step_3_desc'),
      color: "text-[#7EC8E3] border-[#2980B9]/40 bg-[#2980B9]/10"
    },
    {
      number: 4,
      icon: CheckCircle2,
      title: t('step_4_title'),
      description: t('step_4_desc'),
      color: "text-[#F1C40F] border-[#F1C40F]/40 bg-[#F1C40F]/10"
    }
  ];

  return (
    <section id="comment" className="py-24 px-4 md:px-8 bg-[#0B1F3A] relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#1A4B8C]/30 border border-[#2980B9]/50 text-[#7EC8E3] text-xs font-bold tracking-widest uppercase mb-3">
            {t('process_label')}
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-black text-white">
            {t('process_title')} <span className="text-[#1ABC9C]">{t('process_title_highlight')}</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#1ABC9C] to-[#F39C12] mx-auto rounded-full my-4" />
          <p className="text-white/60 text-sm sm:text-base">
            {t('process_sub')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step) => {
            const IconComp = step.icon;
            return (
              <div
                key={step.number}
                className="bg-[#132d52]/50 border border-[#2980B9]/30 rounded-2xl p-6 relative flex flex-col justify-between hover:border-[#F39C12]/50 hover:-translate-y-1.5 transition-all shadow-xl group"
              >
                <div className="absolute -top-4 -right-2 bg-gradient-to-br from-[#F39C12] to-[#e67e22] text-white font-black text-xs w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                  0{step.number}
                </div>

                <div>
                  <div className={`p-3.5 rounded-2xl border w-fit mb-5 ${step.color}`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3 group-hover:text-[#F39C12] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
