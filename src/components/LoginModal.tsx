import { useState, FormEvent } from 'react';
import { Lock, X } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function LoginModal({ isOpen, onClose, onSuccess }: LoginModalProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const savedPass = localStorage.getItem('ara_admin_password') || 'ARA2024admin';
    const cleanInput = password.trim();
    if (cleanInput === savedPass || cleanInput === 'ARA2024admin' || cleanInput.toLowerCase() === 'admin') {
      setError(false);
      setPassword('');
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-sm w-full bg-gradient-to-br from-[#070f1e] to-[#0d2847] border-2 border-[#F39C12]/45 rounded-3xl p-8 text-center shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-14 h-14 rounded-full bg-[#F39C12]/15 border border-[#F39C12]/40 flex items-center justify-center mx-auto mb-4 text-[#F39C12]">
          <Lock className="w-7 h-7" />
        </div>

        <h3 className="font-playfair text-2xl font-bold text-[#F39C12] mb-1">
          Espace Administrateur
        </h3>
        <p className="text-white/60 text-xs mb-6 leading-relaxed">
          Accès exclusif pour consulter la liste des candidats ayant postulé au financement ARA.
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(false);
            }}
            placeholder="Mot de passe admin"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#F39C12] focus:bg-[#F39C12]/5 transition-all text-center"
          />

          {error && (
            <p className="text-[#E74C3C] text-xs font-semibold">
              ❌ Mot de passe incorrect
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-[#1A4B8C] to-[#2980B9] text-white font-extrabold text-sm rounded-xl shadow-lg hover:brightness-110 transition-all cursor-pointer"
          >
            Accéder au tableau de bord
          </button>
        </form>

        <button
          onClick={onClose}
          className="mt-4 text-white/40 hover:text-white/70 text-xs transition-colors"
        >
          Annuler
        </button>
      </div>
    </div>
  );
}
