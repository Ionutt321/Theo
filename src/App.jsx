import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  MessageSquare,
  Check,
  ShieldCheck,
  Truck,
  Layers,
  Calculator,
  Wrench,
  FileText,
  X,
  Plus,
  Info,
  Building2,
  Cpu,
  AlertCircle,
  CheckCircle2,
  MapPin,
  Clock,
  ChevronRight,
  Sparkles,
  Camera,
  ClipboardList,
  Trash2,
  Menu
} from 'lucide-react';

/**
 * ============================================================================
 * CONFIGURARE CENTRALĂ (Ușor de editat pentru producție / GitHub)
 * ============================================================================
 */
const BRAND_CONFIG = {
  whatsappNumber: '40740000000', // Înlocuiește cu numărul real (format internațional fără +)
  phoneDisplay: '0740 000 000',
  phoneHref: 'tel:+40740000000',
  email: 'contact@theogroup.ro',
  program: 'Luni – Vineri: 08:00 – 17:30 | Sâmbătă: 08:30 – 13:00',
  locatie: 'Depozit & Birouri: România • Livrare Regională & Națională'
};

/**
 * ============================================================================
 * COMPONENTE SVG OFICIALE (Recreate vectorial 1:1 după identitatea vizuală)
 * ============================================================================
 */

// 1. Logo-ul TheoConstruct: Clădire izometrică 3D unde fațada stângă/superioară formează un 'T' portocaliu #FF5A00
const TheoConstructLogo = ({ size = 'md', darkBg = false, showSubtitle = false }) => {
  const dimensions = {
    sm: { icon: 34, text: 'text-xl', sub: 'text-[9px]' },
    md: { icon: 46, text: 'text-2xl sm:text-3xl', sub: 'text-[10px]' },
    lg: { icon: 68, text: 'text-3xl sm:text-4xl', sub: 'text-xs' }
  }[size];

  const darkFill = darkBg ? '#FFFFFF' : '#181A1F';
  const darkShade = darkBg ? '#CBD5E1' : '#323741';

  return (
    <div className="inline-flex items-center gap-3.5 select-none">
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 120 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-label="TheoConstruct Emblem"
      >
        {/* Aripa stângă - 3 niveluri gri-antracit în perspectivă */}
        <polygon points="14,50 32,41 32,54 14,62" fill={darkShade} />
        <polygon points="14,68 32,60 32,73 14,80" fill={darkShade} />
        <polygon points="14,86 32,79 32,96 14,96" fill={darkShade} />

        {/* Litera T structurală Portocalie (#FF5A00) în perspectivă izometrică */}
        <polygon
          points="14,32 64,7 64,25 49,33 49,96 35,96 35,40 14,49"
          fill="#FF5A00"
        />

        {/* Volumul superior dreapta (deasupra barei T) */}
        <polygon points="64,7 94,22 94,38 64,25" fill={darkFill} />

        {/* Aripa dreaptă - 3 etaje structurale cu muchie de lumină/umbră */}
        {/* Etaj 3 (sus) */}
        <polygon points="54,37 64,32 64,49 54,53" fill={darkShade} />
        <polygon points="64,32 108,52 108,66 64,49" fill={darkFill} />

        {/* Etaj 2 (mijloc) */}
        <polygon points="54,59 64,55 64,72 54,75" fill={darkShade} />
        <polygon points="64,55 108,71 108,84 64,72" fill={darkFill} />

        {/* Etaj 1 (bază) */}
        <polygon points="54,81 64,78 64,96 54,96" fill={darkShade} />
        <polygon points="64,78 108,88 108,96 64,96" fill={darkFill} />
      </svg>

      <div className="flex flex-col leading-none">
        <div className={`font-chakra font-bold tracking-tight ${dimensions.text}`}>
          <span className={darkBg ? 'text-white' : 'text-[#181A1F]'}>Theo</span>
          <span className="text-[#FF5A00]">Construct</span>
        </div>
        {showSubtitle && (
          <span
            className={`font-jakarta font-semibold tracking-[0.18em] uppercase mt-1 ${dimensions.sub} ${
              darkBg ? 'text-zinc-400' : 'text-[#22252A]'
            }`}
          >
            Materiale de Construcții • Izolații
          </span>
        )}
      </div>
    </div>
  );
};

// 2. Logo-ul TheoPiesa: Roată dințată portocalie #FF5A00 + Piston cu bielă la 45 grade
const TheoPiesaLogo = ({ size = 'md', darkBg = true, showSubtitle = false }) => {
  const dimensions = {
    sm: { icon: 34, text: 'text-xl', sub: 'text-[9px]' },
    md: { icon: 46, text: 'text-2xl sm:text-3xl', sub: 'text-[10px]' },
    lg: { icon: 68, text: 'text-3xl sm:text-4xl', sub: 'text-xs' }
  }[size];

  const strokeColor = darkBg ? '#181A1F' : '#181A1F';
  const pistonFill = '#FFFFFF';

  return (
    <div className="inline-flex items-center gap-3.5 select-none">
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-label="TheoPiesa Emblem"
      >
        {/* Roata dințată industrială portocalie (arc stânga-sus + inel dreapta-jos) */}
        <path
          d="M57 12 L67 12 L70 21 C74 22 78 23.5 81.5 25.5 L75 33 C69.5 30 63.5 28.5 57 28.5 C38.5 28.5 23.5 43.5 23.5 62 C23.5 70 26.3 77.3 31 83 L22 90 C18.8 86.2 16.2 82 14.3 77.3 L6 75 L6 63 L14 60 C14.3 55.5 15.5 51.2 17.3 47.2 L12 39 L20 29 L28.5 33 C32 29.8 36 27.1 40.5 25.2 L41 16 L52 13 L56 20.5 L57 12 Z"
          fill="#FF5A00"
        />
        {/* Arcul portocaliu exterior dreapta-jos */}
        <path
          d="M96 58 C97.5 77 83.5 94.5 64.5 97.5 L61 90 C76.5 87.5 88 74 87.5 58 L96 58 Z"
          fill="#FF5A00"
        />

        {/* Ansamblu Piston + Bielă înclinat la 45° */}
        <g transform="translate(62, 60) rotate(42) translate(-62, -60)">
          {/* Bielă (Connecting Rod) */}
          <path
            d="M54 46 L70 46 L73 88 C77 91 79 95.5 79 101 C79 109.8 71.4 116 62 116 C52.6 116 45 109.8 45 101 C45 95.5 47 91 51 88 L54 46 Z"
            fill={pistonFill}
            stroke={strokeColor}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Canal interior bielă */}
          <rect x="59" y="54" width="6" height="28" rx="3" fill="#181A1F" />
          {/* Alezaj picior bielă */}
          <circle
            cx="62"
            cy="100"
            r="8.5"
            fill={darkBg ? '#181A1F' : '#FFFFFF'}
            stroke="#181A1F"
            strokeWidth="4.5"
          />

          {/* Capul Pistonului */}
          <path
            d="M39 20 C39 14.5 49 11 62 11 C75 11 85 14.5 85 20 L85 52 C85 54 82 55 79 53 C75 49 69 47 62 47 C55 47 49 49 45 53 C42 55 39 54 39 52 L39 20 Z"
            fill={pistonFill}
            stroke={strokeColor}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Umbră tehnică cilindrică pe piston */}
          <path d="M73 16 L81 19 L81 49 L73 46 Z" fill="#CBD5E1" />
          {/* Segmenți piston */}
          <line x1="41" y1="22" x2="83" y2="22" stroke="#181A1F" strokeWidth="4" />
          <line x1="41" y1="30" x2="83" y2="30" stroke="#181A1F" strokeWidth="3.5" />
          {/* Bolt piston */}
          <circle cx="62" cy="40" r="5" fill="#FFFFFF" stroke="#181A1F" strokeWidth="4" />
        </g>
      </svg>

      <div className="flex flex-col leading-none">
        <div className={`font-chakra font-bold tracking-tight ${dimensions.text}`}>
          <span className={darkBg ? 'text-white' : 'text-[#181A1F]'}>Theo</span>
          <span className="text-[#FF5A00]">Piesa</span>
        </div>
        {showSubtitle && (
          <span
            className={`font-jakarta font-semibold tracking-[0.18em] uppercase mt-1 ${dimensions.sub} ${
              darkBg ? 'text-zinc-400' : 'text-[#22252A]'
            }`}
          >
            Piese Auto & Accesorii
          </span>
        )}
      </div>
    </div>
  );
};

// 3. Monograma TheoGroup (pentru Hub-ul Corporativ)
const TheoGroupLogo = ({ darkBg = false }) => (
  <div className="inline-flex items-center gap-3 select-none">
    <div className="w-9 h-9 bg-[#181A1F] border border-[#2E323B] flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-2 h-2 bg-[#FF5A00]" />
      <span className="font-chakra font-bold text-white text-lg tracking-tighter">
        T<span className="text-[#FF5A00]">G</span>
      </span>
    </div>
    <div className="flex flex-col leading-none">
      <div className="font-chakra font-bold text-xl sm:text-2xl tracking-tight">
        <span className={darkBg ? 'text-white' : 'text-[#181A1F]'}>Theo</span>
        <span className="text-[#FF5A00]">Group</span>
      </div>
      <span
        className={`text-[9px] font-jakarta font-semibold uppercase tracking-[0.22em] mt-0.5 ${
          darkBg ? 'text-zinc-400' : 'text-zinc-500'
        }`}
      >
        Construct • Piesa
      </span>
    </div>
  </div>
);

/**
 * ============================================================================
 * DATE PRODUSE TEHNICE — THEOCONSTRUCT (Fără prețuri / Fără coș e-commerce)
 * ============================================================================
 */
