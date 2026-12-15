import React from 'react';
import {
  Anchor,
  Building2,
  Cpu,
  FileCheck2,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Zap,
} from 'lucide-react';

export const SectorIcon: React.FC<{ slug: string; className?: string }> = ({
  slug,
  className = 'w-5 h-5',
}) => {
  switch (slug) {
    case 'metals-scrap':
      return <Layers className={className} />;
    case 'agriculture-food':
      return <Sprout className={className} />;
    case 'infrastructure-construction':
      return <Building2 className={className} />;
    case 'government-institutional':
      return <Landmark className={className} />;
    case 'finance-business-solutions':
      return <TrendingUp className={className} />;
    case 'healthcare-wellness':
      return <HeartPulse className={className} />;
    case 'it-digital-solutions':
      return <Cpu className={className} />;
    case 'industrial-energy-projects':
      return <Zap className={className} />;
    case 'business-support-documentation':
      return <FileCheck2 className={className} />;
    case 'logistics-supply-chain':
      return <Anchor className={className} />;
    case 'project-business-connections':
      return <Handshake className={className} />;
    default:
      return <ShieldCheck className={className} />;
  }
};

export const GlobalTradeHeroVisual: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[360px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-white/10 bg-[#071224] flex items-center justify-center">
      <svg
        viewBox="0 0 720 520"
        className="w-full h-full object-cover"
        role="img"
        aria-label="Global trade corridors, maritime shipping routes, and multi-sector network illustration"
      >
        <defs>
          <radialGradient id="globeGlow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#1B3A6B" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#0C1C36" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#050B16" stopOpacity="1" />
          </radialGradient>
          <linearGradient id="goldArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A67C22" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#F0D07D" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C89B3C" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="shipBody" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E3A5F" />
            <stop offset="100%" stopColor="#0F233F" />
          </linearGradient>
          <pattern id="gridDots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#3B5C8F" fillOpacity="0.3" />
          </pattern>
        </defs>

        <rect width="720" height="520" fill="#050B16" />
        <rect width="720" height="520" fill="url(#gridDots)" />

        {/* Orbital Globe */}
        <circle cx="360" cy="235" r="178" fill="url(#globeGlow)" stroke="#C89B3C" strokeOpacity="0.35" strokeWidth="1.2" />
        <circle cx="360" cy="235" r="204" fill="none" stroke="#94A3B8" strokeOpacity="0.14" strokeDasharray="4 6" strokeWidth="1" />

        {/* Latitude & Longitude Meridians */}
        <ellipse cx="360" cy="235" rx="178" ry="62" fill="none" stroke="#64748B" strokeOpacity="0.22" strokeWidth="1" />
        <ellipse cx="360" cy="235" rx="178" ry="122" fill="none" stroke="#64748B" strokeOpacity="0.18" strokeWidth="1" />
        <ellipse cx="360" cy="235" rx="92" ry="178" fill="none" stroke="#64748B" strokeOpacity="0.22" strokeWidth="1" />
        <ellipse cx="360" cy="235" rx="38" ry="178" fill="none" stroke="#64748B" strokeOpacity="0.16" strokeWidth="1" />
        <line x1="182" y1="235" x2="538" y2="235" stroke="#C89B3C" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="360" y1="57" x2="360" y2="413" stroke="#C89B3C" strokeOpacity="0.2" strokeWidth="1" />

        {/* Stylized Continental Clusters */}
        <g fill="#2A4D82" fillOpacity="0.58">
          <path d="M235 160 L282 145 L304 176 L276 205 L242 195 Z" />
          <path d="M268 232 L298 242 L288 310 L262 292 Z" />
          <path d="M332 142 L396 132 L416 172 L366 195 L328 176 Z" />
          <path d="M342 204 L392 206 L402 274 L362 308 L334 264 Z" />
          <path d="M412 162 L486 154 L506 204 L452 246 L422 224 Z" />
          <path d="M466 266 L508 272 L502 314 L468 302 Z" />
        </g>

        {/* Golden Global Trade Route Arcs */}
        <path d="M438 222 Q360 120 264 178" fill="none" stroke="url(#goldArc)" strokeWidth="2.2" />
        <path d="M438 222 Q390 155 362 164" fill="none" stroke="url(#goldArc)" strokeWidth="2" />
        <path d="M438 222 Q475 182 492 196" fill="none" stroke="url(#goldArc)" strokeWidth="2" />
        <path d="M438 222 Q420 278 370 288" fill="none" stroke="url(#goldArc)" strokeWidth="1.8" />
        <path d="M264 178 Q325 256 370 288" fill="none" stroke="#E2C06D" strokeOpacity="0.45" strokeDasharray="5 5" strokeWidth="1.4" />

        {/* Trade Hub Nodes (India Anchor + Global Corridors) */}
        <g>
          <circle cx="438" cy="222" r="9" fill="#C89B3C" fillOpacity="0.28" />
          <circle cx="438" cy="222" r="4.5" fill="#F3D991" />
          <circle cx="362" cy="164" r="4" fill="#E2C06D" />
          <circle cx="264" cy="178" r="4" fill="#E2C06D" />
          <circle cx="492" cy="196" r="4" fill="#E2C06D" />
          <circle cx="370" cy="288" r="3.5" fill="#E2C06D" />
          <circle cx="395" cy="204" r="3.5" fill="#E2C06D" />
        </g>

        {/* Industrial Port & Container Vessel Base Silhouette */}
        <g transform="translate(0, 388)">
          <rect x="0" y="64" width="720" height="68" fill="#040811" />
          <line x1="0" y1="64" x2="720" y2="64" stroke="#C89B3C" strokeOpacity="0.35" strokeWidth="1" />

          {/* Port Gantry Cranes */}
          <g stroke="#3E5C8A" strokeWidth="2" fill="none">
            <path d="M96 64 L96 14 L152 14" />
            <path d="M114 64 L114 14" />
            <line x1="96" y1="26" x2="114" y2="42" />
            <path d="M168 64 L168 22 L214 22" />
            <path d="M184 64 L184 22" />
          </g>

          {/* Container Vessel */}
          <path d="M274 64 L256 42 L532 42 L512 64 Z" fill="url(#shipBody)" stroke="#C89B3C" strokeOpacity="0.45" strokeWidth="1" />
          {/* Stacked Shipping Containers */}
          <rect x="292" y="26" width="38" height="14" rx="1.5" fill="#1C3D6E" stroke="#4F74AB" strokeWidth="0.8" />
          <rect x="334" y="26" width="38" height="14" rx="1.5" fill="#C89B3C" fillOpacity="0.85" />
          <rect x="376" y="26" width="38" height="14" rx="1.5" fill="#16325C" stroke="#4F74AB" strokeWidth="0.8" />
          <rect x="418" y="26" width="38" height="14" rx="1.5" fill="#234B85" stroke="#4F74AB" strokeWidth="0.8" />
          <rect x="314" y="11" width="38" height="13" rx="1.5" fill="#234B85" stroke="#4F74AB" strokeWidth="0.8" />
          <rect x="356" y="11" width="38" height="13" rx="1.5" fill="#16325C" stroke="#4F74AB" strokeWidth="0.8" />
          <rect x="398" y="11" width="38" height="13" rx="1.5" fill="#D4AF37" fillOpacity="0.75" />
          {/* Bridge Tower */}
          <rect x="470" y="12" width="22" height="30" fill="#E2E8F0" fillOpacity="0.85" />
          <rect x="474" y="16" width="14" height="5" fill="#0A1628" />

          {/* Industrial Skyline Right */}
          <g fill="#0E203C" stroke="#294875" strokeWidth="1">
            <rect x="576" y="30" width="26" height="34" />
            <rect x="608" y="18" width="32" height="46" />
            <rect x="646" y="36" width="28" height="28" />
          </g>
        </g>

        {/* Coordinate Callout Labels */}
        <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#CBD5E1">
          <text x="450" y="218" fill="#F3D991">INDIA TRADE HUB</text>
          <text x="320" y="150">EUROPE</text>
          <text x="206" y="166">AMERICAS</text>
          <text x="502" y="192">APAC</text>
        </g>
      </svg>
    </div>
  );
};

