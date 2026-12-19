import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  MessageSquare,
  Check,
  Wrench,
  Building2,
  X,
  Plus,
  Info,
  AlertCircle,
  CheckCircle2,
  MapPin,
  Clock,
  Camera,
  ClipboardList,
  Trash2
} from 'lucide-react';

/**
 * ============================================================================
 * CONFIGURARE CENTRALĂ (Editează aici datele reale de contact)
 * ============================================================================
 */
const BRAND_CONFIG = {
  construct: {
    whatsappNumber: '40740000000', // Format internațional fără +
    phoneDisplay: '0740 000 000',
    phoneHref: 'tel:+40740000000',
    email: 'contact@theoconstruct.ro',
    program: 'Luni – Vineri: 08:00 – 17:30 | Sâmbătă: 08:30 – 13:00',
    locatie: 'Depozit & Birouri: România • Livrare Directă la Șantier'
  },
  piesa: {
    whatsappNumber: '40740000000', // Format internațional fără +
    phoneDisplay: '0740 000 000',
    phoneHref: 'tel:+40740000000',
    email: 'contact@theopiesa.ro',
    program: 'Luni – Vineri: 08:30 – 18:00 | Sâmbătă: 09:00 – 13:00',
    locatie: 'România • Livrare Rapidă prin Curier & Ridicare Locală'
  }
};

/**
 * ============================================================================
 * LOGO-URI VECTORIALE OFICIALE (SVG)
 * ============================================================================
 */