const CONSTRUCT_PRODUCTS = [
  {
    id: 'eps-80',
    code: 'TC-IZO-01',
    category: 'Izolații Termice',
    name: 'Polistiren Expandat EPS 80 Fațadă',
    shortDesc:
      'Plăci termoizolante detensionate pentru sisteme ETICS de izolare exterioară a fațadelor rezidențiale și comerciale.',
    specs: ['EPS 80 (≥ 80 kPa)', 'λ = 0.038 W/mK', 'Grosimi: 5 / 10 / 15 / 20 cm'],
    packaging: 'Bax standard (~2.5 – 5 mp în funcție de grosime) sau palet complet',
    diagramType: 'eps'
  },
  {
    id: 'eps-grafitat',
    code: 'TC-IZO-02',
    category: 'Izolații Termice',
    name: 'Polistiren Expandat Grafitat EPS 80',
    shortDesc:
      'Randament termic cu până la 20% mai ridicat datorită particulelor de grafit reflectorizante. Ideal pentru case eficiente energetic.',
    specs: ['Randament +20%', 'λ = 0.031 W/mK', 'Clasă foc E • Stabilizat UV'],
    packaging: 'Livrare la bax cu protecție sau direct paletizat pe șantier',
    diagramType: 'graphite'
  },
  {
    id: 'xps-300',
    code: 'TC-IZO-03',
    category: 'Izolații Termice',
    name: 'Polistiren Extrudat XPS 300 kPa Soclu & Pardoseli',
    shortDesc:
      'Celulație închisă cu absorbție de apă aproape zero și rezistență mecanică superioară pentru socluri, fundații și plăci pe sol.',
    specs: ['Compresiune 300 kPa', 'Absorbție apă < 0.7%', 'Suprafață rugoasă / nut-feder'],
    packaging: 'Grosimi disponibile: 2 cm, 3 cm, 5 cm, 8 cm, 10 cm',
    diagramType: 'xps'
  },
  {
    id: 'vata-bazaltica',
    code: 'TC-IZO-04',
    category: 'Izolații Termice',
    name: 'Vată Minerală Bazaltică Fațadă Dual-Density',
    shortDesc:
      'Termoizolație incombustibilă (Clasa A1) cu permeabilitate ridicată la vapori și izolare fonică excelentă.',
    specs: ['Incombustibil A1', 'λ = 0.035 W/mK', 'Permite respirația peretelui'],
    packaging: 'Plăci rigide paletizate cu folie termocontractabilă',
    diagramType: 'wool'
  },
  {
    id: 'adeziv-termosistem',
    code: 'TC-FIN-05',
    category: 'Finisaje & Adezivi',
    name: 'Adeziv & Masă de Șpaclu Fibroarmată 2-în-1',
    shortDesc:
      'Mortar adeziv flexibil armat cu microfibre pentru lipirea și șpăcluirea plăcilor de polistiren EPS/XPS și vată bazaltică.',
    specs: ['Armat cu fibre', 'Aderență > 0.08 N/mm²', 'Consum ~4–4.5 kg/mp/operație'],
    packaging: 'Sac 25 kg • 48 saci / palet (1.200 kg)',
    diagramType: 'bag'
  },
  {
    id: 'plasa-fibra',
    code: 'TC-FIN-06',
    category: 'Finisaje & Adezivi',
    name: 'Plasă Fibră de Sticlă 160 g/mp Alcalino-Rezistentă',
    shortDesc:
      'Plasă de armare profesională tratată anti-alcalii pentru prevenirea fisurilor în masa de șpaclu a termosistemului.',
    specs: ['Densitate 160 g/mp', 'Ochiuri 4 × 4 mm', 'Rezistență rupere ridicată'],
    packaging: 'Rolă 50 mp (1 m × 50 m) • Include ghidaj suprapunere 10 cm',
    diagramType: 'mesh'
  },
  {
    id: 'zidarie-bca',
    code: 'TC-ZID-07',
    category: 'Zidărie & Structură',
    name: 'Blocuri Zidărie BCA & Cărămidă cu Goluri Verticale',
    shortDesc:
      'Soluții complete de zidărie portantă și de compartimentare, cu precizie dimensională milimetrică și mortar în strat subțire.',
    specs: ['Zidărie exterioară & interioară', 'Izolare termică nativă', 'Livrare paletizată'],
    packaging: 'Calcul la metru cub (mc) / palet cu opțiune descărcare macara',
    diagramType: 'masonry'
  },
  {
    id: 'tencuiala-siliconica',
    code: 'TC-FIN-08',
    category: 'Finisaje & Adezivi',
    name: 'Tencuială Decorativă Siliconică & Grund Cuarțos',
    shortDesc:
      'Finisaj hidrofob cu efect de autocurățare, rezistent la intemperii, îngheț-dezgheț și radiații UV. Nuanțare computerizată.',
    specs: ['Granulație 1.5 / 2.0 mm', 'Structură Bob de Orez / Scoarță', '+400 nuanțe paletar'],
    packaging: 'Găleată 25 kg (acoperire ~9–11 mp/găleată)',
    diagramType: 'bucket'
  }
];

/**
 * Ilustrație tehnică SVG tip Blueprint Arhitectural pentru fiecare produs
 */
