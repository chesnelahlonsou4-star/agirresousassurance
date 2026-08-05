export type Language = 'fr' | 'de' | 'en' | 'es' | 'pt';

export interface Candidature {
  id: string;
  nom: string;
  prenom: string;
  cp: string;
  ville: string;
  adresse: string;
  pays: string;
  profession: string;
  email: string;
  telephone?: string;
  domaine?: string;
  projet: string;
  montant: string;
  fileName?: string;
  status: 'pending' | 'reviewed' | 'approved' | 'rejected';
  date: string;
}

export interface StatItem {
  id: string;
  number: string;
  labelKey: string;
  colorClass: string;
}

export interface DomainItem {
  id: string;
  icon: string;
  titleKey: string;
  color: string;
}

export interface StepItem {
  number: number;
  icon: string;
  titleKey: string;
  descKey: string;
  color: string;
}

export interface CollaborationItem {
  id: string;
  url: string;
  title: string;
  category: 'collaborations' | 'community' | 'partnerships';
  partnerName: string;
  description: string;
  date: string;
  location: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  quickReplies?: string[];
}

