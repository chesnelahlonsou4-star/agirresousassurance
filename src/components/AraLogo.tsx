interface AraLogoProps {
  size?: number;
  showSubtitle?: boolean;
}

export function AraLogo({ size = 46, showSubtitle = false }: AraLogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" className="shrink-0">
      <circle cx="60" cy="60" r="58" fill="rgba(26,75,140,0.3)" stroke="#F39C12" strokeWidth="2.5"/>
      {/* Globe lines */}
      <ellipse cx="60" cy="60" rx="38" ry="58" stroke="rgba(41,128,185,0.4)" strokeWidth="1" fill="none"/>
      <ellipse cx="60" cy="60" rx="58" ry="22" stroke="rgba(41,128,185,0.4)" strokeWidth="1" fill="none"/>
      {/* Famille stylisée */}
      <circle cx="52" cy="38" r="6" fill="#F39C12"/>
      <circle cx="68" cy="38" r="6" fill="#F39C12"/>
      <circle cx="44" cy="44" r="4" fill="#1ABC9C"/>
      <circle cx="76" cy="44" r="4" fill="#1ABC9C"/>
      <path d="M46 60 Q52 52 52 52 L68 52 Q74 52 74 60 L74 72 L46 72 Z" fill="#F39C12" opacity="0.9"/>
      <rect x="40" y="60" width="8" height="14" rx="4" fill="#1ABC9C"/>
      <rect x="72" y="60" width="8" height="14" rx="4" fill="#1ABC9C"/>
      {/* ARA text */}
      <text x="60" y="95" textAnchor="middle" fill="#F1C40F" fontSize="11" fontFamily="Playfair Display, serif" fontWeight="bold" letterSpacing="2">
        ARA
      </text>
      {showSubtitle && (
        <text x="60" y="108" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6" fontFamily="sans-serif" letterSpacing="1.5">
          ASSOCIATION
        </text>
      )}
    </svg>
  );
}

