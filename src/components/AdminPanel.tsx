import { useState, useEffect } from 'react';
import { Candidature } from '../types';
import { X, Download, Trash2, Search, Mail, FileText, CheckCircle, Clock, XCircle } from 'lucide-react';

interface AdminPanelProps {
  onLogout: () => void;
}

function formatPays(pays: unknown): string {
  if (!pays) return '';
  if (typeof pays === 'string') return pays;
  if (typeof pays === 'object' && pays !== null && 'name' in pays) {
    return String((pays as { name: string }).name);
  }
  return String(pays);
}

export function AdminPanel({ onLogout }: AdminPanelProps) {
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCandidature, setSelectedCandidature] = useState<Candidature | null>(null);

  useEffect(() => {
    loadCandidatures();
  }, []);

  const loadCandidatures = () => {
    try {
      const data = JSON.parse(localStorage.getItem('ara_candidatures') || '[]');
      setCandidatures(data);
    } catch (e) {
      console.error('Error reading candidatures:', e);
      setCandidatures([]);
    }
  };

  const saveCandidatures = (data: Candidature[]) => {
    setCandidatures(data);
    localStorage.setItem('ara_candidatures', JSON.stringify(data));
  };

  const updateStatus = (id: string, newStatus: Candidature['status']) => {
    const updated = candidatures.map((c) => (c.id === id ? { ...c, status: newStatus } : c));
    saveCandidatures(updated);
  };

  const deleteOne = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer cette candidature ?')) {
      const updated = candidatures.filter((c) => c.id !== id);
      saveCandidatures(updated);
    }
  };

  const clearAll = () => {
    if (confirm('⚠️ Supprimer TOUTES les candidatures ? Cette action est irréversible.')) {
      saveCandidatures([]);
    }
  };

  const exportCSV = () => {
    if (candidatures.length === 0) {
      alert('Aucune candidature à exporter.');
      return;
    }

    const header = ['N°', 'Nom', 'Prénom', 'Adresse', 'CP', 'Ville', 'Pays', 'Profession', 'Email', 'Montant', 'Statut', 'Date', 'Projet'];
    const rows = candidatures.map((r, i) => [
      i + 1,
      r.nom,
      r.prenom,
      r.adresse,
      r.cp,
      r.ville,
      formatPays(r.pays),
      r.profession,
      r.email,
      r.montant,
      r.status,
      new Date(r.date).toLocaleString('fr-FR'),
      r.projet,
    ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','));

    const csvContent = [header.join(','), ...rows].join('\n');
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ara_candidatures_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Stats calculation
  const total = candidatures.length;
  const now = new Date();
  const todayStr = now.toDateString();
  const weekAgo = new Date(now.getTime() - 7 * 86400000);

  const todayCount = candidatures.filter((c) => new Date(c.date).toDateString() === todayStr).length;
  const weekCount = candidatures.filter((c) => new Date(c.date) >= weekAgo).length;

  const filteredCandidatures = candidatures.filter(
    (c) =>
      c.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      formatPays(c.pays).toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.ville.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md overflow-y-auto p-4 md:p-8 flex items-start justify-center animate-fadeIn">
      <div className="bg-gradient-to-br from-[#070f1e] via-[#0B1F3A] to-[#0d2847] border-2 border-[#F39C12]/50 rounded-3xl p-6 md:p-8 max-w-6xl w-full my-8 shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <div>
            <h2 className="font-playfair text-2xl md:text-3xl font-black text-[#F39C12]">
              📊 Tableau de bord ARA
            </h2>
            <p className="text-white/50 text-xs md:text-sm">
              Gestion et suivi des candidatures reçues
            </p>
          </div>
          <button
            onClick={onLogout}
            title="Quitter le panneau d'administration"
            className="w-10 h-10 rounded-full bg-[#E74C3C]/15 border border-[#E74C3C] text-[#E74C3C] hover:bg-[#E74C3C] hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-[#1A4B8C]/20 border border-[#F39C12]/30 text-center">
            <div className="font-playfair font-black text-3xl md:text-4xl text-[#F39C12]">
              {total}
            </div>
            <div className="text-xs text-white/60 font-medium mt-1">📋 Total candidatures</div>
          </div>
          <div className="p-5 rounded-2xl bg-[#1A4B8C]/20 border border-[#1ABC9C]/30 text-center">
            <div className="font-playfair font-black text-3xl md:text-4xl text-[#1ABC9C]">
              {todayCount}
            </div>
            <div className="text-xs text-white/60 font-medium mt-1">📅 Reçues aujourd'hui</div>
          </div>
          <div className="p-5 rounded-2xl bg-[#1A4B8C]/20 border border-[#2980B9]/30 text-center">
            <div className="font-playfair font-black text-3xl md:text-4xl text-[#7EC8E3]">
              {weekCount}
            </div>
            <div className="text-xs text-white/60 font-medium mt-1">📆 Cette semaine</div>
          </div>
        </div>

        {/* Toolbar & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par nom, e-mail, ville, pays..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-xs sm:text-sm focus:outline-none focus:border-[#F39C12]"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={exportCSV}
              className="px-4 py-2.5 rounded-xl bg-[#1ABC9C]/15 border border-[#1ABC9C] text-[#1ABC9C] hover:bg-[#1ABC9C] hover:text-black text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Exporter CSV</span>
            </button>
            <button
              onClick={clearAll}
              className="px-4 py-2.5 rounded-xl bg-[#E74C3C]/15 border border-[#E74C3C] text-[#E74C3C] hover:bg-[#E74C3C] hover:text-white text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Tout effacer</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-xs md:text-sm border-collapse">
            <thead className="bg-[#F39C12]/15 text-[#F39C12] font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-3.5">Candidat</th>
                <th className="p-3.5">Localisation</th>
                <th className="p-3.5">Profession</th>
                <th className="p-3.5">Montant</th>
                <th className="p-3.5">Statut</th>
                <th className="p-3.5">Date</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredCandidatures.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-10 text-center text-white/40 italic">
                    Aucune candidature trouvée.
                  </td>
                </tr>
              ) : (
                filteredCandidatures
                  .slice()
                  .reverse()
                  .map((c) => {
                    return (
                      <tr key={c.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-3.5 font-medium">
                          <div className="text-white font-bold">{c.nom} {c.prenom}</div>
                          <div className="text-[#7EC8E3] text-[11px]">{c.email}</div>
                        </td>
                        <td className="p-3.5 text-white/80">
                          {c.ville}, <span className="font-semibold text-white">{formatPays(c.pays)}</span>
                        </td>
                        <td className="p-3.5 text-white/70">{c.profession}</td>
                        <td className="p-3.5 font-bold text-[#F1C40F]">{c.montant}</td>
                        <td className="p-3.5">
                          <select
                            value={c.status}
                            onChange={(e) => updateStatus(c.id, e.target.value as Candidature['status'])}
                            className="bg-[#0B1F3A] border border-white/20 rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                          >
                            <option value="pending">⏳ En attente</option>
                            <option value="reviewed">🔍 Examiné</option>
                            <option value="approved">✅ Approuvé</option>
                            <option value="rejected">❌ Rejeté</option>
                          </select>
                        </td>
                        <td className="p-3.5 text-white/50 text-xs">
                          {new Date(c.date).toLocaleDateString('fr-FR', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setSelectedCandidature(c)}
                              title="Voir détails du projet"
                              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                            >
                              <FileText className="w-4 h-4" />
                            </button>
                            <a
                              href={`mailto:${c.email}?subject=Candidature%20ARA%20-%20Suivi%20de%20votre%20dossier&body=Bonjour%20${encodeURIComponent(c.prenom)}%20${encodeURIComponent(c.nom)},%0A%0ANous%20avons%20bien%20re%C3%A7u%20votre%20candidature%20concernant%20votre%20projet%20:${encodeURIComponent(c.projet)}`}
                              title="Envoyer un e-mail au candidat"
                              className="p-1.5 rounded-lg bg-[#2980B9]/20 hover:bg-[#2980B9] text-[#7EC8E3] hover:text-white transition-colors"
                            >
                              <Mail className="w-4 h-4" />
                            </a>
                            <button
                              onClick={() => deleteOne(c.id)}
                              title="Supprimer"
                              className="p-1.5 rounded-lg bg-[#E74C3C]/20 hover:bg-[#E74C3C] text-[#E74C3C] hover:text-white transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidature Detail Modal */}
      {selectedCandidature && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#0d2847] border border-[#F39C12]/50 rounded-2xl p-6 max-w-lg w-full relative text-white">
            <button
              onClick={() => setSelectedCandidature(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-playfair font-bold text-xl text-[#F39C12] mb-3">
              Détails du projet — {selectedCandidature.nom} {selectedCandidature.prenom}
            </h3>
            <div className="space-y-2 text-xs text-white/80 mb-4 bg-white/5 p-4 rounded-xl">
              <p><strong>E-mail :</strong> {selectedCandidature.email}</p>
              <p><strong>Adresse :</strong> {selectedCandidature.adresse}, {selectedCandidature.cp} {selectedCandidature.ville}, {formatPays(selectedCandidature.pays)}</p>
              <p><strong>Profession :</strong> {selectedCandidature.profession}</p>
              <p><strong>Montant souhaité :</strong> {selectedCandidature.montant}</p>
            </div>
            <div className="bg-[#0B1F3A] p-4 rounded-xl border border-white/10 text-sm leading-relaxed max-h-60 overflow-y-auto mb-4">
              <div className="font-bold text-[#1ABC9C] mb-1">Description :</div>
              <p className="whitespace-pre-wrap text-white/90">{selectedCandidature.projet}</p>
            </div>
            <button
              onClick={() => setSelectedCandidature(null)}
              className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