// 1. Logo TheoConstruct: Clădire izometrică 3D cu 'T' portocaliu #FF5A00 + #181A1F
const TheoConstructLogo = ({ size = 'md', darkBg = false, showSubtitle = false }) => {
  const dimensions = {
    sm: { icon: 34, text: 'text-xl', sub: 'text-[9px]' },
    md: { icon: 46, text: 'text-2xl sm:text-3xl', sub: 'text-[10px]' },
    lg: { icon: 62, text: 'text-3xl sm:text-4xl', sub: 'text-xs' }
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
        <polygon points="14,50 32,41 32,54 14,62" fill={darkShade} />
        <polygon points="14,68 32,60 32,73 14,80" fill={darkShade} />
        <polygon points="14,86 32,79 32,96 14,96" fill={darkShade} />
        <polygon
          points="14,32 64,7 64,25 49,33 49,96 35,96 35,40 14,49"
          fill="#FF5A00"
        />
        <polygon points="64,7 94,22 94,38 64,25" fill={darkFill} />
        <polygon points="54,37 64,32 64,49 54,53" fill={darkShade} />
        <polygon points="64,32 108,52 108,66 64,49" fill={darkFill} />
        <polygon points="54,59 64,55 64,72 54,75" fill={darkShade} />
        <polygon points="64,55 108,71 108,84 64,72" fill={darkFill} />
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

// 2. Logo TheoPiesa: Roată dințată portocalie #FF5A00 + Piston cu bielă la 45°
const TheoPiesaLogo = ({ size = 'md', darkBg = true, showSubtitle = false }) => {
  const dimensions = {
    sm: { icon: 34, text: 'text-xl', sub: 'text-[9px]' },
    md: { icon: 46, text: 'text-2xl sm:text-3xl', sub: 'text-[10px]' },
    lg: { icon: 62, text: 'text-3xl sm:text-4xl', sub: 'text-xs' }
  }[size];

  const strokeColor = '#181A1F';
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
        <path
          d="M57 12 L67 12 L70 21 C74 22 78 23.5 81.5 25.5 L75 33 C69.5 30 63.5 28.5 57 28.5 C38.5 28.5 23.5 43.5 23.5 62 C23.5 70 26.3 77.3 31 83 L22 90 C18.8 86.2 16.2 82 14.3 77.3 L6 75 L6 63 L14 60 C14.3 55.5 15.5 51.2 17.3 47.2 L12 39 L20 29 L28.5 33 C32 29.8 36 27.1 40.5 25.2 L41 16 L52 13 L56 20.5 L57 12 Z"
          fill="#FF5A00"
        />
        <path
          d="M96 58 C97.5 77 83.5 94.5 64.5 97.5 L61 90 C76.5 87.5 88 74 87.5 58 L96 58 Z"
          fill="#FF5A00"
        />
        <g transform="translate(62, 60) rotate(42) translate(-62, -60)">
          <path
            d="M54 46 L70 46 L73 88 C77 91 79 95.5 79 101 C79 109.8 71.4 116 62 116 C52.6 116 45 109.8 45 101 C45 95.5 47 91 51 88 L54 46 Z"
            fill={pistonFill}
            stroke={strokeColor}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <rect x="59" y="54" width="6" height="28" rx="3" fill="#181A1F" />
          <circle
            cx="62"
            cy="100"
            r="8.5"
            fill={darkBg ? '#181A1F' : '#FFFFFF'}
            stroke="#181A1F"
            strokeWidth="4.5"
          />
          <path
            d="M39 20 C39 14.5 49 11 62 11 C75 11 85 14.5 85 20 L85 52 C85 54 82 55 79 53 C75 49 69 47 62 47 C55 47 49 49 45 53 C42 55 39 54 39 52 L39 20 Z"
            fill={pistonFill}
            stroke={strokeColor}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <path d="M73 16 L81 19 L81 49 L73 46 Z" fill="#CBD5E1" />
          <line x1="41" y1="22" x2="83" y2="22" stroke="#181A1F" strokeWidth="4" />
          <line x1="41" y1="30" x2="83" y2="30" stroke="#181A1F" strokeWidth="3.5" />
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

/**
 * ============================================================================
 * CATALOG STANDARD THEOCONSTRUCT (FĂRĂ OPȚIUNI DE SACI / GREUTĂȚI / GROSIMI)
 * ============================================================================
 */
const CONSTRUCT_PRODUCTS = [
  {
    id: 'eps-50-200',
    code: 'TC-EPS',
    category: 'Izolații Termice',
    name: 'Polistiren Expandat EPS 50–200',
    shortDesc:
      'Plăci termoizolante ignifugate pentru interior, fațade, terase și pardoseli cu trafic ușor, mediu sau greu.',
    diagramType: 'eps'
  },
  {
    id: 'xps-gofrat',
    code: 'TC-XPS',
    category: 'Izolații Termice',
    name: 'Polistiren Extrudat XPS',
    shortDesc:
      'Plăci din polistiren extrudat cu suprafață rugoasă (gofrată) pentru aderență ridicată la socluri, fundații și punți termice.',
    diagramType: 'xps'
  },
  {
    id: 'vata-bazaltica',
    code: 'TC-MW',
    category: 'Izolații Termice',
    name: 'Vată Minerală Bazaltică',
    shortDesc:
      'Plăci rigide din fibre de rocă bazaltică (EN 13162), incombustibile, cu izolare termică și fonică superioară.',
    diagramType: 'wool'
  },
  {
    id: 'vt-070',
    code: 'VT 070',
    category: 'Adezivi',
    name: 'Adeziv Polistiren Expandat VT 070',
    shortDesc:
      'Mortar adeziv pe bază de ciment pentru lipirea și șpăcluirea plăcilor de polistiren expandat la interior și exterior.',
    diagramType: 'adhesive'
  },
  {
    id: 'vt-080',
    code: 'VT 080',
    category: 'Adezivi',
    name: 'Adeziv Polistiren Expandat / Extrudat VT 080',
    shortDesc:
      'Adeziv flexibil pentru lipirea și armarea plăcilor de polistiren expandat și extrudat în sisteme de termoizolație.',
    diagramType: 'adhesive'
  },
  {
    id: 'vt-090',
    code: 'VT 090',
    category: 'Adezivi',
    name: 'Adeziv Vată Minerală / OSB VT 090',
    shortDesc:
      'Mortar adeziv dedicat lipirii și șpăcluirii plăcilor de vată minerală bazaltică și aplicării pe suporturi OSB.',
    diagramType: 'adhesive'
  },
  {
    id: 'vt-100',
    code: 'VT 100',
    category: 'Adezivi',
    name: 'Adeziv cu Fibre Armare Termoizolații VT 100',
    shortDesc:
      'Adeziv gri armat cu microfibre pentru lipirea și șpăcluirea plăcilor de polistiren cu rezistență sporită la fisurare.',
    diagramType: 'adhesive'
  },
  {
    id: 'vt-110',
    code: 'VT 110',
    category: 'Adezivi',
    name: 'Adeziv Alb cu Fibre Armare VT 110',
    shortDesc:
      'Adeziv pe bază de ciment alb armat cu fibre pentru lipire și șpăcluire în sisteme de termoizolații.',
    diagramType: 'adhesive'
  },
  {
    id: 'vt-122',
    code: 'VT 122',
    category: 'Adezivi',
    name: 'Adeziv Gresie & Faianță Interior VT 122',
    shortDesc:
      'Adeziv pe bază de ciment pentru lucrări de faianțare și placări de gresie la interior, conform SR EN 12004.',
    diagramType: 'tile'
  },
  {
    id: 'vt-124',
    code: 'VT 124',
    category: 'Adezivi',
    name: 'Adeziv Gresie & Faianță Exterior Flexibil VT 124',
    shortDesc:
      'Adeziv flexibil pentru placări ceramice la interior și exterior, rezistent la variații de temperatură (SR EN 12004).',
    diagramType: 'tile'
  },
  {
    id: 'vt-050',
    code: 'VT 050',
    category: 'Mortare & Șape',
    name: 'Șapă de Egalizare Interior / Exterior VT 050',
    shortDesc:
      'Mortar uscat pe bază de ciment pentru egalizarea suprafețelor interioare și exterioare, conform SR EN 13813.',
    diagramType: 'mortar'
  },
  {
    id: 'vt-140',
    code: 'VT 140',
    category: 'Mortare & Șape',
    name: 'Tinci Interior / Exterior VT 140',
    shortDesc:
      'Mortar de finisare pe bază de ciment și var pentru netezirea tencuielilor brute la interior și exterior (SR EN 998-1).',
    diagramType: 'mortar'
  },
  {
    id: 'vt-155',
    code: 'VT 155',
    category: 'Mortare & Șape',
    name: 'Mortar Zidărie BCA / BCU VT 155',
    shortDesc:
      'Mortar uscat dedicat zidirii blocurilor de BCA, BCU și YTONG, conform standardului SR EN 998-2.',
    diagramType: 'masonry'
  },
  {
    id: 'vt-160',
    code: 'VT 160',
    category: 'Mortare & Șape',
    name: 'Mortar Zidărie Cărămidă / Bloc Ceramic VT 160',
    shortDesc:
      'Mortar uscat pentru zidirea blocurilor ceramice, cărămizii și blocurilor de beton, conform SR EN 998-2.',
    diagramType: 'masonry'
  },
  {
    id: 'vt-170',
    code: 'VT 170',
    category: 'Mortare & Șape',
    name: 'Tencuială Manuală / Mecanizată VT 170',
    shortDesc:
      'Mortar de tencuire pentru interior și exterior, aplicabil manual sau mecanizat pe beton, cărămidă și BCA (SR EN 998-1).',
    diagramType: 'mortar'
  },
  {
    id: 'plasa-fibra-160',
    code: 'TC-PLASA',
    category: 'Accesorii',
    name: 'Plasă Fibră de Sticlă 160g',
    shortDesc:
      'Plasă de armare alcalino-rezistentă din fibră de sticlă pentru stratul de protecție mecanică al termosistemului.',
    diagramType: 'accessories'
  },
  {
    id: 'dibluri-profil-colt',
    code: 'TC-ACC',
    category: 'Accesorii',
    name: 'Dibluri & Profil Colț cu Plasă',
    shortDesc:
      'Dibluri din material plastic pentru fixarea mecanică a termosistemului și profile de colț din aluminiu cu plasă.',
    diagramType: 'accessories'
  }
];

/**
 * Ilustrație tehnică SVG tip Blueprint Arhitectural (curată, statică)
 */
const ProductBlueprintSVG = ({ type, code }) => {
  return (
    <svg viewBox="0 0 240 110" className="w-full h-24 select-none block" fill="none">
      <defs>
        <pattern id={`grid-${type}-${code}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#E5E7EB" strokeWidth="0.75" />
        </pattern>
      </defs>
      <rect width="240" height="110" fill={`url(#grid-${type}-${code})`} />

      {type === 'eps' && (
        <g>
          <polygon points="52,62 124,28 188,54 116,88" fill="#FFFFFF" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="52,62 116,88 116,100 52,74" fill="#F1F5F9" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="116,88 188,54 188,66 116,100" fill="#E2E8F0" stroke="#181A1F" strokeWidth="1.8" />
          <line x1="40" y1="62" x2="40" y2="74" stroke="#FF5A00" strokeWidth="2" />
          <text x="14" y="71" fill="#FF5A00" fontSize="9" fontFamily="monospace" fontWeight="bold">EPS</text>
        </g>
      )}

      {type === 'xps' && (
        <g>
          <polygon points="50,60 122,28 186,54 114,86" fill="#FFF7ED" stroke="#FF5A00" strokeWidth="1.8" />
          <polygon points="50,60 114,86 114,98 50,72" fill="#FFEDD5" stroke="#181A1F" strokeWidth="1.6" />
          <polygon points="114,86 186,54 186,66 114,98" fill="#FED7AA" stroke="#181A1F" strokeWidth="1.6" />
          <line x1="82" y1="54" x2="148" y2="54" stroke="#FF5A00" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="94" y1="64" x2="156" y2="64" stroke="#FF5A00" strokeWidth="1" strokeDasharray="3 3" />
          <text x="14" y="26" fill="#181A1F" fontSize="9" fontFamily="monospace" fontWeight="bold">XPS GOFRAT</text>
        </g>
      )}

      {type === 'wool' && (
        <g>
          <polygon points="52,58 124,26 188,52 116,84" fill="#E5E7EB" stroke="#181A1F" strokeWidth="1.6" />
          <polygon points="52,58 116,84 116,92 52,66" fill="#FF5A00" stroke="#181A1F" strokeWidth="1.4" />
          <polygon points="52,66 116,92 116,102 52,76" fill="#9CA3AF" stroke="#181A1F" strokeWidth="1.6" />
          <polygon points="116,84 188,52 188,60 116,92" fill="#EA580C" stroke="#181A1F" strokeWidth="1.4" />
          <polygon points="116,92 188,60 188,70 116,102" fill="#6B7280" stroke="#181A1F" strokeWidth="1.6" />
          <text x="14" y="26" fill="#181A1F" fontSize="9" fontFamily="monospace" fontWeight="bold">EN 13162</text>
        </g>
      )}

      {type === 'adhesive' && (
        <g>
          <rect x="86" y="18" width="68" height="74" fill="#FFFFFF" stroke="#181A1F" strokeWidth="2" />
          <rect x="86" y="18" width="68" height="14" fill="#181A1F" />
          <rect x="86" y="54" width="68" height="16" fill="#FF5A00" />
          <text x="120" y="65" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            {code}
          </text>
          <line x1="96" y1="80" x2="144" y2="80" stroke="#181A1F" strokeWidth="1.5" />
        </g>
      )}

      {type === 'tile' && (
        <g>
          <rect x="64" y="22" width="46" height="46" fill="#FFFFFF" stroke="#181A1F" strokeWidth="1.8" />
          <rect x="116" y="22" width="46" height="46" fill="#F8FAFC" stroke="#181A1F" strokeWidth="1.8" />
          <rect x="90" y="42" width="46" height="46" fill="#FFF7ED" stroke="#FF5A00" strokeWidth="2" />
          <text x="113" y="68" fill="#181A1F" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            SR EN
          </text>
        </g>
      )}

      {type === 'mortar' && (
        <g>
          <rect x="86" y="18" width="68" height="74" fill="#F8FAFC" stroke="#181A1F" strokeWidth="2" />
          <rect x="86" y="18" width="68" height="16" fill="#FF5A00" />
          <rect x="86" y="54" width="68" height="16" fill="#181A1F" />
          <text x="120" y="65" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            {code}
          </text>
        </g>
      )}

      {type === 'masonry' && (
        <g>
          <polygon points="64,44 122,20 176,42 118,66" fill="#FFFFFF" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="64,44 118,66 118,96 64,74" fill="#F8FAFC" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="118,66 176,42 176,72 118,96" fill="#E2E8F0" stroke="#181A1F" strokeWidth="1.8" />
          <polygon points="96,44 122,33 144,42 118,53" fill="none" stroke="#FF5A00" strokeWidth="1.5" />
        </g>
      )}

      {type === 'accessories' && (
        <g>
          <ellipse cx="80" cy="26" rx="16" ry="7" fill="#FFFFFF" stroke="#181A1F" strokeWidth="1.8" />
          <path d="M64 26 L64 84 C64 88 96 88 96 84 L96 26" fill="#FFF7ED" stroke="#181A1F" strokeWidth="1.8" />
          <rect x="96" y="34" width="76" height="48" fill="none" stroke="#FF5A00" strokeWidth="1.8" />
          {[110, 124, 138, 152, 166].map((x) => (
            <line key={x} x1={x} y1="34" x2={x} y2="82" stroke="#FF5A00" strokeWidth="1" />
          ))}
          {[46, 58, 70].map((y) => (
            <line key={y} x1="96" y1={y} x2="172" y2={y} stroke="#FF5A00" strokeWidth="1" />
          ))}
        </g>
      )}

      <path d="M8 18 L8 8 L18 8" stroke="#181A1F" strokeWidth="1.2" />
      <path d="M222 8 L232 8 L232 18" stroke="#181A1F" strokeWidth="1.2" />
      <path d="M8 92 L8 102 L18 102" stroke="#181A1F" strokeWidth="1.2" />
      <path d="M222 102 L232 102 L232 92" stroke="#181A1F" strokeWidth="1.2" />
    </svg>
  );
};

/**
 * ============================================================================
 * MODAL / DRAWER SIMPLU CERERE OFERTĂ — THEOCONSTRUCT (Fără animații)
 * ============================================================================
 */
const ConstructQuoteDrawer = ({
  isOpen,
  onClose,
  selectedItems,
  onRemoveItem,
  onClearItems
}) => {
  const [notes, setNotes] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrorMsg('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const cfg = BRAND_CONFIG.construct;

  const buildWhatsAppMessage = () => {
    const itemsText =
      selectedItems.length > 0
        ? selectedItems.map((it, idx) => `${idx + 1}. ${it.name} (${it.code})`).join('\n')
        : 'Cerere ofertă materiale de construcții / izolații';

    return [
      'Salut *TheoConstruct*! Doresc o ofertă personalizată:',
      '',
      '*Produse selectate:*',
      itemsText,
      '',
      notes ? `*Necesar / Detalii proiect:*\n${notes}\n` : '',
      siteLocation ? `*Localitate șantier:* ${siteLocation}` : '',
      clientName ? `*Nume:* ${clientName}` : '',
      clientPhone ? `*Telefon:* ${clientPhone}` : ''
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!clientPhone.trim() || clientPhone.trim().length < 9) {
      setErrorMsg('Te rugăm să introduci un număr de telefon valid.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-[#181A1F]/75" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full max-w-xl bg-white text-[#181A1F] h-full overflow-y-auto border-l-2 border-[#FF5A00] flex flex-col justify-between">
        <div>
          <div className="px-6 py-5 bg-[#181A1F] text-white flex items-center justify-between border-b border-[#2E323B]">
            <div>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#FF5A00] uppercase block">
                THEOCONSTRUCT // CERERE OFERTĂ
              </span>
              <h3 className="font-chakra font-bold text-xl tracking-tight mt-0.5">
                Solicitare Ofertă Personalizată
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 border border-[#2E323B] hover:border-[#FF5A00] flex items-center justify-center text-zinc-300 hover:text-white"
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
                  Mulțumim{clientName ? `, ${clientName}` : ''}!
                </h4>
                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  Am preluat cererea ta și revenim cu oferta personalizată și detaliile de livrare la numărul{' '}
                  <strong className="text-[#181A1F]">{clientPhone}</strong>.
                </p>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="w-full py-3.5 px-5 bg-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-sm hover:bg-[#e04f00] flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Trimite cererea și pe WhatsApp</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F]">
                    01 // Produse selectate ({selectedItems.length})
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
                    Niciun produs bifat — scrie mai jos lista de materiale sau suprafața proiectului.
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
                          className="p-1.5 text-zinc-400 hover:text-[#FF5A00]"
                          title="Elimină produsul"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-2">
                  02 // Necesar / Detalii proiect
                </label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Scrie lista de materiale, suprafața estimată sau orice detalii despre lucrare..."
                  className="w-full border border-[#181A1F]/30 focus:border-[#FF5A00] bg-white px-3.5 py-3 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-2">
                  03 // Localitate șantier
                </label>
                <input
                  type="text"
                  value={siteLocation}
                  onChange={(e) => setSiteLocation(e.target.value)}
                  placeholder="Ex: București, Ilfov, Ploiești..."
                  className="w-full border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>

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
                    Telefon *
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

              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#181A1F] hover:bg-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                >
                  <span>Trimite cererea</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="w-full py-3.5 px-6 bg-white border-2 border-[#FF5A00] text-[#181A1F] hover:bg-[#FF5A00] hover:text-white font-chakra font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Trimite direct pe WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="px-6 py-4 bg-[#F8F9FA] border-t border-[#E5E7EB] text-xs text-zinc-500 flex items-center justify-between">
          <span>Ofertare fără obligație de cumpărare.</span>
          <a href={cfg.phoneHref} className="font-bold text-[#181A1F] hover:text-[#FF5A00]">
            {cfg.phoneDisplay}
          </a>
        </div>
      </aside>
    </div>
  );
};

/**
 * ============================================================================
 * SITE INDEPENDENT 1: THEOCONSTRUCT (`/` și `/construct`)
 * ============================================================================
 */
const ConstructSite = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('Toate');
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [quoteItems, setQuoteItems] = useState([]);

  const cfg = BRAND_CONFIG.construct;
  const categories = ['Toate', 'Izolații Termice', 'Adezivi', 'Mortare & Șape', 'Accesorii'];

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Toate') return CONSTRUCT_PRODUCTS;
    return CONSTRUCT_PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleToggleProduct = (product) => {
    setQuoteItems((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [...prev, product];
    });
  };

  const handleRequestSingleQuote = (product) => {
    if (product) {
      setQuoteItems((prev) => (prev.some((p) => p.id === product.id) ? prev : [...prev, product]));
    }
    setQuoteDrawerOpen(true);
  };

  const whatsappGeneralUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(
    'Salut TheoConstruct! Doresc o ofertă pentru materiale de construcții și izolații.'
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181A1F] font-jakarta">
      {/* Header propriu TheoConstruct */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E5E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <a href="#top" className="focus:outline-none">
            <TheoConstructLogo size="sm" darkBg={false} />
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate('piesa')}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider border border-[#E5E7EB] bg-[#F8F9FA] text-[#181A1F] hover:border-[#181A1F]"
              title="Mergi la TheoPiesa"
            >
              <Wrench className="w-3.5 h-3.5 text-[#FF5A00]" />
              <span>TheoPiesa →</span>
            </button>

            <button
              type="button"
              onClick={() => setQuoteDrawerOpen(true)}
              className="px-3.5 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider border border-[#181A1F] bg-[#181A1F] text-white hover:bg-[#FF5A00] hover:border-[#FF5A00] flex items-center gap-2"
            >
              <ClipboardList className="w-4 h-4 text-[#FF5A00]" />
              <span className="hidden sm:inline">Listă Ofertă</span>
              {quoteItems.length > 0 && (
                <span className="bg-[#FF5A00] text-white text-[11px] font-mono px-1.5 py-0.5 leading-none">
                  {quoteItems.length}
                </span>
              )}
            </button>

            <a
              href={cfg.phoneHref}
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-chakra font-bold tracking-wider border border-[#E5E7EB] bg-[#F8F9FA] text-[#181A1F] hover:border-[#181A1F]"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF5A00]" />
              {cfg.phoneDisplay}
            </a>

            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider bg-[#FF5A00] text-white hover:bg-[#e04f00]"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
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
                TERMOIZOLAȚII • ADEZIVI • MORTARE USCATE • ACCESORII
              </div>

              <h1 className="font-chakra font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#181A1F] mb-6">
                Materiale de construcții și sisteme de izolații pentru{' '}
                <span className="text-[#FF5A00]">proiecte durabile.</span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed mb-8">
                Ofertare directă pe bază de listă sau proiect, produse certificate conform standardelor
                europene și livrare organizată direct la adresa șantierului.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setQuoteDrawerOpen(true)}
                  className="px-7 py-4 bg-[#FF5A00] hover:bg-[#181A1F] text-white font-chakra font-bold uppercase tracking-wider text-sm inline-flex items-center gap-3"
                >
                  <span>Cere o ofertă personalizată</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 bg-white border border-[#181A1F] hover:bg-[#F8F9FA] text-[#181A1F] font-chakra font-bold uppercase tracking-wider text-sm inline-flex items-center gap-2.5"
                >
                  <MessageSquare className="w-4 h-4 text-[#FF5A00]" />
                  <span>Scrie pe WhatsApp</span>
                </a>
              </div>
            </div>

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
                    <span>Gamă completă de polistiren EPS, XPS gofrat și vată bazaltică</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                    <span>Adezivi, șape, tinci, mortare zidărie și tencuieli certificate SR EN</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                    <span>Consultanță tehnică și livrare rapidă direct pe șantier</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Produse Standard (Fără prețuri, fără opțiuni saci/greutăți/grosimi) */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
                GAMĂ PRODUSE STANDARD // THEOCONSTRUCT
              </span>
              <h2 className="font-chakra font-bold text-3xl sm:text-4xl tracking-tight text-[#181A1F]">
                Materiale disponibile la ofertare
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 border border-[#E5E7EB] p-1 bg-[#F8F9FA]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-chakra font-bold uppercase tracking-wider ${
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E5E7EB]">
            {filteredProducts.map((product) => {
              const isInList = quoteItems.some((item) => item.id === product.id);
              return (
                <article
                  key={product.id}
                  className="border-r border-b border-[#E5E7EB] bg-white hover:bg-[#F8F9FA] flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono mb-4">
                      <span className="text-[#FF5A00] font-bold">{product.code}</span>
                      <span className="px-2 py-0.5 bg-[#F8F9FA] border border-[#E5E7EB] text-zinc-600">
                        {product.category}
                      </span>
                    </div>

                    <div className="mb-5 border border-[#E5E7EB] bg-white overflow-hidden">
                      <ProductBlueprintSVG type={product.diagramType} code={product.code} />
                    </div>

                    <h3 className="font-chakra font-bold text-lg leading-snug text-[#181A1F] mb-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-zinc-600 leading-relaxed mb-6">
                      {product.shortDesc}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleRequestSingleQuote(product)}
                      className="flex-1 py-3 px-4 bg-[#181A1F] hover:bg-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2"
                    >
                      <span>Solicită ofertă</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleProduct(product)}
                      title={isInList ? 'Adăugat în lista de ofertă' : 'Adaugă în lista de ofertă'}
                      className={`px-3 py-3 border text-xs font-mono ${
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

        {/* Cum lucrăm (3 pași simpli) */}
        <section className="bg-[#181A1F] text-white border-t border-[#2E323B] py-20">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
            <div className="mb-12">
              <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
                FLUX DE LUCRU // SIMPLU ȘI DIRECT
              </span>
              <h2 className="font-chakra font-bold text-3xl sm:text-4xl">
                Cum lucrăm în 3 pași
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-[#2E323B] divide-y md:divide-y-0 md:divide-x divide-[#2E323B]">
              {[
                {
                  step: '01',
                  title: 'Ne trimiți lista sau proiectul',
                  desc: 'Selectezi produsele dorite din site sau ne trimiți direct pe WhatsApp lista de materiale de pe șantier.'
                },
                {
                  step: '02',
                  title: 'Calculăm oferta personalizată',
                  desc: 'Verificăm stocul, aplicăm prețul corect în funcție de volum și stabilim varianta optimă de livrare.'
                },
                {
                  step: '03',
                  title: 'Livrăm direct la șantier',
                  desc: 'Expediem comanda programat direct la adresa lucrării tale, fără timp pierdut și fără complicații.'
                }
              ].map((item) => (
                <div key={item.step} className="p-8 sm:p-10 bg-[#22252A]/40">
                  <div className="font-chakra font-bold text-4xl text-[#FF5A00] mb-5">{item.step} //</div>
                  <h3 className="font-chakra font-bold text-xl mb-3 text-white">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer exclusiv TheoConstruct */}
      <footer className="bg-[#181A1F] text-white border-t border-[#2E323B]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6 space-y-4">
            <TheoConstructLogo size="sm" darkBg={true} showSubtitle={true} />
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md">
              Materiale de construcții, sisteme complete de termoizolații, adezivi, mortare uscate și
              accesorii livrate direct la șantier.
            </p>
          </div>

          <div className="md:col-span-6 space-y-3">
            <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest block mb-3">
              CONTACT & OFERTARE THEOCONSTRUCT
            </span>
            <div className="space-y-2.5 text-sm text-zinc-300">
              <a
                href={cfg.phoneHref}
                className="flex items-center gap-2.5 font-chakra font-bold text-lg text-white hover:text-[#FF5A00]"
              >
                <Phone className="w-4 h-4 text-[#FF5A00]" />
                {cfg.phoneDisplay}
              </a>
              <div className="flex items-start gap-2.5 text-xs text-zinc-400">
                <Clock className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                <span>{cfg.program}</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-zinc-400">
                <MapPin className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                <span>{cfg.locatie}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 border-t border-[#2E323B] text-xs text-zinc-500 font-mono">
          © {new Date().getFullYear()} THEOCONSTRUCT. TOATE DREPTURILE REZERVATE.
        </div>
      </footer>

      <ConstructQuoteDrawer
        isOpen={quoteDrawerOpen}
        onClose={() => setQuoteDrawerOpen(false)}
        selectedItems={quoteItems}
        onRemoveItem={(id) => setQuoteItems((prev) => prev.filter((item) => item.id !== id))}
        onClearItems={() => setQuoteItems([])}
      />
    </div>
  );
};

/**
 * ============================================================================
 * SITE INDEPENDENT 2: THEOPIESA (`/piesa`)
 * ============================================================================
 */
const PiesaSite = ({ onNavigate }) => {
  const [vin, setVin] = useState('');
  const [vinWarning, setVinWarning] = useState('');
  const [noVinHandy, setNoVinHandy] = useState(false);
  const [showVinHelp, setShowVinHelp] = useState(false);

  const [carDetails, setCarDetails] = useState('');
  const [partsRequested, setPartsRequested] = useState('');
  const [qualityTier, setQualityTier] = useState('Optim Calitate/Preț');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const cfg = BRAND_CONFIG.piesa;

  const quickPartChips = [
    'Pachet Revizie',
    'Plăcuțe & Discuri Frână',
    'Kit Distribuție',
    'Kit Ambreiaj / Volantă',
    'Amortizoare & Flanșe',
    'Brațe / Bucșe Suspensie',
    'Baterie Auto',
    'Radiator / Termostat'
  ];

  const handleVinChange = (e) => {
    const raw = e.target.value.toUpperCase().replace(/\s+/g, '');
    if (/[IOQ]/.test(raw)) {
      setVinWarning(
        'Seriile de șasiu (VIN) nu conțin literele I, O sau Q (folosește cifrele 1 sau 0).'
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

  const buildWhatsAppMessage = () => {
    return [
      'Salut *TheoPiesa*! Doresc identificare și ofertă pentru piese auto:',
      '',
      `*Serie Șasiu (VIN):* ${
        vin.length > 0 ? vin : 'Trimit poză cu talonul pe WhatsApp'
      }`,
      carDetails ? `*Mașină:* ${carDetails}` : '',
      `*Piese dorite:* ${partsRequested || 'Specific în mesaj'}`,
      `*Preferință ofertare:* ${qualityTier}`,
      clientName ? `*Nume:* ${clientName}` : '',
      clientPhone ? `*Telefon:* ${clientPhone}` : ''
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!noVinHandy && vin.length !== 17) {
      setFormError(
        'Seria de șasiu (VIN) completă are 17 caractere. Dacă nu ai talonul la îndemână, bifează opțiunea „Nu am seria la îndemână — trimit poză cu talonul pe WhatsApp”.'
      );
      return;
    }
    if (!partsRequested.trim()) {
      setFormError('Te rugăm să scrii sau să selectezi piesele auto căutate.');
      return;
    }
    if (!clientPhone.trim() || clientPhone.trim().length < 9) {
      setFormError('Te rugăm să introduci un număr de telefon valid.');
      return;
    }

    setFormError('');
    setFormSubmitted(true);
  };

  const handleOpenWhatsApp = () => {
    const url = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(
      buildWhatsAppMessage()
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const vinProgressPercent = Math.round((vin.length / 17) * 100);
  const isVinComplete = vin.length === 17;

  return (
    <div className="min-h-screen flex flex-col bg-[#181A1F] text-white font-jakarta">
      {/* Header propriu TheoPiesa */}
      <header className="sticky top-0 z-40 w-full bg-[#181A1F] border-b border-[#2E323B]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <a href="#top" className="focus:outline-none">
            <TheoPiesaLogo size="sm" darkBg={true} />
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate('construct')}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider border border-[#2E323B] bg-[#22252A] text-white hover:border-[#FF5A00]"
              title="Mergi la TheoConstruct"
            >
              <Building2 className="w-3.5 h-3.5 text-[#FF5A00]" />
              <span>TheoConstruct →</span>
            </button>

            <a
              href={cfg.phoneHref}
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-chakra font-bold tracking-wider border border-[#2E323B] bg-[#22252A] text-white hover:border-[#FF5A00]"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF5A00]" />
              {cfg.phoneDisplay}
            </a>

            <a
              href={`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(
                'Salut TheoPiesa! Doresc o ofertă pentru piese auto.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider bg-[#FF5A00] text-white hover:bg-[#e04f00]"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero + Formular Interactiv Identificare VIN */}
        <section className="relative border-b border-[#2E323B] overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{
              backgroundImage:
                'linear-gradient(to right, #252932 1px, transparent 1px), linear-gradient(to bottom, #252932 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#22252A] border border-[#2E323B] font-mono text-xs text-zinc-200 mb-5">
                  <span className="w-2 h-2 bg-[#FF5A00]" />
                  IDENTIFICARE OEM & AFTERMARKET DUPĂ SERIE ȘASIU (VIN)
                </div>
                <h1 className="font-chakra font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
                  Orice piesă auto, identificată exact după{' '}
                  <span className="text-[#FF5A00]">seria de șasiu (VIN).</span>
                </h1>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Lucrăm direct cu stocurile marilor furnizori și verificăm fiecare reper în catalogul
                  original al producătorului pentru compatibilitate 100%.
                </p>
              </div>
            </div>

            {/* Formular Interactiv */}
            <div className="border-2 border-[#2E323B] bg-[#22252A]">
              <div className="px-6 py-4 bg-[#181A1F] border-b border-[#2E323B] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 bg-[#FF5A00]" />
                  <span className="font-mono text-xs tracking-[0.2em] text-white uppercase">
                    FORMULAR IDENTIFICARE PIESĂ // VERIFICARE VIN
                  </span>
                </div>
                <span className="font-mono text-xs text-[#FF5A00]">RĂSPUNS RAPID</span>
              </div>

              {formSubmitted ? (
                <div className="p-8 sm:p-12 max-w-2xl mx-auto text-center">
                  <div className="w-14 h-14 bg-[#FF5A00] text-white flex items-center justify-center mx-auto mb-5">
                    <Check className="w-7 h-7" />
                  </div>
                  <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest block mb-2">
                    CERERE PRELUATĂ
                  </span>
                  <h2 className="font-chakra font-bold text-3xl mb-3">
                    Identificăm piesele în catalogul OE
                  </h2>
                  <p className="text-zinc-400 text-sm sm:text-base mb-6">
                    Verificăm reperele pentru{' '}
                    <strong className="text-white">{vin || carDetails || 'mașina ta'}</strong> și revenim cu
                    variantele de preț și disponibilitate la{' '}
                    <strong className="text-white">{clientPhone}</strong>.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleOpenWhatsApp}
                      className="px-6 py-4 bg-[#FF5A00] hover:bg-[#e04f00] text-white font-chakra font-bold uppercase tracking-wider text-sm inline-flex items-center justify-center gap-2"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Trimite și pe WhatsApp (poză talon)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-4 border border-[#2E323B] hover:border-white text-zinc-300 font-chakra font-bold uppercase tracking-wider text-sm"
                    >
                      Altă cerere
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#2E323B]"
                >
                  {/* Pasul 1: Vehicul & VIN */}
                  <div className="lg:col-span-5 p-6 sm:p-8 space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00]">
                        PASUL 01 // DATE VEHICUL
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
                        <strong className="text-[#FF5A00]">Talon la rubrica (E)</strong>, în cartea mașinii sau în
                        colțul stânga-jos al parbrizului.
                      </div>
                    )}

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
                          className={`w-full bg-[#181A1F] border px-4 py-3.5 font-mono text-base tracking-[0.14em] uppercase focus:outline-none ${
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

                      {/* Bară statică de progres */}
                      <div className="w-full h-1.5 bg-[#181A1F] mt-2 overflow-hidden">
                        <div
                          className={`h-full ${isVinComplete ? 'bg-emerald-500' : 'bg-[#FF5A00]'}`}
                          style={{ width: `${noVinHandy ? 100 : vinProgressPercent}%` }}
                        />
                      </div>

                      {vinWarning && (
                        <p className="text-[11px] text-[#FF5A00] mt-2 font-mono">{vinWarning}</p>
                      )}
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => setNoVinHandy(!noVinHandy)}
                        className={`w-full p-3 border text-left text-xs flex items-center justify-between ${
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

                  {/* Pasul 2: Piese dorite & Preferință ofertare */}
                  <div className="lg:col-span-4 p-6 sm:p-8 space-y-6">
                    <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00] block">
                      PASUL 02 // PIESELE DORITE
                    </span>

                    <div>
                      <span className="text-[11px] font-mono text-zinc-400 block mb-2">
                        SELECȚIE RAPIDĂ (1-CLICK):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {quickPartChips.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => handleAddQuickChip(chip)}
                            className="px-2.5 py-1.5 bg-[#181A1F] border border-[#2E323B] hover:border-[#FF5A00] text-[11px] text-zinc-300 hover:text-white"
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
                        placeholder="Ex: Kit distribuție, plăcuțe frână față, filtre revizie..."
                        className="w-full bg-[#181A1F] border border-[#2E323B] focus:border-[#FF5A00] px-4 py-3 text-sm text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-zinc-200 mb-2">
                        Preferință Ofertare
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          'Optim Calitate/Preț',
                          'Original OE / Premium',
                          '2-3 Variante Comparativ',
                          'Variantă Economică'
                        ].map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setQualityTier(tier)}
                            className={`px-3 py-2 text-left text-xs font-semibold border ${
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

                  {/* Pasul 3: Contact */}
                  <div className="lg:col-span-3 p-6 sm:p-8 bg-[#181A1F]/60 flex flex-col justify-between space-y-6">
                    <div className="space-y-5">
                      <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00] block">
                        PASUL 03 // CONTACT
                      </span>

                      <div>
                        <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                          Nume
                        </label>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Numele tău"
                          className="w-full bg-[#181A1F] border border-[#2E323B] focus:border-[#FF5A00] px-3.5 py-3 text-sm text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                          Telefon *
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
                        className="w-full py-4 px-5 bg-[#FF5A00] hover:bg-[#e04f00] text-white font-chakra font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                      >
                        <span>Trimite cererea</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={handleOpenWhatsApp}
                        className="w-full py-3.5 px-5 bg-[#22252A] border border-[#2E323B] hover:border-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4 text-[#FF5A00]" />
                        <span>Trimite direct pe WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Ce acoperim (6 categorii informative) */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 border-b border-[#2E323B]">
          <div className="mb-12">
            <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
              ACOPERIRE MULTI-MARCĂ // TURISME & UTILITARE
            </span>
            <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-white">
              Ce acoperim prin rețeaua de furnizori
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#2E323B]">
            {[
              {
                idx: '01',
                title: 'Frânare',
                brands: 'ATE • Brembo • Textar • TRW • Zimmermann',
                desc: 'Plăcuțe și discuri de frână identificate după codul PR, etriere, senzori și lichid de frână.'
              },
              {
                idx: '02',
                title: 'Distribuție & Motor',
                brands: 'Continental • INA • Gates • LuK • Sachs',
                desc: 'Kituri complete de distribuție curea/lanț, pompe de apă, kituri de ambreiaj și volante.'
              },
              {
                idx: '03',
                title: 'Suspensie & Direcție',
                brands: 'Lemförder • Bilstein • Sachs • KYB • Meyle',
                desc: 'Amortizoare, arcuri, flanșe, brațe oscilante, pivoți, capete de bară și bielete antiruliu.'
              },
              {
                idx: '04',
                title: 'Filtre & Uleiuri',
                brands: 'Mann-Filter • Mahle • Hengst • Motul • Castrol • OE',
                desc: 'Pachete complete de revizie cu filtre și uleiuri conform normei exacte a producătorului.'
              },
              {
                idx: '05',
                title: 'Caroserie & Iluminat',
                brands: 'Hella • Valeo • Marelli • Prasco • OE',
                desc: 'Bare, aripi, capote, grile, faruri LED/Xenon/Halogen, stopuri, oglinzi și scuturi motor.'
              },
              {
                idx: '06',
                title: 'Baterii & Electrice',
                brands: 'Varta • Bosch • Banner • Nissens • Valeo',
                desc: 'Acumulatori AGM/EFB, alternatoare, electromotoare, senzori, bujii, radiatoare și AC.'
              }
            ].map((cat) => (
              <div
                key={cat.idx}
                className="border-r border-b border-[#2E323B] bg-[#22252A]/50 hover:bg-[#22252A] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs text-[#FF5A00] font-bold">{cat.idx} // SISTEM</span>
                    <Wrench className="w-4 h-4 text-zinc-500" />
                  </div>
                  <h3 className="font-chakra font-bold text-xl text-white mb-2.5">{cat.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">{cat.desc}</p>
                </div>
                <div className="pt-4 border-t border-[#2E323B] font-mono text-[11px] text-zinc-300">
                  {cat.brands}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* De ce să comanzi prin noi */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="mb-6">
                <TheoPiesaLogo size="md" darkBg={true} showSubtitle={true} />
              </div>
              <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-white mb-4">
                De ce să comanzi prin TheoPiesa
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Eliminăm riscul de a comanda o piesă incompatibilă. Fiecare comandă este verificată
                100% după seria de șasiu (VIN) în catalogul original înainte de expediere.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Verificare 100% după VIN',
                  desc: 'Decodăm echiparea exactă din fabrică a mașinii tale înainte de a lansa comanda.'
                },
                {
                  title: 'Stocuri Multiple Simultan',
                  desc: 'Verificăm disponibilitatea la mai mulți importatori pentru cel mai rapid termen de livrare.'
                },
                {
                  title: 'Variante Clare de Buget',
                  desc: 'Îți prezentăm transparent opțiunile Original (OE), Premium și Optim calitate/preț.'
                },
                {
                  title: 'Suport Rapid & Flote B2B',
                  desc: 'Facturare rapidă pentru persoane juridice, flote și service-uri, cu contact direct.'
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
      </main>

      {/* Footer exclusiv TheoPiesa */}
      <footer className="bg-[#181A1F] text-white border-t border-[#2E323B]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6 space-y-4">
            <TheoPiesaLogo size="sm" darkBg={true} showSubtitle={true} />
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md">
              Piese auto OEM și Aftermarket identificate exact după seria de șasiu (VIN), pentru
              turisme, utilitare și flote.
            </p>
          </div>

          <div className="md:col-span-6 space-y-3">
            <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest block mb-3">
              CONTACT & OFERTARE THEOPIESA
            </span>
            <div className="space-y-2.5 text-sm text-zinc-300">
              <a
                href={cfg.phoneHref}
                className="flex items-center gap-2.5 font-chakra font-bold text-lg text-white hover:text-[#FF5A00]"
              >
                <Phone className="w-4 h-4 text-[#FF5A00]" />
                {cfg.phoneDisplay}
              </a>
              <div className="flex items-start gap-2.5 text-xs text-zinc-400">
                <Clock className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                <span>{cfg.program}</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-zinc-400">
                <MapPin className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                <span>{cfg.locatie}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 border-t border-[#2E323B] text-xs text-zinc-500 font-mono">
          © {new Date().getFullYear()} THEOPIESA. TOATE DREPTURILE REZERVATE.
        </div>
      </footer>
    </div>
  );
};

/**
 * ============================================================================
 * ROUTER NATIV PE URL (Separare completă: /piesa sau #piesa vs. /construct sau /)
 * ============================================================================
 */
function resolveRoute() {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.startsWith('/piesa') || hash.startsWith('#piesa')) {
    return 'piesa';
  }
  return 'construct';
}

export default function App() {
  const [route, setRoute] = useState(resolveRoute);

  const handleNavigate = (target) => {
    const nextPath = target === 'piesa' ? '/piesa' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(target);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const syncRoute = () => setRoute(resolveRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.title =
      route === 'piesa'
        ? 'TheoPiesa — Piese Auto & Accesorii'
        : 'TheoConstruct — Materiale de Construcții & Izolații';
  }, [route]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        .font-chakra { font-family: 'Chakra Petch', sans-serif; }
        .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>
      {route === 'piesa' ? (
        <PiesaSite onNavigate={handleNavigate} />
      ) : (
        <ConstructSite onNavigate={handleNavigate} />
      )}
    </>
  );
}