const ProductBlueprintSVG = ({ type }) => {
  return (
    <svg viewBox="0 0 240 120" className="w-full h-28 select-none" fill="none">
      {/* Grilă tehnică de fundal */}
      <defs>
        <pattern id={`grid-${type}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#E5E7EB" strokeWidth="0.75" />
        </pattern>
      </defs>
      <rect width="240" height="120" fill={`url(#grid-${type})`} />

      {type === 'eps' && (
        <g>
          {/* Placă izometrică EPS albă cu cotă portocalie */}
          <polygon points="50,68 125,34 190,60 115,94" fill="#FFFFFF" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="50,68 115,94 115,108 50,82" fill="#F1F5F9" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="115,94 190,60 190,74 115,108" fill="#E2E8F0" stroke="#181A1F" strokeWidth="1.8" />
          <line x1="40" y1="68" x2="40" y2="82" stroke="#FF5A00" strokeWidth="2" />
          <text x="16" y="78" fill="#FF5A00" fontSize="9" fontFamily="monospace" fontWeight="bold">EPS80</text>
        </g>
      )}

      {type === 'graphite' && (
        <g>
          <polygon points="50,66 125,32 190,58 115,92" fill="#323741" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="50,66 115,92 115,107 50,81" fill="#22252A" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="115,92 190,58 190,73 115,107" fill="#181A1F" stroke="#181A1F" strokeWidth="1.8" />
          {/* Săgeată reflexie termică */}
          <path d="M95 24 L115 48 L135 20" stroke="#FF5A00" strokeWidth="2.2" fill="none" />
          <circle cx="135" cy="20" r="3" fill="#FF5A00" />
          <text x="144" y="24" fill="#FF5A00" fontSize="9" fontFamily="monospace" fontWeight="bold">λ 0.031</text>
        </g>
      )}

      {type === 'xps' && (
        <g>
          {/* Placă XPS cu nut și feder */}
          <polygon points="48,65 122,33 188,59 114,91" fill="#FFF7ED" stroke="#FF5A00" strokeWidth="1.8" />
          <polygon points="48,65 114,91 114,104 48,78" fill="#FFEDD5" stroke="#181A1F" strokeWidth="1.6" />
          <polygon points="114,91 188,59 188,72 114,104" fill="#FED7AA" stroke="#181A1F" strokeWidth="1.6" />
          {/* Textură romboidală de aderență */}
          <line x1="82" y1="58" x2="148" y2="58" stroke="#FF5A00" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="94" y1="68" x2="156" y2="68" stroke="#FF5A00" strokeWidth="1" strokeDasharray="3 3" />
          <text x="16" y="30" fill="#181A1F" fontSize="9" fontFamily="monospace" fontWeight="bold">300 kPa XPS</text>
        </g>
      )}

      {type === 'wool' && (
        <g>
          {/* Strat dual density */}
          <polygon points="50,62 125,30 190,56 115,88" fill="#E5E7EB" stroke="#181A1F" strokeWidth="1.6" />
          <polygon points="50,62 115,88 115,96 50,70" fill="#FF5A00" stroke="#181A1F" strokeWidth="1.4" />
          <polygon points="50,70 115,96 115,108 50,82" fill="#9CA3AF" stroke="#181A1F" strokeWidth="1.6" />
          <polygon points="115,88 190,56 190,64 115,96" fill="#EA580C" stroke="#181A1F" strokeWidth="1.4" />
          <polygon points="115,96 190,64 190,76 115,108" fill="#6B7280" stroke="#181A1F" strokeWidth="1.6" />
          <text x="16" y="28" fill="#181A1F" fontSize="9" fontFamily="monospace" fontWeight="bold">CLASA FOC A1</text>
        </g>
      )}

      {type === 'bag' && (
        <g>
          <rect x="86" y="22" width="68" height="80" fill="#FFFFFF" stroke="#181A1F" strokeWidth="2" />
          <rect x="86" y="22" width="68" height="16" fill="#181A1F" />
          <rect x="86" y="64" width="68" height="14" fill="#FF5A00" />
          <text x="102" y="33" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="bold">25 KG</text>
          <text x="95" y="74" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="bold">CT-THERM</text>
          <line x1="96" y1="88" x2="144" y2="88" stroke="#181A1F" strokeWidth="1.5" />
        </g>
      )}

      {type === 'mesh' && (
        <g>
          {/* Rolă plasă fibră de sticlă */}
          <ellipse cx="85" cy="30" rx="18" ry="8" fill="#FFFFFF" stroke="#181A1F" strokeWidth="1.8" />
          <path d="M67 30 L67 92 C67 96 103 96 103 92 L103 30" fill="#FFF7ED" stroke="#181A1F" strokeWidth="1.8" />
          <rect x="103" y="40" width="76" height="52" fill="none" stroke="#FF5A00" strokeWidth="1.8" />
          {[115, 127, 139, 151, 163].map((x) => (
            <line key={x} x1={x} y1="40" x2={x} y2="92" stroke="#FF5A00" strokeWidth="1" />
          ))}
          {[50, 60, 70, 80].map((y) => (
            <line key={y} x1="103" y1={y} x2="179" y2={y} stroke="#FF5A00" strokeWidth="1" />
          ))}
          <text x="115" y="33" fill="#181A1F" fontSize="9" fontFamily="monospace" fontWeight="bold">160g / mp</text>
        </g>
      )}

      {type === 'masonry' && (
        <g>
          {/* Bloc izometric zidărie */}
          <polygon points="64,46 122,22 176,44 118,68" fill="#FFFFFF" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="64,46 118,68 118,104 64,82" fill="#F8FAFC" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="118,68 176,44 176,80 118,104" fill="#E2E8F0" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="96,46 122,35 144,44 118,55" fill="none" stroke="#FF5A00" strokeWidth="1.5" />
        </g>
      )}

      {type === 'bucket' && (
        <g>
          <ellipse cx="120" cy="34" rx="38" ry="10" fill="#181A1F" />
          <path d="M84 36 L92 96 C92 101 148 101 148 96 L156 36" fill="#FFFFFF" stroke="#181A1F" strokeWidth="2" />
          <rect x="90" y="56" width="60" height="18" fill="#FF5A00" />
          <text x="98" y="68" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" fontWeight="bold">SILICON 25K</text>
        </g>
      )}

      {/* Marcaje de colț tip vizor tehnic */}
      <path d="M8 18 L8 8 L18 8" stroke="#181A1F" strokeWidth="1.2" />
      <path d="M222 8 L232 8 L232 18" stroke="#181A1F" strokeWidth="1.2" />
      <path d="M8 102 L8 112 L18 112" stroke="#181A1F" strokeWidth="1.2" />
      <path d="M222 112 L232 112 L232 102" stroke="#181A1F" strokeWidth="1.2" />
    </svg>
  );
};

/**
 * ============================================================================
 * COMPONENTĂ: CORTINA DE TRANZIȚIE INDUSTRIALĂ (PageTransition)
 * ============================================================================
 */
const IndustrialCurtain = ({ transitionState }) => {
  if (!transitionState.active) return null;

  const targetMeta = {
    group: { code: '00 // HUB CORPORATIV', label: 'THEOGROUP' },
    construct: { code: '01 // DIVIZIA CONSTRUCȚII & IZOLAȚII', label: 'THEOCONSTRUCT' },
    piesa: { code: '02 // DIVIZIA PIESE AUTO & VIN', label: 'THEOPIESA' }
  }[transitionState.target];

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      {/* Stratul 1: Lamă Industrială Portocalie (#FF5A00) */}
      <div
        className={`absolute inset-0 bg-[#FF5A00] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          transitionState.phase === 'cover'
            ? 'translate-y-0'
            : transitionState.phase === 'reveal'
            ? '-translate-y-full'
            : 'translate-y-full'
        }`}
      />

      {/* Stratul 2: Panou Antracit (#181A1F) cu telemetrie și logo divizie */}
      <div
        className={`absolute inset-0 bg-[#181A1F] flex flex-col items-center justify-center border-y-4 border-[#FF5A00] transition-transform duration-500 delay-75 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          transitionState.phase === 'cover'
            ? 'translate-y-0'
            : transitionState.phase === 'reveal'
            ? '-translate-y-full'
            : 'translate-y-full'
        }`}
      >
        <div className="text-center px-6">
          <div className="font-mono text-xs tracking-[0.28em] text-[#FF5A00] mb-4 uppercase">
            {targetMeta.code}
          </div>
          <div className="scale-110 flex justify-center">
            {transitionState.target === 'construct' && <TheoConstructLogo size="lg" darkBg={true} />}
            {transitionState.target === 'piesa' && <TheoPiesaLogo size="lg" darkBg={true} />}
            {transitionState.target === 'group' && <TheoGroupLogo darkBg={true} />}
          </div>
          <div className="mt-6 w-48 h-[2px] bg-[#2E323B] mx-auto overflow-hidden">
            <div className="h-full bg-[#FF5A00] w-full animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * COMPONENTĂ: HEADER & FLOATING DIVISION SWITCHER (NavbarSwitcher)
 * ============================================================================
 */
const NavbarSwitcher = ({ currentPage, onNavigate, quoteListCount, onOpenQuote }) => {
  const isDark = currentPage === 'piesa';

  return (
    <>
      {/* Top Structural Header */}
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-300 ${
          isDark
            ? 'bg-[#181A1F]/95 border-[#2E323B] text-white'
            : 'bg-white/95 border-[#E5E7EB] text-[#181A1F]'
        } backdrop-blur-md`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Brand Activ */}
          <button
            onClick={() => onNavigate('group')}
            className="text-left focus:outline-none group flex items-center gap-3"
            title="Înapoi la TheoGroup Hub"
          >
            {currentPage === 'group' && <TheoGroupLogo darkBg={false} />}
            {currentPage === 'construct' && <TheoConstructLogo size="sm" darkBg={false} />}
            {currentPage === 'piesa' && <TheoPiesaLogo size="sm" darkBg={true} />}
          </button>

          {/* Desktop Center Switcher (Structural Pill-Bar) */}
          <nav
            aria-label="Comutator Divizii TheoGroup"
            className={`hidden lg:flex items-center p-1 border ${
              isDark ? 'bg-[#22252A] border-[#2E323B]' : 'bg-[#F8F9FA] border-[#E5E7EB]'
            }`}
          >
            {[
              { id: 'group', label: 'THEOGROUP', tag: 'HUB' },
              { id: 'construct', label: 'THEOCONSTRUCT', tag: '01' },
              { id: 'piesa', label: 'THEOPIESA', tag: '02' }
            ].map((tab) => {
              const active = currentPage === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onNavigate(tab.id)}
                  className={`px-4 py-2 text-xs font-chakra font-bold tracking-[0.14em] transition-all flex items-center gap-2 ${
                    active
                      ? 'bg-[#FF5A00] text-white'
                      : isDark
                      ? 'text-zinc-400 hover:text-white'
                      : 'text-zinc-600 hover:text-[#181A1F]'
                  }`}
                >
                  <span className={`font-mono text-[10px] ${active ? 'text-white/90' : 'text-[#FF5A00]'}`}>
                    [{tab.tag}]
                  </span>
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Dreapta: Contact rapid + Lista cerere Construct */}
          <div className="flex items-center gap-2 sm:gap-3">
            {currentPage === 'construct' && (
              <button
                onClick={() => onOpenQuote()}
                className="relative px-3.5 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider border border-[#181A1F] bg-[#181A1F] text-white hover:bg-[#FF5A00] hover:border-[#FF5A00] transition-colors flex items-center gap-2"
              >
                <ClipboardList className="w-4 h-4 text-[#FF5A00] group-hover:text-white" />
                <span className="hidden sm:inline">Listă Ofertă</span>
                {quoteListCount > 0 && (
                  <span className="bg-[#FF5A00] text-white text-[11px] font-mono px-1.5 py-0.5 leading-none">
                    {quoteListCount}
                  </span>
                )}
              </button>
            )}

            <a
              href={BRAND_CONFIG.phoneHref}
              className={`hidden md:inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-chakra font-bold tracking-wider border transition-colors ${
                isDark
                  ? 'border-[#2E323B] bg-[#22252A] text-white hover:border-[#FF5A00]'
                  : 'border-[#E5E7EB] bg-[#F8F9FA] text-[#181A1F] hover:border-[#181A1F]'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#FF5A00]" />
              {BRAND_CONFIG.phoneDisplay}
            </a>

            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                currentPage === 'piesa'
                  ? 'Salut TheoPiesa! Doresc o ofertă pentru piese auto.'
                  : currentPage === 'construct'
                  ? 'Salut TheoConstruct! Doresc o ofertă pentru materiale de construcții / izolații.'
                  : 'Salut TheoGroup! Doresc informații despre diviziile Construct / Piesa.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider bg-[#FF5A00] text-white hover:bg-[#e04f00] transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Fixed Bottom Precision Switcher Bar */}
      <div className="lg:hidden fixed bottom-4 inset-x-4 z-40 flex justify-center pointer-events-none">
        <div className="pointer-events-auto bg-[#181A1F] border border-[#2E323B] p-1 shadow-2xl flex items-center w-full max-w-md justify-between">
          {[
            { id: 'group', label: 'GROUP' },
            { id: 'construct', label: 'CONSTRUCT' },
            { id: 'piesa', label: 'PIESA' }
          ].map((tab) => {
            const active = currentPage === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onNavigate(tab.id)}
                className={`flex-1 py-2.5 text-[11px] font-chakra font-bold tracking-[0.14em] transition-colors ${
                  active ? 'bg-[#FF5A00] text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

/**
 * ============================================================================
 * COMPONENTĂ: DRAWER LATERAL PENTRU CERERE OFERTĂ CONSTRUCT (QuoteModal)
 * ============================================================================
 */
const QuoteDrawer = ({
  isOpen,
  onClose,
  selectedItems,
  onRemoveItem,
  onClearItems,
  prefilledNotes,
  setPrefilledNotes
}) => {
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [needsCrane, setNeedsCrane] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrorMsg('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const buildWhatsAppMessage = () => {
    const itemsText =
      selectedItems.length > 0
        ? selectedItems.map((it, idx) => `${idx + 1}. ${it.name} (${it.code})`).join('\n')
        : 'Cerere ofertă generală materiale construcții';

    return [
      'Salut *TheoConstruct*! Doresc o ofertă personalizată:',
      '',
      '*Produse selectate:*',
      itemsText,
      '',
      prefilledNotes ? `*Cantități / Detalii necesar:*\n${prefilledNotes}\n` : '',
      siteLocation ? `*Localitate livrare (șantier):* ${siteLocation}` : '',
      `*Descărcare mecanizată (macara):* ${needsCrane ? 'DA, solicit descărcare cu macara' : 'Nu / Descărcare proprie'}`,
      clientName ? `*Nume:* ${clientName}` : '',
      clientPhone ? `*Telefon:* ${clientPhone}` : ''
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!clientPhone.trim() || clientPhone.trim().length < 9) {
      setErrorMsg('Te rugăm să introduci un număr de telefon valid pentru a-ți comunica oferta.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const url = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      buildWhatsAppMessage()
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#181A1F]/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-xl bg-white text-[#181A1F] h-full overflow-y-auto border-l-2 border-[#FF5A00] flex flex-col justify-between">
        <div>
          {/* Drawer Header */}
          <div className="px-6 py-5 bg-[#181A1F] text-white flex items-center justify-between border-b border-[#2E323B]">
            <div>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#FF5A00] uppercase block">
                THEOCONSTRUCT // OFERTARE B2B & REZIDENȚIAL
              </span>
              <h3 className="font-chakra font-bold text-xl tracking-tight mt-0.5">
                Solicitare Ofertă & Transport Șantier
              </h3>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 border border-[#2E323B] hover:border-[#FF5A00] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
              aria-label="Închide panoul"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {submitted ? (
            <div className="p-8">
              <div className="border-2 border-[#181A1F] bg-[#F8F9FA] p-6">
                <div className="w-12 h-12 bg-[#FF5A00] text-white flex items-center justify-center mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest mb-1">
                  CERERE ÎNREGISTRATĂ
                </div>
                <h4 className="font-chakra font-bold text-2xl mb-2">
                  Mulțumim{clientName ? `, ${clientName}` : ''}! Calculăm oferta ta.
                </h4>
                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  Un consultant tehnic TheoConstruct verifică stocul și costul optim de transport pentru{' '}
                  <strong className="text-[#181A1F]">{siteLocation || 'șantierul tău'}</strong> și te va contacta la{' '}
                  <strong className="text-[#181A1F]">{clientPhone}</strong>.
                </p>

                <div className="border-t border-[#E5E7EB] pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
                    Vrei răspuns prioritar în câteva minute sau ai poze cu lista de la meșter?
                  </p>
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="w-full py-3.5 px-5 bg-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-sm hover:bg-[#e04f00] transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Trimite copia cererii și pe WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="p-6 space-y-6">
              {/* Produse Selectate */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F]">
                    01 // Repere în cererea ta ({selectedItems.length})
                  </label>
                  {selectedItems.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearItems}
                      className="text-xs text-zinc-500 hover:text-[#FF5A00] underline"
                    >
                      Golește lista
                    </button>
                  )}
                </div>

                {selectedItems.length === 0 ? (
                  <div className="p-3.5 bg-[#F8F9FA] border border-[#E5E7EB] text-xs text-zinc-600">
                    Niciun produs individual bifat — scrie mai jos direct lista de materiale sau suprafața casei.
                  </div>
                ) : (
                  <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] bg-[#F8F9FA]">
                    {selectedItems.map((item) => (
                      <div key={item.id} className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                        <div>
                          <span className="font-mono text-[10px] text-[#FF5A00] block">{item.code}</span>
                          <span className="text-sm font-semibold text-[#181A1F]">{item.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1.5 text-zinc-400 hover:text-[#FF5A00] transition-colors"
                          title="Elimină produsul"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cantitate / Necesar */}
              <div>
                <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-2">
                  02 // Cantitate estimată sau lista de materiale
                </label>
                <textarea
                  rows={4}
                  value={prefilledNotes}
                  onChange={(e) => setPrefilledNotes(e.target.value)}
                  placeholder="Ex: 180 mp polistiren EPS 80 de 10 cm + adeziv, plasă și dibluri aferente. Sau: am proiectul pentru o casă P+1..."
                  className="w-full border border-[#181A1F]/30 focus:border-[#FF5A00] bg-white px-3.5 py-3 text-sm focus:outline-none"
                />
              </div>

              {/* Logistică Șantier (Detaliu esențial în construcții) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-2">
                    03 // Localitate Șantier
                  </label>
                  <input
                    type="text"
                    value={siteLocation}
                    onChange={(e) => setSiteLocation(e.target.value)}
                    placeholder="Ex: București / Ilfov / Ploiești..."
                    className="w-full border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>

                <div className="flex flex-col justify-end">
                  <button
                    type="button"
                    onClick={() => setNeedsCrane(!needsCrane)}
                    className={`w-full px-3.5 py-2.5 border text-left text-xs font-semibold flex items-center justify-between transition-colors ${
                      needsCrane
                        ? 'border-[#FF5A00] bg-[#FFF7ED] text-[#181A1F]'
                        : 'border-[#E5E7EB] bg-[#F8F9FA] text-zinc-600'
                    }`}
                  >
                    <span>Descărcare cu macara?</span>
                    <span
                      className={`px-2 py-0.5 font-mono text-[10px] ${
                        needsCrane ? 'bg-[#FF5A00] text-white' : 'bg-zinc-200 text-zinc-700'
                      }`}
                    >
                      {needsCrane ? 'DA' : 'NU'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Date Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5E7EB]">
                <div>
                  <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-1.5">
                    Nume / Companie
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Numele tău"
                    className="w-full border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-1.5">
                    Telefon Contact *
                  </label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="07XX XXX XXX"
                    className="w-full border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-50 border-l-4 border-[#FF5A00] text-xs text-red-900 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#FF5A00] shrink-0" />
                  {errorMsg}
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#181A1F] hover:bg-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <span>Trimite Cererea de Ofertă</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="w-full py-3.5 px-6 bg-white border-2 border-[#FF5A00] text-[#181A1F] hover:bg-[#FF5A00] hover:text-white font-chakra font-bold uppercase tracking-wider text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#FF5A00] group-hover:text-white" />
                  <span>Trimite direct pe WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-4 bg-[#F8F9FA] border-t border-[#E5E7EB] text-xs text-zinc-500 flex items-center justify-between">
          <span>Fără obligație de cumpărare.</span>
          <a href={BRAND_CONFIG.phoneHref} className="font-bold text-[#181A1F] hover:text-[#FF5A00]">
            Urgențe: {BRAND_CONFIG.phoneDisplay}
          </a>
        </div>
      </aside>
    </div>
  );
};

/**
 * ============================================================================
 * PAGINA 1: THEOGROUP — HUB CORPORATIV SPLIT-SCREEN (`/`)
 * ============================================================================
 */
const HomeGroupPage = ({ onNavigate }) => {
  const [hoveredSide, setHoveredSide] = useState(null); // 'construct' | 'piesa' | null

  return (
    <div className="bg-white text-[#181A1F]">
      {/* 1. HERO INTERACTIV SPLIT-SCREEN (50/50 -> 58/42 la hover pe desktop) */}
      <section className="relative min-h-[calc(100vh-5rem)] flex flex-col lg:flex-row border-b border-[#E5E7EB] overflow-hidden">
        {/* PANOU STÂNGA: THEOCONSTRUCT (LIGHT ARCHITECTURAL) */}
        <div
          onMouseEnter={() => setHoveredSide('construct')}
          onMouseLeave={() => setHoveredSide(null)}
          onClick={() => onNavigate('construct')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('construct')}
          className={`relative cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-white text-[#181A1F] border-b lg:border-b-0 lg:border-r border-[#E5E7EB] flex flex-col justify-between p-6 sm:p-12 lg:p-14 group ${
            hoveredSide === 'construct'
              ? 'lg:w-[58%]'
              : hoveredSide === 'piesa'
              ? 'lg:w-[42%]'
              : 'lg:w-1/2'
          }`}
        >
          {/* Fundal grilă arhitecturală subtilă */}
          <div
            className="absolute inset-0 pointer-events-none opacity-65 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              backgroundImage:
                'linear-gradient(to right, #F1F5F9 1px, transparent 1px), linear-gradient(to bottom, #F1F5F9 1px, transparent 1px)',
              backgroundSize: '36px 36px'
            }}
          />

          {/* Linie superioară activă la hover */}
          <div className="absolute top-0 left-0 h-1 bg-[#FF5A00] w-0 group-hover:w-full transition-all duration-500" />

          {/* Header Divizie 01 */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#F8F9FA] border border-[#E5E7EB] font-mono text-[11px] font-semibold tracking-[0.18em] text-[#181A1F]">
              <span className="w-2 h-2 bg-[#FF5A00]" />
              DIVIZIA 01 // CONSTRUCȚII & IZOLAȚII
            </span>
            <span className="font-mono text-xs text-zinc-400 group-hover:text-[#FF5A00] transition-colors">
              [EPS • XPS • ZIDĂRIE]
            </span>
          </div>

          {/* Corp Central Construct */}
          <div className="relative z-10 my-10 lg:my-14 max-w-xl">
            <div className="mb-6">
              <TheoConstructLogo size="lg" darkBg={false} showSubtitle={true} />
            </div>

            <h1 className="font-chakra font-bold text-3xl sm:text-4xl xl:text-5xl leading-[1.08] tracking-tight text-[#181A1F] mb-4">
              Sisteme complete de termoizolații și materiale grele, livrate direct la șantier.
            </h1>

            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-8">
              Polistiren expandat și extrudat de înaltă densitate, adezivi, vată bazaltică și zidărie.
              Calculăm necesarul exact pe proiect și optimizăm transportul paletizat.
            </p>

            {/* Specificații rapide */}
            <div className="grid grid-cols-3 gap-2 border-t border-b border-[#E5E7EB] py-3.5 mb-8 bg-white/80">
              <div>
                <span className="font-mono text-[10px] text-zinc-400 block">SPECIALIZARE</span>
                <span className="font-chakra font-bold text-xs sm:text-sm">Termosisteme</span>
              </div>
              <div className="border-l border-[#E5E7EB] pl-3">
                <span className="font-mono text-[10px] text-zinc-400 block">CALCULATOR</span>
                <span className="font-chakra font-bold text-xs sm:text-sm">Necesar / mp</span>
              </div>
              <div className="border-l border-[#E5E7EB] pl-3">
                <span className="font-mono text-[10px] text-zinc-400 block">LOGISTICĂ</span>
                <span className="font-chakra font-bold text-xs sm:text-sm">Livrare Șantier</span>
              </div>
            </div>

            <span className="inline-flex items-center gap-3 px-6 py-4 bg-[#181A1F] group-hover:bg-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-sm transition-colors">
              <span>Intră în divizia Construct</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
            </span>
          </div>

          {/* Footer panou */}
          <div className="relative z-10 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>01 / THEOCONSTRUCT</span>
            <span className="group-hover:text-[#181A1F] transition-colors">CERERE OFERTĂ RAPIDĂ →</span>
          </div>
        </div>

        {/* PANOU DREAPTA: THEOPIESA (DARK MECHANICAL PRECISION) */}
        <div
          onMouseEnter={() => setHoveredSide('piesa')}
          onMouseLeave={() => setHoveredSide(null)}
          onClick={() => onNavigate('piesa')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('piesa')}
          className={`relative cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#181A1F] text-white flex flex-col justify-between p-6 sm:p-12 lg:p-14 group ${
            hoveredSide === 'piesa'
              ? 'lg:w-[58%]'
              : hoveredSide === 'construct'
              ? 'lg:w-[42%]'
              : 'lg:w-1/2'
          }`}
        >
          {/* Fundal grilă mecanică dark */}
          <div
            className="absolute inset-0 pointer-events-none opacity-45 group-hover:opacity-80 transition-opacity duration-500"
            style={{
              backgroundImage:
                'linear-gradient(to right, #262A33 1px, transparent 1px), linear-gradient(to bottom, #262A33 1px, transparent 1px)',
              backgroundSize: '36px 36px'
            }}
          />

          {/* Linie superioară activă la hover */}
          <div className="absolute top-0 left-0 h-1 bg-[#FF5A00] w-0 group-hover:w-full transition-all duration-500" />

          {/* Header Divizie 02 */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#22252A] border border-[#2E323B] font-mono text-[11px] font-semibold tracking-[0.18em] text-zinc-200">
              <span className="w-2 h-2 bg-[#FF5A00]" />
              DIVIZIA 02 // PIESE AUTO & FLOTE
            </span>
            <span className="font-mono text-xs text-zinc-500 group-hover:text-[#FF5A00] transition-colors">
              [IDENTIFICARE 100% VIN]
            </span>
          </div>

          {/* Corp Central Piesa */}
          <div className="relative z-10 my-10 lg:my-14 max-w-xl">
            <div className="mb-6">
              <TheoPiesaLogo size="lg" darkBg={true} showSubtitle={true} />
            </div>

            <h2 className="font-chakra font-bold text-3xl sm:text-4xl xl:text-5xl leading-[1.08] tracking-tight text-white mb-4">
              Orice piesă auto, verificată exact după seria de șasiu (VIN). Zero erori.
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
              Acces direct la stocurile marilor importatori OEM și Aftermarket. Nu pierzi timp în
              cataloage complicate și nu riști să rămâi cu mașina pe elevator din cauza unei piese greșite.
            </p>

            {/* Specificații rapide */}
            <div className="grid grid-cols-3 gap-2 border-t border-b border-[#2E323B] py-3.5 mb-8 bg-[#181A1F]/80">
              <div>
                <span className="font-mono text-[10px] text-zinc-500 block">PRECIZIE</span>
                <span className="font-chakra font-bold text-xs sm:text-sm text-white">100% Serie VIN</span>
              </div>
              <div className="border-l border-[#2E323B] pl-3">
                <span className="font-mono text-[10px] text-zinc-500 block">OPȚIUNI</span>
                <span className="font-chakra font-bold text-xs sm:text-sm text-white">OE & Aftermarket</span>
              </div>
              <div className="border-l border-[#2E323B] pl-3">
                <span className="font-mono text-[10px] text-zinc-500 block">RĂSPUNS</span>
                <span className="font-chakra font-bold text-xs sm:text-sm text-white">WhatsApp / Apel</span>
              </div>
            </div>

            <span className="inline-flex items-center gap-3 px-6 py-4 bg-[#FF5A00] group-hover:bg-white group-hover:text-[#181A1F] text-white font-chakra font-bold uppercase tracking-wider text-sm transition-colors">
              <span>Intră în divizia Piesa</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
            </span>
          </div>

          {/* Footer panou */}
          <div className="relative z-10 flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>02 / THEOPIESA</span>
            <span className="group-hover:text-white transition-colors">TERMINAL IDENTIFICARE VIN →</span>
          </div>
        </div>
      </section>

      {/* 2. SECȚIUNE „DESPRE GRUP” — ASYMMETRIC BENTO GRID */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
              ARHITECTURA THEOGROUP // B2B & B2C
            </span>
            <h2 className="font-chakra font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#181A1F]">
              Două divizii specializate. Același standard de execuție.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-600 max-w-md">
            Am eliminat coșurile online confuze în favoarea ofertării tehnice verificate de oameni
            care cunosc atât șantierul, cât și mecanica auto.
          </p>
        </div>

        {/* Grilă Bento Asimetrică cu linii de 1px */}
        <div className="grid grid-cols-1 md:grid-cols-12 border border-[#181A1F] bg-[#181A1F] gap-[1px]">
          {/* Bento 1 - 7 coloane */}
          <div className="md:col-span-7 bg-white p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex items-start justify-between mb-8">
              <span className="font-mono text-xs font-bold text-[#FF5A00]">01 // APROVIZIONARE DIRECTĂ</span>
              <Truck className="w-7 h-7 text-[#181A1F]" />
            </div>
            <div>
              <h3 className="font-chakra font-bold text-2xl sm:text-3xl mb-3">
                Livrare rapidă din stoc sau direct din depozitele regionale ale producătorilor
              </h3>
              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                Fie că ai nevoie de 25 de paleți de polistiren descărcați direct la fundație, fie de un
                kit de distribuție original în aceeași zi pentru mașina din service, scurtăm lanțul de
                intermediari.
              </p>
            </div>
          </div>

          {/* Bento 2 - 5 coloane */}
          <div className="md:col-span-5 bg-[#F8F9FA] p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex items-start justify-between mb-8">
              <span className="font-mono text-xs font-bold text-[#FF5A00]">02 // ZERO COMENZI GREȘITE</span>
              <ShieldCheck className="w-7 h-7 text-[#181A1F]" />
            </div>
            <div>
              <h3 className="font-chakra font-bold text-2xl mb-3">
                Consultanță tehnică reală înainte de facturare
              </h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Verificăm compatibilitatea 100% pe seria de șasiu (VIN) la piese auto și calculăm
                pierderile tehnologice reale la termosisteme ca să nu rămâi fără adeziv la jumătatea lucrării.
              </p>
            </div>
          </div>

          {/* Bento 3 - 5 coloane Dark */}
          <div className="md:col-span-5 bg-[#181A1F] text-white p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex items-start justify-between mb-8">
              <span className="font-mono text-xs font-bold text-[#FF5A00]">03 // UN SINGUR PUNCT DE CONTACT</span>
              <Building2 className="w-7 h-7 text-[#FF5A00]" />
            </div>
            <div>
              <h3 className="font-chakra font-bold text-2xl mb-3">
                Partener complet pentru constructori, dezvoltatori și flote
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Ai o echipă de construcții? Aprovizionăm șantierul prin <strong className="text-white">TheoConstruct</strong> și
                întreținem dubele și utilajele firmei prin <strong className="text-white">TheoPiesa</strong>.
              </p>
            </div>
          </div>

          {/* Bento 4 - 7 coloane */}
          <div className="md:col-span-7 bg-white p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex items-start justify-between mb-8">
              <span className="font-mono text-xs font-bold text-[#FF5A00]">04 // VITEZĂ COMERCIALĂ</span>
              <MessageSquare className="w-7 h-7 text-[#181A1F]" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-md">
                <h3 className="font-chakra font-bold text-2xl mb-3">
                  Oferte direct pe WhatsApp sau telefon, fără conturi și formulare interminabile
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  Ne trimiți poza cu talonul mașinii sau lista scrisă de mână de pe șantier și primești
                  oferta clară, cu alternative de preț și termen ferm de livrare.
                </p>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button
                  onClick={() => onNavigate('construct')}
                  className="px-5 py-3 bg-[#181A1F] hover:bg-[#FF5A00] text-white font-chakra font-bold text-xs uppercase tracking-wider transition-colors text-left flex items-center justify-between gap-3"
                >
                  <span>Ofertă Construct</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('piesa')}
                  className="px-5 py-3 border border-[#181A1F] hover:border-[#FF5A00] hover:text-[#FF5A00] text-[#181A1F] font-chakra font-bold text-xs uppercase tracking-wider transition-colors text-left flex items-center justify-between gap-3"
                >
                  <span>Ofertă Piesa VIN</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/**
 * ============================================================================
 * PAGINA 2: THEOCONSTRUCT (`/construct` — LIGHT ARCHITECTURAL THEME)
 * ============================================================================
 */
const ConstructPage = ({
  quoteItems,
  onAddProductToQuote,
  onOpenQuoteWithNotes,
  onNavigate
}) => {
  const [activeCategory, setActiveCategory] = useState('Toate');

  // State pentru Calculatorul Rapid de Termosistem (valoare reală pentru clientul de polistiren)
  const [wallArea, setWallArea] = useState(160); // mp
  const [epsThickness, setEpsThickness] = useState('10 cm');
  const [epsType, setEpsType] = useState('Polistiren Expandat EPS 80 Fațadă');

  const categories = ['Toate', 'Izolații Termice', 'Zidărie & Structură', 'Finisaje & Adezivi'];

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Toate') return CONSTRUCT_PRODUCTS;
    return CONSTRUCT_PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Calcul estimativ profesional pentru un termosistem complet
  const calculatedSystem = useMemo(() => {
    const cleanArea = Math.max(10, Number(wallArea) || 0);
    const areaWithWaste = Math.ceil(cleanArea * 1.05); // +5% pierderi tăiere plăci
    const sqmPerPack = {
      '5 cm': 5.0,
      '10 cm': 2.5,
      '15 cm': 1.5,
      '20 cm': 1.0
    }[epsThickness] || 2.5;

    const packsCount = Math.ceil(areaWithWaste / sqmPerPack);
    // ~8.5 kg/mp total (lipire + masă de șpaclu) => saci de 25kg
    const adhesiveBags = Math.ceil((cleanArea * 8.5) / 25);
    // Plasă fibră 50mp/rolă cu +10% suprapuneri
    const meshRolls = Math.ceil((cleanArea * 1.1) / 50);
    // 6 dibluri / mp
    const anchorsCount = Math.ceil(cleanArea * 6);

    return {
      areaWithWaste,
      packsCount,
      adhesiveBags,
      meshRolls,
      anchorsCount
    };
  }, [wallArea, epsThickness]);

  const handleSendCalculationToQuote = () => {
    const summary = [
      `CALCUL TERMOSISTEM FAȚADĂ (${wallArea} mp utili):`,
      `• Tip izolație: ${epsType} — grosime ${epsThickness}`,
      `• Necesar estimat polistiren (+5% pierderi): ~${calculatedSystem.areaWithWaste} mp (~${calculatedSystem.packsCount} baxuri)`,
      `• Adeziv lipire + șpăcluire (saci 25kg): ~${calculatedSystem.adhesiveBags} saci`,
      `• Plasă fibră sticlă 160g (role 50mp): ~${calculatedSystem.meshRolls} role`,
      `• Dibluri fixare termosistem (6 buc/mp): ~${calculatedSystem.anchorsCount} buc`
    ].join('\n');

    const matchingProduct =
      CONSTRUCT_PRODUCTS.find((p) =>
        epsType.includes('Grafitat')
          ? p.id === 'eps-grafitat'
          : epsType.includes('XPS')
          ? p.id === 'xps-300'
          : p.id === 'eps-80'
      ) || CONSTRUCT_PRODUCTS[0];

    onOpenQuoteWithNotes(matchingProduct, summary);
  };

  return (
    <div className="bg-white text-[#181A1F] pb-20 lg:pb-0">
      {/* 1. HERO SECTION CONSTRUCT */}
      <section className="relative border-b border-[#E5E7EB] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, #F1F5F9 1px, transparent 1px), linear-gradient(to bottom, #F1F5F9 1px, transparent 1px)',
            backgroundSize: '44px 44px'
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F8F9FA] border border-[#E5E7EB] font-mono text-xs text-[#181A1F] mb-6">
              <span className="w-2 h-2 bg-[#FF5A00]" />
              DIVIZIA 01 // TERMOIZOLAȚII, POLISTIREN & MATERIALE GRELE
            </div>

            <h1 className="font-chakra font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#181A1F] mb-6">
              Materiale de construcții și sisteme de izolații pentru{' '}
              <span className="text-[#FF5A00]">proiecte durabile.</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed mb-8">
              Lucrăm pe bază de ofertă personalizată pe volum, ca să primești prețul corect de depozit,
              densitatea reală la polistiren și transport paletizat direct la adresa șantierului.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenQuoteWithNotes(null, '')}
                className="px-7 py-4 bg-[#FF5A00] hover:bg-[#181A1F] text-white font-chakra font-bold uppercase tracking-wider text-sm transition-colors inline-flex items-center gap-3"
              >
                <span>Cere o ofertă personalizată</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#calculator-termosistem"
                className="px-6 py-4 bg-white border border-[#181A1F] hover:bg-[#F8F9FA] text-[#181A1F] font-chakra font-bold uppercase tracking-wider text-sm transition-colors inline-flex items-center gap-2.5"
              >
                <Calculator className="w-4 h-4 text-[#FF5A00]" />
                <span>Calculator rapid termosistem</span>
              </a>
            </div>
          </div>

          {/* Panou lateral cu emblema oficială și repere tehnice */}
          <div className="lg:col-span-4">
            <div className="border-2 border-[#181A1F] bg-white p-6 sm:p-8 relative">
              <div className="absolute -top-3 right-6 bg-[#FF5A00] text-white font-mono text-[10px] px-2.5 py-0.5 uppercase tracking-widest">
                OFERTARE DIRECTĂ
              </div>
              <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
                <TheoConstructLogo size="md" darkBg={false} showSubtitle={true} />
              </div>
              <ul className="space-y-3.5 text-sm">
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                  <span>
                    <strong>Polistiren EPS 80 / 100 / Grafitat & XPS</strong> la densitate certificată
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                  <span>
                    <strong>Pachet complet termosistem:</strong> adeziv, plasă 160g, dibluri, colțare, decorativă
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                  <span>
                    <strong>Preț calculat pe cantitate</strong> și distanța până la șantier
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CALCULATOR RAPID NECESAR TERMOSISTEM (Elimină principala fricțiune a clientului) */}
      <section id="calculator-termosistem" className="bg-[#F8F9FA] border-b border-[#E5E7EB] py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="border border-[#181A1F] bg-white grid grid-cols-1 lg:grid-cols-12">
            {/* Input-uri Calculator */}
            <div className="lg:col-span-7 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#E5E7EB]">
              <div className="flex items-center gap-2 font-mono text-xs text-[#FF5A00] uppercase tracking-widest mb-2">
                <Calculator className="w-4 h-4" />
                INSTRUMENT TEHNIC CLIENT // ESTIMATOR TERMOSISTEM
              </div>
              <h2 className="font-chakra font-bold text-2xl sm:text-3xl text-[#181A1F] mb-2">
                Nu știi exact câte baxuri și câți saci îți trebuie?
              </h2>
              <p className="text-sm text-zinc-600 mb-8">
                Introdu suprafața aproximativă a fațadei și grosimea dorită. Calculăm instant necesarul
                orientativ și îl poți trimite cu un click spre ofertare.
              </p>

              <div className="space-y-6">
                {/* Suprafața fațadei */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-chakra font-bold uppercase tracking-wider">
                      1. Suprafață fațadă de izolat (mp)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={10}
                        max={5000}
                        value={wallArea}
                        onChange={(e) => setWallArea(e.target.value)}
                        className="w-24 border border-[#181A1F] px-2.5 py-1 text-right font-mono font-bold text-sm focus:border-[#FF5A00] focus:outline-none"
                      />
                      <span className="font-mono text-xs font-bold">mp</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={600}
                    step={10}
                    value={Math.min(600, Number(wallArea) || 30)}
                    onChange={(e) => setWallArea(Number(e.target.value))}
                    className="w-full accent-[#FF5A00] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-zinc-400 mt-1">
                    <span>30 mp (Anexă / Soclu)</span>
                    <span>180 mp (Casă medie)</span>
                    <span>600+ mp (Imobil / Hală)</span>
                  </div>
                </div>

                {/* Grosime și Tip Polistiren */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-2">
                      2. Grosime Polistiren
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {['5 cm', '10 cm', '15 cm', '20 cm'].map((thick) => (
                        <button
                          key={thick}
                          type="button"
                          onClick={() => setEpsThickness(thick)}
                          className={`py-2.5 font-mono text-xs font-bold border transition-colors ${
                            epsThickness === thick
                              ? 'bg-[#181A1F] text-white border-[#181A1F]'
                              : 'bg-[#F8F9FA] text-[#181A1F] border-[#E5E7EB] hover:border-[#181A1F]'
                          }`}
                        >
                          {thick}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-2">
                      3. Tip Izolație
                    </label>
                    <select
                      value={epsType}
                      onChange={(e) => setEpsType(e.target.value)}
                      className="w-full border border-[#181A1F] bg-white px-3 py-2.5 text-xs font-semibold focus:border-[#FF5A00] focus:outline-none"
                    >
                      <option value="Polistiren Expandat EPS 80 Fațadă">Polistiren EPS 80 Fațadă (Standard)</option>
                      <option value="Polistiren Expandat Grafitat EPS 80">Polistiren Grafitat EPS 80 (+20% Eficiență)</option>
                      <option value="Polistiren EPS 100 Densitate Mare">Polistiren EPS 100 (Densitate Superioară)</option>
                      <option value="Polistiren Extrudat XPS 300 kPa">Polistiren Extrudat XPS 300 (Soclu / Pardoseli)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Rezultat Necesar + CTA Precompletare */}
            <div className="lg:col-span-5 bg-[#181A1F] text-white p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#2E323B] pb-4 mb-5">
                  <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-wider">
                    NECESAR ESTIMAT ({wallArea} MP)
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{epsThickness}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="border border-[#2E323B] bg-[#22252A] p-3.5">
                    <span className="font-mono text-[10px] text-zinc-400 block">POLISTIREN (+5%)</span>
                    <span className="font-chakra font-bold text-2xl text-white">
                      ~{calculatedSystem.packsCount} <small className="text-xs font-normal text-zinc-400">baxuri</small>
                    </span>
                    <span className="block text-[11px] text-[#FF5A00] font-mono">
                      ({calculatedSystem.areaWithWaste} mp total)
                    </span>
                  </div>

                  <div className="border border-[#2E323B] bg-[#22252A] p-3.5">
                    <span className="font-mono text-[10px] text-zinc-400 block">ADEZIV & ȘPACLU</span>
                    <span className="font-chakra font-bold text-2xl text-white">
                      ~{calculatedSystem.adhesiveBags} <small className="text-xs font-normal text-zinc-400">saci 25kg</small>
                    </span>
                    <span className="block text-[11px] text-zinc-400 font-mono">lipire + armare</span>
                  </div>

                  <div className="border border-[#2E323B] bg-[#22252A] p-3.5">
                    <span className="font-mono text-[10px] text-zinc-400 block">PLASĂ FIBRĂ 160G</span>
                    <span className="font-chakra font-bold text-2xl text-white">
                      ~{calculatedSystem.meshRolls} <small className="text-xs font-normal text-zinc-400">role 50mp</small>
                    </span>
                    <span className="block text-[11px] text-zinc-400 font-mono">cu suprapuneri 10%</span>
                  </div>

                  <div className="border border-[#2E323B] bg-[#22252A] p-3.5">
                    <span className="font-mono text-[10px] text-zinc-400 block">DIBLURI TERMO</span>
                    <span className="font-chakra font-bold text-2xl text-white">
                      ~{calculatedSystem.anchorsCount} <small className="text-xs font-normal text-zinc-400">buc</small>
                    </span>
                    <span className="block text-[11px] text-zinc-400 font-mono">normă 6 buc/mp</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSendCalculationToQuote}
                className="w-full py-4 px-5 bg-[#FF5A00] hover:bg-white hover:text-[#181A1F] text-white font-chakra font-bold uppercase tracking-wider text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Trimite tot necesarul calculat spre ofertare</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATALOG TEHNIC FILTRABIL (FĂRĂ PREȚURI & FĂRĂ COȘ E-COMMERCE) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
              NOMENCLATOR TEHNIC // DIVIZIA CONSTRUCT
            </span>
            <h2 className="font-chakra font-bold text-3xl sm:text-4xl tracking-tight text-[#181A1F]">
              Sisteme și materiale disponibile la ofertare
            </h2>
          </div>

          {/* Filtre Categorii */}
          <div className="flex flex-wrap gap-1.5 border border-[#E5E7EB] p-1 bg-[#F8F9FA]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-chakra font-bold uppercase tracking-wider transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#181A1F] text-white'
                    : 'text-zinc-600 hover:text-[#181A1F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Produse cu linii arhitecturale de 1px */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E5E7EB]">
          {filteredProducts.map((product) => {
            const isInList = quoteItems.some((item) => item.id === product.id);
            return (
              <article
                key={product.id}
                className="border-r border-b border-[#E5E7EB] bg-white hover:bg-[#F8F9FA] transition-colors flex flex-col justify-between p-6 group"
              >
                <div>
                  {/* Header Card */}
                  <div className="flex items-center justify-between text-[11px] font-mono mb-4">
                    <span className="text-[#FF5A00] font-bold">{product.code}</span>
                    <span className="px-2 py-0.5 bg-[#F8F9FA] border border-[#E5E7EB] text-zinc-600">
                      {product.category}
                    </span>
                  </div>

                  {/* Diagramă Tehnică SVG */}
                  <div className="mb-5 border border-[#E5E7EB] bg-white overflow-hidden">
                    <ProductBlueprintSVG type={product.diagramType} />
                  </div>

                  {/* Titlu & Descriere */}
                  <h3 className="font-chakra font-bold text-lg leading-snug text-[#181A1F] group-hover:text-[#FF5A00] transition-colors mb-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                    {product.shortDesc}
                  </p>

                  {/* Specificații tehnice */}
                  <div className="space-y-1.5 border-t border-[#E5E7EB] pt-3 mb-5">
                    {product.specs.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-medium text-[#181A1F]">
                        <span className="w-1.5 h-1.5 bg-[#FF5A00]" />
                        {spec}
                      </div>
                    ))}
                    <p className="text-[11px] text-zinc-500 pt-1">
                      Ambalare: {product.packaging}
                    </p>
                  </div>
                </div>

                {/* Butoane Card */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenQuoteWithNotes(product, '')}
                    className="flex-1 py-3 px-4 bg-[#181A1F] hover:bg-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Solicită ofertă</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onAddProductToQuote(product)}
                    title={isInList ? 'Adăugat în lista de ofertă' : 'Adaugă în lista multiplă de ofertă'}
                    className={`px-3 py-3 border text-xs font-mono transition-colors ${
                      isInList
                        ? 'border-[#FF5A00] bg-[#FFF7ED] text-[#FF5A00]'
                        : 'border-[#E5E7EB] hover:border-[#181A1F] text-[#181A1F]'
                    }`}
                  >
                    {isInList ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. SECȚIUNE „CUM LUCRĂM” (3 PAȘI CLARI) */}
      <section className="bg-[#181A1F] text-white border-t border-[#2E323B] py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
                FLUX DE LUCRU SIMPLIFICAT // FĂRĂ BIROCRAȚIE
              </span>
              <h2 className="font-chakra font-bold text-3xl sm:text-4xl">
                Cum aprovizionăm șantierul tău în 3 pași
              </h2>
            </div>
            <button
              onClick={() => onNavigate('piesa')}
              className="text-xs font-chakra font-bold uppercase tracking-wider text-zinc-400 hover:text-[#FF5A00] inline-flex items-center gap-2"
            >
              <span>Ai nevoie și de piese auto pentru flotă? Vezi TheoPiesa</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#2E323B] divide-y md:divide-y-0 md:divide-x divide-[#2E323B]">
            {[
              {
                step: '01',
                title: 'Ne trimiți lista sau suprafața proiectului',
                desc: 'Poți folosi calculatorul de mai sus, poți selecta produsele dorite sau ne poți trimite direct pe WhatsApp poza cu necesarul scris de constructor.'
              },
              {
                step: '02',
                title: 'Calculăm necesarul exact și optimizăm transportul',
                desc: 'Verificăm compatibilitatea materialelor din sistem, aplicăm discountul de volum și alegem varianta optimă de transport din cel mai apropiat depozit.'
              },
              {
                step: '03',
                title: 'Livrăm paletizat direct la șantier',
                desc: 'Marfa ajunge programat la adresa lucrării, ambalată sigur, cu opțiune de descărcare mecanizată cu macara acolo unde șantierul o impune.'
              }
            ].map((item) => (
              <div key={item.step} className="p-8 sm:p-10 bg-[#22252A]/40">
                <div className="font-chakra font-bold text-4xl text-[#FF5A00] mb-6">{item.step} //</div>
                <h3 className="font-chakra font-bold text-xl mb-3 text-white">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/**
 * ============================================================================
 * PAGINA 3: THEOPIESA (`/piesa` — DARK PRECISION TECHNICAL THEME)
 * ============================================================================
 */
const PiesaPage = ({ onNavigate }) => {
  // State Consolă Identificare VIN
  const [vin, setVin] = useState('');
  const [vinWarning, setVinWarning] = useState('');
  const [noVinHandy, setNoVinHandy] = useState(false);
  const [showVinHelp, setShowVinHelp] = useState(false);

  const [carDetails, setCarDetails] = useState('');
  const [partsRequested, setPartsRequested] = useState('');
  const [qualityTier, setQualityTier] = useState('Optim (Calitate / Preț)');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const quickPartChips = [
    'Pachet Revizie (Filtre + Ulei)',
    'Plăcuțe & Discuri Frână',
    'Kit Distribuție + Pompă Apă',
    'Kit Ambreiaj / Volantă',
    'Amortizoare & Flanse',
    'Brate / Bucșe Suspensie',
    'Baterie Auto AGM / EFB',
    'Radiator / Termostat'
  ];

  // Validare inteligentă VIN (17 caractere, fără I, O, Q conform standardului ISO 3779)
  const handleVinChange = (e) => {
    const raw = e.target.value.toUpperCase().replace(/\s+/g, '');
    if (/[IOQ]/.test(raw)) {
      setVinWarning(
        'Notă tehnică: Seriile de șasiu (VIN) nu conțin niciodată literele I, O sau Q (folosește cifrele 1 sau 0).'
      );
    } else {
      setVinWarning('');
    }
    const sanitized = raw.replace(/[^A-HJ-NPR-Z0-9]/g, '').slice(0, 17);
    setVin(sanitized);
    if (sanitized.length === 17) {
      setNoVinHandy(false);
    }
  };

  const handleAddQuickChip = (chipText) => {
    setPartsRequested((prev) => {
      if (prev.includes(chipText)) return prev;
      return prev.trim() ? `${prev.trim()}, ${chipText}` : chipText;
    });
  };

  const buildPiesaWhatsAppMessage = () => {
    return [
      'Salut *TheoPiesa*! Doresc identificare și ofertă pentru următoarele piese auto:',
      '',
      `*Serie Șasiu (VIN):* ${
        vin.length > 0 ? vin : 'Trimit poză cu talonul aici pe WhatsApp'
      }`,
      carDetails ? `*Mașină:* ${carDetails}` : '',
      `*Piese căutate:* ${partsRequested || 'Specific în mesaj'}`,
      `*Preferință ofertă:* ${qualityTier}`,
      clientName ? `*Nume:* ${clientName}` : '',
      clientPhone ? `*Telefon:* ${clientPhone}` : ''
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handlePiesaSubmit = (e) => {
    e.preventDefault();
    if (!noVinHandy && vin.length !== 17) {
      setFormError(
        'Seria de șasiu (VIN) completă are 17 caractere. Dacă nu ai talonul la îndemână, bifează opțiunea „Trimit poză cu talonul pe WhatsApp”.'
      );
      return;
    }
    if (!partsRequested.trim()) {
      setFormError('Te rugăm să scrii sau să selectezi ce piese auto cauți.');
      return;
    }
    if (!clientPhone.trim() || clientPhone.trim().length < 9) {
      setFormError('Te rugăm să introduci un număr de telefon valid pentru ofertă.');
      return;
    }

    setFormError('');
    setFormSubmitted(true);
  };

  const handleOpenWhatsAppPiesa = () => {
    const url = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      buildPiesaWhatsAppMessage()
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const vinProgressPercent = Math.round((vin.length / 17) * 100);
  const isVinComplete = vin.length === 17;

  return (
    <div className="bg-[#181A1F] text-white pb-20 lg:pb-0">
      {/* 1. HERO + CONSOLA CENTRALĂ DE IDENTIFICARE VIN */}
      <section className="relative border-b border-[#2E323B] overflow-hidden">
        {/* Grilă tehnică mecanică */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, #252932 1px, transparent 1px), linear-gradient(to bottom, #252932 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
          {/* Header Hero Piesa */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#22252A] border border-[#2E323B] font-mono text-xs text-zinc-200 mb-5">
                <span className="w-2 h-2 bg-[#FF5A00]" />
                DIVIZIA 02 // IDENTIFICARE OEM & AFTERMARKET DUPĂ SERIE ȘASIU
              </div>
              <h1 className="font-chakra font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
                Orice piesă auto, identificată exact după{' '}
                <span className="text-[#FF5A00]">seria de șasiu (VIN).</span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Lucrăm direct cu stocurile dinamice ale marilor importatori. Verificăm piesa în
                cataloagele originale ale producătorului ca să se potrivească din prima pe mașină.
              </p>
            </div>
          </div>

          {/* CONSOLA INTERACTIVĂ DE IDENTIFICARE PIESĂ (Componenta Centrală) */}
          <div className="border-2 border-[#2E323B] bg-[#22252A] shadow-2xl">
            {/* Bara superioară tip Terminal Diagnostic */}
            <div className="px-6 py-4 bg-[#181A1F] border-b border-[#2E323B] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-[#FF5A00]" />
                <span className="font-mono text-xs tracking-[0.2em] text-white uppercase">
                  TERMINAL CERERE OFERTĂ // VERIFICARE COMPATIBILITATE VIN
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                <span>STATUS STOCURI: CONECTAT</span>
                <span className="text-[#FF5A00]">RĂSPUNS RAPID</span>
              </div>
            </div>

            {formSubmitted ? (
              <div className="p-8 sm:p-12 max-w-2xl mx-auto text-center">
                <div className="w-14 h-14 bg-[#FF5A00] text-white flex items-center justify-center mx-auto mb-5">
                  <Check className="w-7 h-7" />
                </div>
                <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest block mb-2">
                  CERERE PRELUATĂ ÎN VERIFICARE
                </span>
                <h2 className="font-chakra font-bold text-3xl mb-3">
                  Identificăm piesele în catalogul OE!
                </h2>
                <p className="text-zinc-400 text-sm sm:text-base mb-6">
                  Consultantul TheoPiesa verifică reperele pentru{' '}
                  <strong className="text-white">{vin || carDetails || 'mașina ta'}</strong> și revine cu
                  variantele de preț și disponibilitate la numărul <strong className="text-white">{clientPhone}</strong>.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenWhatsAppPiesa}
                    className="px-6 py-4 bg-[#FF5A00] hover:bg-[#e04f00] text-white font-chakra font-bold uppercase tracking-wider text-sm transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Deschide WhatsApp (pentru răspuns instant / poză talon)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-4 border border-[#2E323B] hover:border-white text-zinc-300 font-chakra font-bold uppercase tracking-wider text-sm transition-colors"
                  >
                     Altă cerere
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePiesaSubmit} className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#2E323B]">
                {/* PASUL 1: DATE MAȘINĂ & VALIDATOR VIN (5 coloane) */}
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00]">
                      PASUL 01 // IDENTIFICARE VEHICUL
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowVinHelp(!showVinHelp)}
                      className="text-xs font-mono text-zinc-400 hover:text-white inline-flex items-center gap-1 underline"
                    >
                      <Info className="w-3.5 h-3.5 text-[#FF5A00]" />
                      Unde găsesc VIN-ul?
                    </button>
                  </div>

                  {showVinHelp && (
                    <div className="p-3.5 bg-[#181A1F] border border-[#2E323B] text-xs text-zinc-300 leading-relaxed">
                      Seria de șasiu (VIN) are <strong>17 caractere</strong> și se găsește în{' '}
                      <strong className="text-[#FF5A00]">Certificatul de Înmatriculare (Talon) la rubrica (E)</strong>,
                      în cartea mașinii sau în colțul stânga-jos al parbrizului.
                    </div>
                  )}

                  {/* Input VIN cu contor live 17 caractere */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-chakra font-bold uppercase tracking-wider text-zinc-200">
                        Serie Șasiu (VIN - 17 caractere)
                      </label>
                      <span
                        className={`font-mono text-xs font-bold px-2 py-0.5 ${
                          isVinComplete
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                            : vin.length > 0
                            ? 'bg-[#FF5A00]/20 text-[#FF5A00]'
                            : 'text-zinc-500'
                        }`}
                      >
                        {vin.length} / 17
                      </span>
                    </div>

                    <div className="relative">
                      <input
                        type="text"
                        value={vin}
                        disabled={noVinHandy}
                        onChange={handleVinChange}
                        placeholder="EX: WVWZZZ3CZKE012345"
                        className={`w-full bg-[#181A1F] border px-4 py-3.5 font-mono text-base tracking-[0.14em] uppercase focus:outline-none transition-colors ${
                          noVinHandy
                            ? 'opacity-40 border-[#2E323B] cursor-not-allowed'
                            : isVinComplete
                            ? 'border-emerald-500 text-white'
                            : 'border-[#2E323B] focus:border-[#FF5A00] text-white'
                        }`}
                      />
                      {isVinComplete && !noVinHandy && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                      )}
                    </div>

                    {/* Bara progres 17 segmente */}
                    <div className="w-full h-1.5 bg-[#181A1F] mt-2 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-200 ${
                          isVinComplete ? 'bg-emerald-500' : 'bg-[#FF5A00]'
                        }`}
                        style={{ width: `${noVinHandy ? 100 : vinProgressPercent}%` }}
                      />
                    </div>

                    {vinWarning && (
                      <p className="text-[11px] text-[#FF5A00] mt-2 font-mono">{vinWarning}</p>
                    )}
                  </div>

                  {/* Salvare Fricțiune Client: Opțiune poză cu talonul */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setNoVinHandy(!noVinHandy)}
                      className={`w-full p-3 border text-left text-xs flex items-center justify-between transition-colors ${
                        noVinHandy
                          ? 'border-[#FF5A00] bg-[#FF5A00]/10 text-white'
                          : 'border-[#2E323B] bg-[#181A1F]/60 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Camera className="w-4 h-4 text-[#FF5A00] shrink-0" />
                        <span>Nu am seria la îndemână — trimit poză cu talonul pe WhatsApp</span>
                      </span>
                      <span
                        className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
                          noVinHandy ? 'border-[#FF5A00] bg-[#FF5A00] text-white' : 'border-zinc-600'
                        }`}
                      >
                        {noVinHandy && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  </div>

                  {/* Marcă / Model / An / Motorizare */}
                  <div>
                    <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-zinc-200 mb-2">
                      Marcă / Model / An / Motorizare
                    </label>
                    <input
                      type="text"
                      value={carDetails}
                      onChange={(e) => setCarDetails(e.target.value)}
                      placeholder="Ex: VW Passat B8 • 2019 • 2.0 TDI 150 CP"
                      className="w-full bg-[#181A1F] border border-[#2E323B] focus:border-[#FF5A00] px-4 py-3 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* PASUL 2: PIESELE DORITE + PREFERINȚĂ CALITATE (4 coloane) */}
                <div className="lg:col-span-4 p-6 sm:p-8 space-y-6">
                  <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00] block">
                    PASUL 02 // PIESELE CĂUTATE
                  </span>

                  {/* Adăugare rapidă 1-click */}
                  <div>
                    <span className="text-[11px] font-mono text-zinc-400 block mb-2">
                      ADĂUGARE RAPIDĂ (CLICK PENTRU COMPLETARE):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {quickPartChips.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => handleAddQuickChip(chip)}
                          className="px-2.5 py-1.5 bg-[#181A1F] border border-[#2E323B] hover:border-[#FF5A00] text-[11px] text-zinc-300 hover:text-white transition-colors"
                        >
                          + {chip}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-zinc-200 mb-2">
                      Descrie piesele necesare *
                    </label>
                    <textarea
                      rows={4}
                      value={partsRequested}
                      onChange={(e) => setPartsRequested(e.target.value)}
                      placeholder="Ex: Kit distribuție complet cu pompă de apă, plăcuțe frână față + spate, toate filtrele și uleiul motor..."
                      className="w-full bg-[#181A1F] border border-[#2E323B] focus:border-[#FF5A00] px-4 py-3 text-sm text-white focus:outline-none"
                    />
                  </div>

                  {/* Preferință Buget / Calitate */}
                  <div>
                    <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-zinc-200 mb-2">
                      Preferință Ofertare
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        'Optim (Calitate / Preț)',
                        'Premium / Original OE',
                        '2-3 Variante Comparativ',
                        'Variantă Economică'
                      ].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setQualityTier(tier)}
                          className={`px-3 py-2 text-left text-xs font-semibold border transition-colors ${
                            qualityTier === tier
                              ? 'border-[#FF5A00] bg-[#FF5A00]/15 text-white'
                              : 'border-[#2E323B] bg-[#181A1F] text-zinc-400 hover:text-white'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PASUL 3: CONTACT & TRIMITERE (3 coloane) */}
                <div className="lg:col-span-3 p-6 sm:p-8 bg-[#181A1F]/60 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00] block">
                      PASUL 03 // CONTACT & OFERTĂ
                    </span>

                    <div>
                      <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                        Numele tău
                      </label>
                      <input
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Ex: Andrei Popescu"
                        className="w-full bg-[#181A1F] border border-[#2E323B] focus:border-[#FF5A00] px-3.5 py-3 text-sm text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                        Telefon (Apel / WhatsApp) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="07XX XXX XXX"
                        className="w-full bg-[#181A1F] border border-[#2E323B] focus:border-[#FF5A00] px-3.5 py-3 text-sm text-white focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <div className="p-3 bg-[#FF5A00]/15 border-l-4 border-[#FF5A00] text-xs text-zinc-200">
                        {formError}
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <button
                      type="submit"
                      className="w-full py-4 px-5 bg-[#FF5A00] hover:bg-[#e04f00] text-white font-chakra font-bold uppercase tracking-wider text-sm transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Trimite cererea</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenWhatsAppPiesa}
                      className="w-full py-3.5 px-5 bg-[#22252A] border border-[#2E323B] hover:border-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-xs transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-[#FF5A00]" />
                      <span>Trimite direct pe WhatsApp</span>
                    </button>

                    <p className="text-[11px] text-zinc-500 text-center leading-snug">
                      Pe WhatsApp poți atașa direct fotografia cu talonul mașinii.
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 2. SECȚIUNE „CE ACOPERIM” — BENTO GRID TEHNIC (6 CATEGORII, PUR INFORMATIV) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 border-b border-[#2E323B]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
              ACOPERIRE MULTI-MARCĂ // TURISME & UTILITARE
            </span>
            <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-white">
              Ce acoperim prin rețeaua de furnizori
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            De la consumabile uzuale de revizie până la componente complexe de motor și elemente de
            caroserie, pe original (OE) sau producători consacrați de prim-montaj.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#2E323B]">
          {[
            {
              idx: '01',
              title: 'Sisteme de Frânare',
              brands: 'ATE • Brembo • Textar • TRW • Zimmermann',
              desc: 'Plăcuțe și discuri de frână identificate după codul PR al sistemului de frânare, etriere, furtunuri și lichid de frână.'
            },
            {
              idx: '02',
              title: 'Distribuție, Motor & Transmisie',
              brands: 'Continental • INA • Gates • LuK • Sachs',
              desc: 'Kituri complete de distribuție pe curea sau lanț, pompe de apă, kituri de ambreiaj, volante cu masă dublă și tampoane motor.'
            },
            {
              idx: '03',
              title: 'Suspensie & Direcție',
              brands: 'Lemförder • Bilstein • Sachs • KYB • Meyle',
              desc: 'Amortizoare, arcuri, flanșe, brațe oscilante, pivoți, capete de bară și bielete antiruliu pentru drumurile din România.'
            },
            {
              idx: '04',
              title: 'Filtre & Uleiuri Conform Normei OE',
              brands: 'Mann-Filter • Mahle • Hengst • Motul • Castrol • OE',
              desc: 'Pachete complete de revizie cu uleiuri respectând strict norma producătorului (VW 504/507, BMW LL-04, MB 229.52 etc.).'
            },
            {
              idx: '05',
              title: 'Elemente Caroserie & Iluminat',
              brands: 'Hella • Valeo • Marelli • Prasco • OE',
              desc: 'Bare față/spate, aripi, capote, grile, faruri LED/Xenon/Halogen, stopuri, oglinzi complete și parbrize/scuturi motor.'
            },
            {
              idx: '06',
              title: 'Baterii, Răcire & Sisteme Electrice',
              brands: 'Varta • Bosch • Banner • Nissens • Valeo',
              desc: 'Acumulatori Start-Stop AGM și EFB, alternatoare, electromotoare, senzori, bujii, radiatoare și compresoare AC.'
            }
          ].map((cat) => (
            <div
              key={cat.idx}
              className="border-r border-b border-[#2E323B] bg-[#22252A]/50 hover:bg-[#22252A] transition-colors p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-[#FF5A00] font-bold">{cat.idx} // SISTEM</span>
                  <Wrench className="w-4 h-4 text-zinc-500" />
                </div>
                <h3 className="font-chakra font-bold text-xl text-white mb-3">{cat.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">{cat.desc}</p>
              </div>
              <div className="pt-4 border-t border-[#2E323B] font-mono text-[11px] text-zinc-300">
                {cat.brands}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SECȚIUNE „DE CE SĂ COMANZI PRIN NOI” */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="mb-6">
              <TheoPiesaLogo size="md" darkBg={true} showSubtitle={true} />
            </div>
            <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-white mb-4">
              De ce șoferii și flotele comandă prin TheoPiesa, nu din coșuri online automate
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
              În magazinele online clasice, pentru același model și an de fabricație apar adesea 4
              dimensiuni diferite de discuri de frână sau 3 tipuri de filtre. O singură cifră diferită
              în codul PR înseamnă mașină blocată în service și retururi costisitoare.
            </p>
            <button
              onClick={() => onNavigate('construct')}
              className="text-xs font-chakra font-bold uppercase tracking-wider text-[#FF5A00] hover:text-white inline-flex items-center gap-2"
            >
              <span>Construiești sau izolezi? Vezi și divizia TheoConstruct</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: '100% Verificare în Catalogul Original',
                desc: 'Decodăm echiparea exactă din fabrică a mașinii tale pe baza seriei VIN înainte de a lansa comanda la depozit.'
              },
              {
                title: 'Acces la Stocuri Multiple Simultan',
                desc: 'Dacă un furnizor nu are reperul pe stoc, îl identificăm instant la următorul importator pentru cel mai scurt timp de livrare.'
              },
              {
                title: '2–3 Variante Clare de Buget',
                desc: 'Îți prezentăm transparent varianta Originală (OE), varianta Premium de prim-montaj și varianta optimă calitate/preț.'
              },
              {
                title: 'Suport Direct pentru Service & Flote',
                desc: 'Facturare rapidă B2B, istoric al comenzilor pe fiecare mașină din flotă și suport telefonic direct, fără roboți.'
              }
            ].map((benefit, i) => (
              <div key={i} className="border border-[#2E323B] bg-[#22252A] p-6">
                <div className="w-8 h-8 bg-[#FF5A00]/15 border border-[#FF5A00]/40 text-[#FF5A00] font-mono text-xs font-bold flex items-center justify-center mb-4">
                  0{i + 1}
                </div>
                <h3 className="font-chakra font-bold text-lg text-white mb-2">{benefit.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/**
 * ============================================================================
 * FOOTER COMUN INDUSTRIAL (TheoGroup + Divizii)
 * ============================================================================
 */
const UnifiedFooter = ({ currentPage, onNavigate }) => {
  return (
    <footer className="bg-[#181A1F] text-white border-t border-[#2E323B] pb-24 lg:pb-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Col 1: Grup */}
        <div className="lg:col-span-4 space-y-4">
          <TheoGroupLogo darkBg={true} />
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
            Grup comercial românesc dedicat aprovizionării tehnice fără erori: sisteme de izolații și
            materiale de construcții prin <strong className="text-white">TheoConstruct</strong> & piese auto
            identificate după VIN prin <strong className="text-white">TheoPiesa</strong>.
          </p>
        </div>

        {/* Col 2: Navigare Divizii */}
        <div className="lg:col-span-4 space-y-3">
          <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest block mb-3">
            DIVIZIILE GRUPULUI
          </span>
          <div className="flex flex-col items-start gap-2.5">
            <button
              onClick={() => onNavigate('group')}
              className={`text-sm font-chakra font-bold hover:text-[#FF5A00] transition-colors ${
                currentPage === 'group' ? 'text-[#FF5A00]' : 'text-zinc-300'
              }`}
            >
              00 // TheoGroup — Pagina Principală
            </button>
            <button
              onClick={() => onNavigate('construct')}
              className={`text-sm font-chakra font-bold hover:text-[#FF5A00] transition-colors ${
                currentPage === 'construct' ? 'text-[#FF5A00]' : 'text-zinc-300'
              }`}
            >
              01 // TheoConstruct — Materiale Construcții & Polistiren
            </button>
            <button
              onClick={() => onNavigate('piesa')}
              className={`text-sm font-chakra font-bold hover:text-[#FF5A00] transition-colors ${
                currentPage === 'piesa' ? 'text-[#FF5A00]' : 'text-zinc-300'
              }`}
            >
              02 // TheoPiesa — Piese Auto Identificate VIN
            </button>
          </div>
        </div>

        {/* Col 3: Contact Direct */}
        <div className="lg:col-span-4 space-y-3">
          <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest block mb-3">
            CONTACT DIRECT & OFERTARE
          </span>
          <div className="space-y-2.5 text-sm text-zinc-300">
            <a
              href={BRAND_CONFIG.phoneHref}
              className="flex items-center gap-2.5 font-chakra font-bold text-lg text-white hover:text-[#FF5A00]"
            >
              <Phone className="w-4 h-4 text-[#FF5A00]" />
              {BRAND_CONFIG.phoneDisplay}
            </a>
            <div className="flex items-start gap-2.5 text-xs text-zinc-400">
              <Clock className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
              <span>{BRAND_CONFIG.program}</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-zinc-400">
              <MapPin className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
              <span>{BRAND_CONFIG.locatie}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-6 border-t border-[#2E323B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
        <span>© {new Date().getFullYear()} THEOGROUP (THEOCONSTRUCT & THEOPIESA). TOATE DREPTURILE REZERVATE.</span>
        <span>SISTEM LEAD-GENERATION B2B / B2C</span>
      </div>
    </footer>
  );
};

/**
 * ============================================================================
 * ROOT APPLICATION (`App`)
 * ============================================================================
 */
export default function App() {
  const [currentPage, setCurrentPage] = useState('group'); // 'group' | 'construct' | 'piesa'
  const [transitionState, setTransitionState] = useState({
    active: false,
    phase: 'idle', // 'idle' | 'cover' | 'reveal'
    target: 'group'
  });

  // State global pentru Drawer-ul de Ofertă TheoConstruct
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [quoteItems, setQuoteItems] = useState([]);
  const [quoteNotes, setQuoteNotes] = useState('');

  const isTransitioningRef = useRef(false);

  // Tranziție tip Cortină Industrială în 2 straturi între divizii
  const handleNavigate = (targetPage) => {
    if (targetPage === currentPage || isTransitioningRef.current) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    isTransitioningRef.current = true;
    setTransitionState({ active: true, phase: 'idle', target: targetPage });

    // Declanșează glisarea cortinei peste ecran
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTransitionState({ active: true, phase: 'cover', target: targetPage });
      });
    });

    // Schimbă pagina în spatele cortinei închise
    setTimeout(() => {
      setCurrentPage(targetPage);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTransitionState({ active: true, phase: 'reveal', target: targetPage });
    }, 580);

    // Finalizează tranziția
    setTimeout(() => {
      setTransitionState({ active: false, phase: 'idle', target: targetPage });
      isTransitioningRef.current = false;
    }, 1150);
  };

  // Adaugă / Elimină un produs în lista multiplă de ofertă Construct
  const handleToggleProductInQuote = (product) => {
    setQuoteItems((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [...prev, product];
    });
  };

  // Deschide Drawer-ul cu un produs și/sau calculul de termosistem precompletat
  const handleOpenQuoteWithNotes = (product, customNotes = '') => {
    if (product) {
      setQuoteItems((prev) => (prev.some((p) => p.id === product.id) ? prev : [...prev, product]));
    }
    if (customNotes) {
      setQuoteNotes(customNotes);
    }
    setQuoteDrawerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-jakarta antialiased selection:bg-[#FF5A00] selection:text-white">
      {/* Încărcare Google Fonts: Chakra Petch (geometric industrial, identic cu logo-urile) + Plus Jakarta Sans */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        .font-chakra { font-family: 'Chakra Petch', sans-serif; }
        .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>

      {/* Cortina Industrială de Tranziție */}
      <IndustrialCurtain transitionState={transitionState} />

      {/* Bara de navigare + Switcher Fix între TheoGroup / TheoConstruct / TheoPiesa */}
      <NavbarSwitcher
        currentPage={currentPage}
        onNavigate={handleNavigate}
        quoteListCount={quoteItems.length}
        onOpenQuote={() => setQuoteDrawerOpen(true)}
      />

      {/* Conținutul Paginii Active */}
      <main className="flex-1">
        {currentPage === 'group' && <HomeGroupPage onNavigate={handleNavigate} />}

        {currentPage === 'construct' && (
          <ConstructPage
            quoteItems={quoteItems}
            onAddProductToQuote={handleToggleProductInQuote}
            onOpenQuoteWithNotes={handleOpenQuoteWithNotes}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'piesa' && <PiesaPage onNavigate={handleNavigate} />}
      </main>

      {/* Footer Comun */}
      <UnifiedFooter currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Drawer Lateral pentru Ofertare TheoConstruct */}
      <QuoteDrawer
        isOpen={quoteDrawerOpen}
        onClose={() => setQuoteDrawerOpen(false)}
        selectedItems={quoteItems}
        onRemoveItem={(id) => setQuoteItems((prev) => prev.filter((item) => item.id !== id))}
        onClearItems={() => setQuoteItems([])}
        prefilledNotes={quoteNotes}
        setPrefilledNotes={setQuoteNotes}
      />
    </div>
  );
}
