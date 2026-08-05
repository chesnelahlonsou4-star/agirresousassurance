import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CollaborationItem } from '../types';
import { Maximize2, X, MapPin, Calendar, Handshake } from 'lucide-react';

export function GallerySection() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<CollaborationItem | null>(null);

  const collaborations: CollaborationItem[] = [
    {
      id: 'collab-1',
      url: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=800&q=80',
      title: 'Signature du partenariat micro-crédit solidaire',
      category: 'partnerships',
      partnerName: 'Fondation Espoir & Développement',
      description: 'Alliance stratégique accordant une enveloppe de 150 000 € aux coopératives agricoles locales.',
      date: 'Novembre 2024',
      location: 'Dakar, Sénégal'
    },
    {
      id: 'collab-2',
      url: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80',
      title: 'Atelier de formation à l\'entrepreneuriat féminin',
      category: 'collaborations',
      partnerName: 'Association Femme & Avenir',
      description: 'Formation et octroi de subventions pour 45 femmes artisanes et commerçantes.',
      date: 'Janvier 2025',
      location: 'Abidjan, Côte d\'Ivoire'
    },
    {
      id: 'collab-3',
      url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80',
      title: 'Réunion du comité d\'attribution des fonds',
      category: 'collaborations',
      partnerName: 'Réseau International de Solidarité',
      description: 'Évaluation conjointe de 120 dossiers de micro-entreprises locales.',
      date: 'Mars 2025',
      location: 'Papeete, Polynésie française'
    },
    {
      id: 'collab-4',
      url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
      title: 'Équipement numérique pour les écoles partenaires',
      category: 'community',
      partnerName: 'Association Tech for All',
      description: 'Financement de 50 ordinateurs et accès internet satellite pour les étudiants.',
      date: 'Avril 2025',
      location: 'Antananarivo, Madagascar'
    },
    {
      id: 'collab-5',
      url: 'https://images.unsplash.com/photo-1542601906897-08ca00f0a09d?w=600&q=80',
      title: 'Installation de fermes solaires communautaires',
      category: 'community',
      partnerName: 'Coopérative Énergie Verte',
      description: 'Co-financement d\'une centrale solaire alimentant un village de 300 foyers.',
      date: 'Juin 2025',
      location: 'Cotonou, Bénin'
    },
    {
      id: 'collab-6',
      url: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&q=80',
      title: 'Remise officielle des chèques d\'aide ARA',
      category: 'partnerships',
      partnerName: 'Collectif des Artisans du Sud',
      description: 'Cérémonie de remise de financements directs à 30 porteurs de projets.',
      date: 'Juillet 2025',
      location: 'Fort-de-France, Martinique'
    }
  ];

  const filteredItems = activeCategory === 'all'
    ? collaborations
    : collaborations.filter((c) => c.category === activeCategory);

  return (
    <section id="galerie" className="py-24 px-4 md:px-8 bg-[#0B1F3A] relative">
      <div className="max-w-5xl mx-auto text-center mb-10">
        <div className="inline-block px-4 py-1.5 rounded-full bg-[#1A4B8C]/30 border border-[#2980B9]/50 text-[#7EC8E3] text-xs font-bold tracking-widest uppercase mb-3">
          {t('gallery_label')}
        </div>
        <h2 className="font-playfair text-3xl sm:text-4xl font-black text-white">
          {t('gallery_title')} <span className="text-[#F39C12]">{t('gallery_title_highlight')}</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#F39C12] to-[#2980B9] mx-auto rounded-full my-4" />
        <p className="text-white/60 text-sm sm:text-base max-w-lg mx-auto">
          {t('gallery_sub')}
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-[#F39C12] text-white shadow-[0_4px_16px_rgba(243,156,18,0.4)]'
              : 'bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          {t('gallery_filter_all')}
        </button>
        <button
          onClick={() => setActiveCategory('collaborations')}
          className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeCategory === 'collaborations'
              ? 'bg-[#1ABC9C] text-white shadow-[0_4px_16px_rgba(26,188,156,0.4)]'
              : 'bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          {t('gallery_filter_collab')}
        </button>
        <button
          onClick={() => setActiveCategory('community')}
          className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeCategory === 'community'
              ? 'bg-[#2980B9] text-white shadow-[0_4px_16px_rgba(41,128,185,0.4)]'
              : 'bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          {t('gallery_filter_community')}
        </button>
        <button
          onClick={() => setActiveCategory('partnerships')}
          className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeCategory === 'partnerships'
              ? 'bg-[#9B59B6] text-white shadow-[0_4px_16px_rgba(155,89,182,0.4)]'
              : 'bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          {t('gallery_filter_partnerships')}
        </button>
      </div>

      {/* Gallery Cards Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group relative bg-[#1A4B8C]/10 border border-[#2980B9]/25 rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300 shadow-xl flex flex-col"
          >
            {/* Image Container */}
            <div className="relative h-56 w-full overflow-hidden">
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-transparent to-transparent opacity-80" />
              
              {/* Partner Badge */}
              <div className="absolute top-3 left-3 bg-[#0B1F3A]/80 backdrop-blur-md border border-[#F39C12]/40 text-[#F1C40F] text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                <Handshake className="w-3.5 h-3.5 text-[#F39C12]" />
                <span>{item.partnerName}</span>
              </div>

              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md p-2 rounded-full text-white/80 group-hover:text-[#F39C12] transition-colors">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>

            {/* Card Content */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-white font-bold text-base leading-snug mb-2 group-hover:text-[#F39C12] transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 text-xs line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-white/40 pt-4 mt-4 border-t border-white/10">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#1ABC9C]" />
                  <span>{item.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#7EC8E3]" />
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Lightbox Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-gradient-to-br from-[#0d2847] to-[#132d52] border-2 border-[#F39C12]/50 rounded-3xl overflow-hidden shadow-2xl text-white"
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 text-white/80 hover:text-white bg-black/50 hover:bg-black/80 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-72 sm:h-96 w-full">
              <img
                src={selectedItem.url}
                alt={selectedItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2847] via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-8 -mt-10 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F39C12]/20 border border-[#F39C12]/50 text-[#F1C40F] text-xs font-bold mb-3">
                <Handshake className="w-3.5 h-3.5" />
                <span>Partenaire : {selectedItem.partnerName}</span>
              </div>

              <h3 className="font-playfair text-2xl sm:text-3xl font-black text-white mb-3">
                {selectedItem.title}
              </h3>

              <div className="flex items-center gap-6 text-xs text-white/60 mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#1ABC9C]" />
                  <span>{selectedItem.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#7EC8E3]" />
                  <span>{selectedItem.date}</span>
                </div>
              </div>

              <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6">
                {selectedItem.description}
              </p>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-full transition-colors"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
