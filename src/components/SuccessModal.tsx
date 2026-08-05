import { useLanguage } from '../context/LanguageContext';
import { CheckCircle, X } from 'lucide-react';

interface SuccessModalProps {
  onClose: () => void;
}

export function SuccessModal({ onClose }: SuccessModalProps) {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-gradient-to-br from-[#0d2847] to-[#132d52] border-2 border-[#F39C12] rounded-3xl p-6 sm:p-8 max-w-lg w-full text-center relative shadow-[0_20px_60px_rgba(243,156,18,0.3)]">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 bg-gradient-to-br from-[#F39C12] to-[#1ABC9C] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce">
          <CheckCircle className="w-9 h-9 text-white" />
        </div>

        <h3 className="font-playfair font-black text-2xl text-white mb-3">
          {t('modal_success_title')}
        </h3>

        <p className="text-white/80 text-sm leading-relaxed mb-6">
          {t('modal_success_desc')}
        </p>

        <div className="bg-[#0B1F3A]/80 border border-white/10 rounded-2xl p-4 mb-6 text-xs text-white/70">
          <p className="font-medium text-white/90 leading-relaxed">
            Votre dossier est désormais enregistré sous forme confidentielle. Vous pouvez consulter les détails de votre candidature à tout moment si vous êtes l'administrateur.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl text-xs transition-colors cursor-pointer"
        >
          Fermer la fenêtre
        </button>

      </div>
    </div>
  );
}
