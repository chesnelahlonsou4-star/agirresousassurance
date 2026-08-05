import { useLanguage } from '../context/LanguageContext';

export function Ticker() {
  const { t } = useLanguage();

  const items = [
    t('ticker_1'),
    t('ticker_2'),
    t('ticker_3'),
    t('ticker_4'),
    t('ticker_5')
  ];

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-[#132d52] via-[#1A4B8C] to-[#1ABC9C] py-3.5 border-y-2 border-[#F39C12] shadow-lg">
      <div className="flex whitespace-nowrap animate-ticker">
        {/* Render multiple times for continuous loop */}
        {[...items, ...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center">
            <span className="text-white font-extrabold text-sm md:text-base px-6 tracking-wide">
              {text}
            </span>
            <span className="text-[#F39C12] text-lg px-2">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
