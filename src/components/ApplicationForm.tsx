import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { COUNTRIES } from '../data/countries';
import { Candidature } from '../types';
import { Send, ArrowRight, ArrowLeft, CheckCircle2, User, MapPin, Briefcase, FileText, Upload, ShieldCheck, Sparkles } from 'lucide-react';

interface ApplicationFormProps {
  onSuccess: () => void;
}

export function ApplicationForm({ onSuccess }: ApplicationFormProps) {
  const { t, isGoogleTranslated, activeTranslationTag } = useLanguage();

  const [currentStep, setCurrentStep] = useState<number>(1);

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    cp: '',
    ville: '',
    adresse: '',
    pays: 'Polynésie française',
    profession: '',
    email: '',
    telephone: '',
    domaine: 'Commerce & Distribution',
    projet: '',
    montant: '2 000 000 XPF - 5 000 000 XPF (16 800€ - 42 000€)',
    fileName: '',
    termsAccepted: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);

  useEffect(() => {
    // Synchronize URL hash with current step if requested, e.g. #register/step1 or #step1
    const hash = window.location.hash;
    if (hash.includes('step1')) setCurrentStep(1);
    else if (hash.includes('step2')) setCurrentStep(2);
    else if (hash.includes('step3')) setCurrentStep(3);
    else if (hash.includes('step4')) setCurrentStep(4);
  }, []);

  const updateStepInUrl = (step: number) => {
    setCurrentStep(step);
    setStepError(null);
    const transPart = activeTranslationTag ? `#googtrans(${activeTranslationTag.toLowerCase()})` : '';
    window.history.replaceState(null, '', `#register/step${step}${transPart}`);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, fileName: e.target.files![0].name }));
    }
  };

  const validateCurrentStep = (step: number): boolean => {
    setStepError(null);
    if (step === 1) {
      if (!formData.nom.trim() || !formData.prenom.trim() || !formData.email.trim()) {
        setStepError('Veuillez remplir tous les champs obligatoires (Nom, Prénom, E-mail).');
        return false;
      }
      if (!formData.email.includes('@')) {
        setStepError('Veuillez entrer une adresse e-mail valide.');
        return false;
      }
    } else if (step === 2) {
      if (!formData.adresse.trim() || !formData.cp.trim() || !formData.ville.trim() || !formData.pays.trim()) {
        setStepError('Veuillez renseigner votre adresse, code postal, ville et pays.');
        return false;
      }
    } else if (step === 3) {
      if (!formData.profession.trim() || !formData.projet.trim()) {
        setStepError('Veuillez préciser votre profession et décrire brièvement votre projet.');
        return false;
      }
    } else if (step === 4) {
      if (!formData.termsAccepted) {
        setStepError('Veuillez accepter l\'engagement d\'exactitude des données pour valider votre dossier.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateCurrentStep(currentStep)) {
      updateStepInUrl(currentStep + 1);
      const formEl = document.getElementById('contact');
      if (formEl) formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      updateStepInUrl(currentStep - 1);
      const formEl = document.getElementById('contact');
      if (formEl) formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep(4)) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const existing: Candidature[] = JSON.parse(localStorage.getItem('ara_candidatures') || '[]');
      const newCand: Candidature = {
        id: Date.now().toString(),
        nom: formData.nom,
        prenom: formData.prenom,
        cp: formData.cp,
        ville: formData.ville,
        adresse: formData.adresse,
        pays: formData.pays,
        profession: formData.profession,
        email: formData.email,
        telephone: formData.telephone,
        domaine: formData.domaine,
        projet: formData.projet,
        montant: formData.montant,
        fileName: formData.fileName,
        status: 'pending',
        date: new Date().toLocaleDateString('fr-FR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      localStorage.setItem('ara_candidatures', JSON.stringify([newCand, ...existing]));
      setIsSubmitting(false);
      onSuccess();

      // Reset form
      setFormData({
        nom: '',
        prenom: '',
        cp: '',
        ville: '',
        adresse: '',
        pays: 'Polynésie française',
        profession: '',
        email: '',
        telephone: '',
        domaine: 'Commerce & Distribution',
        projet: '',
        montant: '2 000 000 XPF - 5 000 000 XPF (16 800€ - 42 000€)',
        fileName: '',
        termsAccepted: false
      });
      setCurrentStep(1);
    }, 800);
  };

  const steps = [
    { number: 1, label: 'Informations', icon: User },
    { number: 2, label: 'Localisation', icon: MapPin },
    { number: 3, label: 'Projet & Montant', icon: Briefcase },
    { number: 4, label: 'Validation', icon: FileText },
  ];

  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-[#0B1F3A] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#1A4B8C]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A4B8C]/30 border border-[#2980B9]/50 text-[#7EC8E3] text-xs font-bold tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F39C12]" />
            <span>Portail d'inscription officiel • ARA</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-black text-white">
            {t('form_title')} <span className="text-[#F39C12]">{t('form_title_highlight')}</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#F39C12] via-[#1ABC9C] to-[#2980B9] mx-auto rounded-full my-4" />
          <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto">
            {t('form_sub')}
          </p>

          {/* Google Translate notification badge if translated */}
          {isGoogleTranslated && (
            <div className="mt-4 inline-flex items-center gap-2 bg-[#F39C12]/20 border border-[#F39C12]/50 text-[#F1C40F] text-xs font-semibold px-4 py-2 rounded-full">
              <span>🌐 Traduction Google Translate active ({activeTranslationTag || 'FR'})</span>
            </div>
          )}
        </div>

        {/* Step Progress Tracker */}
        <div className="bg-[#132d52]/80 border border-[#2980B9]/40 rounded-3xl p-4 sm:p-6 mb-8 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-extrabold text-[#F39C12] uppercase tracking-wider">
              Étape {currentStep} sur 4
            </span>
            <span className="text-xs text-white/60 font-medium">
              Progression : {currentStep * 25}%
            </span>
          </div>

          {/* Progress Bar Line */}
          <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden mb-6">
            <div
              className="bg-gradient-to-r from-[#F39C12] via-[#1ABC9C] to-[#25D366] h-full transition-all duration-500 rounded-full"
              style={{ width: `${currentStep * 25}%` }}
            />
          </div>

          {/* Step Badges Grid */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {steps.map((s) => {
              const Icon = s.icon;
              const isActive = s.number === currentStep;
              const isCompleted = s.number < currentStep;

              return (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => {
                    if (s.number < currentStep || validateCurrentStep(currentStep)) {
                      updateStepInUrl(s.number);
                    }
                  }}
                  className={`flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 p-2 sm:p-3 rounded-2xl transition-all text-center sm:text-left cursor-pointer border ${
                    isActive
                      ? 'bg-[#F39C12] border-[#F1C40F] text-black shadow-[0_0_20px_rgba(243,156,18,0.4)] font-bold'
                      : isCompleted
                      ? 'bg-[#1ABC9C]/20 border-[#1ABC9C] text-[#1ABC9C]'
                      : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    isActive
                      ? 'bg-black text-[#F39C12]'
                      : isCompleted
                      ? 'bg-[#1ABC9C] text-black'
                      : 'bg-white/10 text-white/60'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : s.number}
                  </div>
                  <div className="hidden md:block">
                    <div className="text-xs font-bold leading-tight">{s.label}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Container */}
        <form
          onSubmit={handleSubmit}
          className="bg-gradient-to-br from-[#132d52] via-[#0B1F3A] to-[#070f1e] border-2 border-[#2980B9]/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative"
        >
          {/* Error Banner */}
          {stepError && (
            <div className="mb-6 bg-[#E74C3C]/20 border border-[#E74C3C] text-[#FF6B6B] px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-3 animate-fadeIn">
              <span className="text-lg">⚠️</span>
              <span>{stepError}</span>
            </div>
          )}

          {/* STEP 1: Informations Personnelles */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-white/10 pb-4 mb-2">
                <h3 className="text-xl font-bold font-playfair text-[#F39C12] flex items-center gap-2">
                  <User className="w-5 h-5 text-[#F39C12]" />
                  Étape 1 : Vos Informations Personnelles
                </h3>
                <p className="text-xs text-white/60 mt-1">
                  Renseignez votre identité et vos coordonnées directes pour vous recontacter.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white text-xs font-bold mb-2">
                    {t('form_nom')}
                  </label>
                  <input
                    type="text"
                    name="nom"
                    required
                    value={formData.nom}
                    onChange={handleChange}
                    placeholder="Nom de famille"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-bold mb-2">
                    {t('form_prenom')}
                  </label>
                  <input
                    type="text"
                    name="prenom"
                    required
                    value={formData.prenom}
                    onChange={handleChange}
                    placeholder="Prénom"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white text-xs font-bold mb-2">
                    {t('form_email')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="exemple@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-bold mb-2">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    required
                    value={formData.telephone}
                    onChange={handleChange}
                    placeholder="+33 6 12 34 56 78 / +689..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Coordonnées & Localisation */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-white/10 pb-4 mb-2">
                <h3 className="text-xl font-bold font-playfair text-[#1ABC9C] flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#1ABC9C]" />
                  Étape 2 : Votre Adresse & Localisation
                </h3>
                <p className="text-xs text-white/60 mt-1">
                  Sélectionnez votre pays d'implantation pour attribuer votre dossier au comité correspondant.
                </p>
              </div>

              <div>
                <label className="block text-white text-xs font-bold mb-2">
                  {t('form_adresse')}
                </label>
                <input
                  type="text"
                  name="adresse"
                  required
                  value={formData.adresse}
                  onChange={handleChange}
                  placeholder="Rue, N°, Résidence..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-white text-xs font-bold mb-2">
                    {t('form_cp')}
                  </label>
                  <input
                    type="text"
                    name="cp"
                    required
                    value={formData.cp}
                    onChange={handleChange}
                    placeholder="98713 / 75000..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-white text-xs font-bold mb-2">
                    {t('form_ville')}
                  </label>
                  <input
                    type="text"
                    name="ville"
                    required
                    value={formData.ville}
                    onChange={handleChange}
                    placeholder="Papeete, Paris, Nouméa..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white text-xs font-bold mb-2">
                  {t('form_pays')}
                </label>
                <select
                  name="pays"
                  required
                  value={formData.pays}
                  onChange={handleChange}
                  className="w-full bg-[#132d52] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                >
                  <option value="">{t('form_pays_placeholder')}</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* STEP 3: Projet & Financement */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-white/10 pb-4 mb-2">
                <h3 className="text-xl font-bold font-playfair text-[#7EC8E3] flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#7EC8E3]" />
                  Étape 3 : Votre Projet & Financement souhaité
                </h3>
                <p className="text-xs text-white/60 mt-1">
                  Décrivez les objectifs majeurs de votre projet et la tranche budgétaire nécessaire.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white text-xs font-bold mb-2">
                    {t('form_profession')}
                  </label>
                  <input
                    type="text"
                    name="profession"
                    required
                    value={formData.profession}
                    onChange={handleChange}
                    placeholder="Entrepreneur, Artisan, Salarié..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white text-xs font-bold mb-2">
                    Secteur d'activité *
                  </label>
                  <select
                    name="domaine"
                    value={formData.domaine}
                    onChange={handleChange}
                    className="w-full bg-[#132d52] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                  >
                    <option value="Agriculture & Élevage">🌱 Agriculture & Élevage</option>
                    <option value="Commerce & Distribution">🛍️ Commerce & Distribution</option>
                    <option value="Construction & BTP">🏗️ Construction & BTP</option>
                    <option value="Technologie & Numérique">💻 Technologie & Numérique</option>
                    <option value="Éducation & Formation">🎓 Éducation & Formation</option>
                    <option value="Santé & Bien-être">🏥 Santé & Bien-être</option>
                    <option value="Arts & Culture">🎨 Arts & Culture</option>
                    <option value="Environnement & Énergie">⚡ Environnement & Énergie</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-white text-xs font-bold mb-2">
                  {t('form_montant')}
                </label>
                <select
                  name="montant"
                  value={formData.montant}
                  onChange={handleChange}
                  className="w-full bg-[#132d52] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors"
                >
                  <option value="500 000 XPF - 2 000 000 XPF (4 200€ - 16 800€)">500 000 XPF - 2 000 000 XPF (4 200€ - 16 800€)</option>
                  <option value="2 000 000 XPF - 5 000 000 XPF (16 800€ - 42 000€)">2 000 000 XPF - 5 000 000 XPF (16 800€ - 42 000€)</option>
                  <option value="5 000 000 XPF - 15 000 000 XPF (42 000€ - 126 000€)">5 000 000 XPF - 15 000 000 XPF (42 000€ - 126 000€)</option>
                  <option value="15 000 000 XPF - 35 000 000 XPF (126 000€ - 294 000€)">15 000 000 XPF - 35 000 000 XPF (126 000€ - 294 000€)</option>
                </select>
              </div>

              <div>
                <label className="block text-white text-xs font-bold mb-2">
                  {t('form_projet')}
                </label>
                <textarea
                  name="projet"
                  required
                  rows={4}
                  value={formData.projet}
                  onChange={handleChange}
                  placeholder={t('form_projet_placeholder')}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F39C12] transition-colors resize-none"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Validation & Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-white/10 pb-4 mb-2">
                <h3 className="text-xl font-bold font-playfair text-[#F1C40F] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#F1C40F]" />
                  Étape 4 : Récapitulatif & Confirmation finale
                </h3>
                <p className="text-xs text-white/60 mt-1">
                  Vérifiez vos informations avant l'envoi définitif à notre comité d'attribution.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 text-xs text-white/90">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-b border-white/10 pb-3">
                  <div><strong>Nom & Prénom :</strong> {formData.nom} {formData.prenom}</div>
                  <div><strong>E-mail :</strong> {formData.email}</div>
                  <div><strong>Téléphone :</strong> {formData.telephone || 'Non renseigné'}</div>
                  <div><strong>Profession :</strong> {formData.profession}</div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-b border-white/10 pb-3">
                  <div><strong>Adresse :</strong> {formData.adresse}, {formData.cp} {formData.ville}</div>
                  <div><strong>Pays :</strong> {formData.pays}</div>
                </div>
                <div>
                  <strong>Secteur & Montant :</strong> <span className="text-[#F39C12] font-bold">{formData.domaine}</span> — <span className="text-[#1ABC9C] font-bold">{formData.montant}</span>
                </div>
                <div className="pt-1">
                  <strong>Description synthétique du projet :</strong>
                  <p className="mt-1 bg-black/30 p-3 rounded-xl italic text-white/80 line-clamp-3">
                    "{formData.projet}"
                  </p>
                </div>
              </div>

              {/* Optional Document Upload */}
              <div className="bg-white/5 border border-dashed border-[#2980B9]/60 rounded-2xl p-5 text-center">
                <Upload className="w-8 h-8 text-[#7EC8E3] mx-auto mb-2" />
                <div className="text-xs font-bold text-white mb-1">
                  Joindre un document de présentation (Optionnel)
                </div>
                <p className="text-[11px] text-white/50 mb-3">
                  Business plan, devis, pièce d'identité ou dossier projet (PDF, JPG - max 10MB)
                </p>
                <label className="inline-flex items-center gap-2 bg-[#1A4B8C]/40 border border-[#2980B9] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer hover:bg-[#1A4B8C] transition-colors">
                  <span>{formData.fileName ? `Fichier joint : ${formData.fileName}` : 'Choisir un fichier'}</span>
                  <input type="file" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>

              {/* Agreement Checkbox */}
              <label className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 cursor-pointer">
                <input
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 rounded border-white/30 text-[#F39C12] focus:ring-[#F39C12] accent-[#F39C12]"
                />
                <span className="text-xs text-white/80 leading-relaxed">
                  J'atteste sur l'honneur l'exactitude des informations transmises et j'autorise le comité ARA à analyser mon dossier en toute confidentialité conformément à notre charte éthique.
                </span>
              </label>
            </div>
          )}

          {/* Navigation & Submit Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-8 gap-4">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Précédent</span>
              </button>
            ) : <div />}

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-gradient-to-r from-[#F39C12] to-[#e67e22] text-white font-extrabold px-8 py-3.5 rounded-xl text-xs sm:text-sm shadow-[0_6px_20px_rgba(243,156,18,0.4)] hover:scale-[1.02] transition-all cursor-pointer flex items-center gap-2 ml-auto"
              >
                <span>Suivant</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-to-r from-[#25D366] via-[#1ABC9C] to-[#25D366] text-black font-black px-8 py-4 rounded-xl text-sm sm:text-base shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center gap-2 ml-auto"
              >
                {isSubmitting ? (
                  <span>Validation en cours...</span>
                ) : (
                  <>
                    <span>✦ Soumettre mon dossier ARA</span>
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