export const SectorArtwork: React.FC<{ slug: string }> = ({ slug }) => {
  const palette: Record<string, { bg: string; accent: string; sub: string }> = {
    'metals-scrap': { bg: '#091426', accent: '#D4AF37', sub: '#3B5C8F' },
    'agriculture-food': { bg: '#0B1A24', accent: '#C89B3C', sub: '#2F6F5E' },
    'infrastructure-construction': { bg: '#0A1628', accent: '#E2C06D', sub: '#475569' },
    'government-institutional': { bg: '#081222', accent: '#D4AF37', sub: '#334E7B' },
    'finance-business-solutions': { bg: '#091527', accent: '#E2C06D', sub: '#2A4E82' },
    'healthcare-wellness': { bg: '#0A192A', accent: '#D4AF37', sub: '#2D6A8A' },
    'it-digital-solutions': { bg: '#071121', accent: '#E2C06D', sub: '#3B66A3' },
    'industrial-energy-projects': { bg: '#0B1626', accent: '#D4AF37', sub: '#4A6B8C' },
    'business-support-documentation': { bg: '#0A1525', accent: '#E2C06D', sub: '#47658E' },
    'logistics-supply-chain': { bg: '#081324', accent: '#D4AF37', sub: '#2E568A' },
    'project-business-connections': { bg: '#0A1628', accent: '#E2C06D', sub: '#3D5F91' },
  };

  const c = palette[slug] || { bg: '#0A1628', accent: '#C89B3C', sub: '#334E7B' };

  return (
    <svg
      viewBox="0 0 400 220"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <rect width="400" height="220" fill={c.bg} />
      <g stroke={c.sub} strokeOpacity="0.28" strokeWidth="1">
        <line x1="0" y1="55" x2="400" y2="55" />
        <line x1="0" y1="110" x2="400" y2="110" />
        <line x1="0" y1="165" x2="400" y2="165" />
        <line x1="100" y1="0" x2="100" y2="220" />
        <line x1="200" y1="0" x2="200" y2="220" />
        <line x1="300" y1="0" x2="300" y2="220" />
      </g>

      {slug === 'metals-scrap' && (
        <g>
          <polygon points="95,155 135,95 215,95 175,155" fill="#183258" stroke={c.accent} strokeWidth="1.5" />
          <polygon points="185,155 225,95 305,95 265,155" fill="#23477B" stroke={c.accent} strokeWidth="1.5" />
          <circle cx="282" cy="74" r="28" fill="none" stroke={c.accent} strokeWidth="2" />
          <circle cx="282" cy="74" r="14" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M70 172 H330" stroke={c.accent} strokeOpacity="0.5" strokeWidth="1.5" />
        </g>
      )}

      {slug === 'agriculture-food' && (
        <g>
          <path d="M70 165 Q200 60 330 165 Z" fill="#112C33" stroke={c.accent} strokeWidth="1.5" />
          <line x1="200" y1="78" x2="200" y2="165" stroke={c.accent} strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="135" y1="118" x2="135" y2="165" stroke="#478575" strokeWidth="1.2" />
          <line x1="265" y1="118" x2="265" y2="165" stroke="#478575" strokeWidth="1.2" />
          <circle cx="315" cy="56" r="18" fill={c.accent} fillOpacity="0.22" stroke={c.accent} strokeWidth="1.2" />
        </g>
      )}

      {slug === 'infrastructure-construction' && (
        <g>
          <rect x="85" y="100" width="54" height="75" fill="#162E52" stroke={c.sub} strokeWidth="1.5" />
          <rect x="155" y="65" width="70" height="110" fill="#1C3A66" stroke={c.accent} strokeWidth="1.5" />
          <rect x="240" y="115" width="75" height="60" fill="#13294B" stroke={c.sub} strokeWidth="1.5" />
          <path d="M60 175 H340" stroke={c.accent} strokeWidth="1.5" />
          <path d="M190 65 V38 H288" fill="none" stroke={c.accent} strokeWidth="1.8" />
        </g>
      )}

      {slug === 'government-institutional' && (
        <g>
          <polygon points="105,82 200,42 295,82" fill="#183258" stroke={c.accent} strokeWidth="1.6" />
          <rect x="115" y="86" width="170" height="10" fill="#234578" />
          <rect x="128" y="96" width="16" height="66" fill="#1C3963" stroke={c.sub} />
          <rect x="166" y="96" width="16" height="66" fill="#1C3963" stroke={c.sub} />
          <rect x="218" y="96" width="16" height="66" fill="#1C3963" stroke={c.sub} />
          <rect x="256" y="96" width="16" height="66" fill="#1C3963" stroke={c.sub} />
          <rect x="98" y="162" width="204" height="12" fill="#234578" stroke={c.accent} strokeWidth="1.2" />
        </g>
      )}

      {slug === 'finance-business-solutions' && (
        <g>
          <rect x="95" y="132" width="34" height="44" fill="#183258" stroke={c.sub} />
          <rect x="148" y="108" width="34" height="68" fill="#1F4172" stroke={c.sub} />
          <rect x="201" y="84" width="34" height="92" fill="#27508A" stroke={c.accent} />
          <rect x="254" y="56" width="34" height="120" fill={c.accent} fillOpacity="0.25" stroke={c.accent} strokeWidth="1.5" />
          <path d="M88 118 L165 88 L218 68 L282 42" fill="none" stroke={c.accent} strokeWidth="2.2" />
          <circle cx="282" cy="42" r="5" fill={c.accent} />
        </g>
      )}

      {slug === 'healthcare-wellness' && (
        <g>
          <rect x="164" y="52" width="72" height="116" rx="10" fill="#14324E" stroke={c.accent} strokeWidth="1.5" />
          <rect x="191" y="76" width="18" height="68" rx="3" fill={c.accent} />
          <rect x="166" y="101" width="68" height="18" rx="3" fill={c.accent} />
          <path d="M62 110 H126 L142 84 L158 134" fill="none" stroke="#5EA6C7" strokeWidth="2" />
          <path d="M242 110 H338" fill="none" stroke="#5EA6C7" strokeWidth="2" />
        </g>
      )}

      {slug === 'it-digital-solutions' && (
        <g>
          <rect x="128" y="60" width="144" height="96" rx="8" fill="#132A4B" stroke={c.accent} strokeWidth="1.5" />
          <circle cx="164" cy="108" r="14" fill="none" stroke={c.accent} strokeWidth="1.8" />
          <circle cx="236" cy="108" r="14" fill="none" stroke="#60A5FA" strokeWidth="1.8" />
          <line x1="178" y1="108" x2="222" y2="108" stroke={c.accent} strokeWidth="1.8" />
          <circle cx="88" cy="72" r="6" fill={c.accent} />
          <circle cx="312" cy="148" r="6" fill={c.accent} />
          <line x1="94" y1="75" x2="128" y2="92" stroke={c.sub} strokeWidth="1.5" />
          <line x1="272" y1="126" x2="306" y2="145" stroke={c.sub} strokeWidth="1.5" />
        </g>
      )}

      {slug === 'industrial-energy-projects' && (
        <g>
          <polygon points="88,166 128,118 228,118 192,166" fill="#1A3B66" stroke={c.accent} strokeWidth="1.5" />
          <line x1="158" y1="118" x2="125" y2="166" stroke="#64748B" />
          <line x1="194" y1="118" x2="160" y2="166" stroke="#64748B" />
          <line x1="286" y1="72" x2="286" y2="166" stroke="#94A3B8" strokeWidth="3" />
          <line x1="286" y1="72" x2="246" y2="48" stroke={c.accent} strokeWidth="2.5" />
          <line x1="286" y1="72" x2="324" y2="52" stroke={c.accent} strokeWidth="2.5" />
          <line x1="286" y1="72" x2="286" y2="112" stroke={c.accent} strokeWidth="2.5" />
          <circle cx="286" cy="72" r="5" fill={c.accent} />
        </g>
      )}

      {slug === 'business-support-documentation' && (
        <g>
          <rect x="130" y="46" width="120" height="132" rx="6" fill="#142C4F" stroke={c.sub} strokeWidth="1.5" />
          <line x1="152" y1="76" x2="226" y2="76" stroke={c.accent} strokeWidth="2" />
          <line x1="152" y1="98" x2="226" y2="98" stroke="#64748B" strokeWidth="2" />
          <line x1="152" y1="120" x2="206" y2="120" stroke="#64748B" strokeWidth="2" />
          <circle cx="246" cy="144" r="24" fill="#0B1628" stroke={c.accent} strokeWidth="2" />
          <path d="M236 144 L243 151 L258 136" fill="none" stroke={c.accent} strokeWidth="2.5" />
        </g>
      )}

      {slug === 'logistics-supply-chain' && (
        <g>
          <path d="M84 136 L316 136 L294 166 L104 166 Z" fill="#1A3A66" stroke={c.accent} strokeWidth="1.5" />
          <rect x="128" y="106" width="44" height="28" fill="#234D84" stroke="#64748B" />
          <rect x="176" y="106" width="44" height="28" fill={c.accent} fillOpacity="0.8" />
          <rect x="224" y="106" width="44" height="28" fill="#16325C" stroke="#64748B" />
          <path d="M86 78 Q200 32 314 78" fill="none" stroke={c.accent} strokeDasharray="5 4" strokeWidth="1.8" />
          <circle cx="86" cy="78" r="5" fill={c.accent} />
          <circle cx="314" cy="78" r="5" fill={c.accent} />
        </g>
      )}

      {slug === 'project-business-connections' && (
        <g>
          <circle cx="116" cy="110" r="26" fill="#18345D" stroke={c.accent} strokeWidth="1.6" />
          <circle cx="284" cy="110" r="26" fill="#18345D" stroke={c.accent} strokeWidth="1.6" />
          <circle cx="200" cy="64" r="18" fill="#23487C" stroke="#94A3B8" strokeWidth="1.4" />
          <circle cx="200" cy="156" r="18" fill="#23487C" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="142" y1="110" x2="258" y2="110" stroke={c.accent} strokeWidth="2.2" />
          <line x1="138" y1="95" x2="184" y2="72" stroke="#64748B" strokeWidth="1.4" />
          <line x1="216" y1="72" x2="262" y2="95" stroke="#64748B" strokeWidth="1.4" />
          <line x1="138" y1="125" x2="184" y2="148" stroke="#64748B" strokeWidth="1.4" />
          <line x1="216" y1="148" x2="262" y2="125" stroke="#64748B" strokeWidth="1.4" />
        </g>
      )}
    </svg>
  );
};
