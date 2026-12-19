import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  MessageSquare,
  Check,
  ShieldCheck,
  Truck,
  Wrench,
  X,
  Plus,
  Info,
  Building2,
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
 * 1. CONFIGURARE DATE DE CONTACT (Modifică aici cu datele tale reale)
 * ============================================================================
 */
const BRAND_CONFIG = {
  construct: {
    whatsappNumber: '40740000000',
    phoneDisplay: '0740 000 000',
    phoneHref: 'tel:+40740000000',
    email: 'construct@theogroup.ro',
    program: 'Luni – Vineri: 08:00 – 17:30 | Sâmbătă: 08:30 – 13:00',
    locatie: 'Depozit Materiale Construcții • Livrare Directă la Șantier'
  },
  piesa: {
    whatsappNumber: '40740000000',
    phoneDisplay: '0740 000 000',
    phoneHref: 'tel:+40740000000',
    email: 'piesa@theogroup.ro',
    program: 'Luni – Vineri: 08:30 – 18:00 | Sâmbătă: 09:00 – 13:00',
    locatie: 'Distribuție Piese Auto • Livrare Rapidă prin Curier'
  }
};

/**
 * ============================================================================
 * 2. FUNDALURI TEMATICE PE SECȚIUNI (Poți înlocui link-urile cu '/images/...' )
 * ============================================================================
 */
const SECTION_BACKGROUNDS = {
  constructHero:
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80',
  constructCatalog:
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=80',
  constructSteps:
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80',
  piesaHero:
    'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1800&q=80',
  piesaCategories:
    'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1800&q=80',
  piesaWhy:
    'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=1800&q=80'
};

/**
 * ============================================================================
 * 3. PRODUSE STANDARD — THEOCONSTRUCT (Fără opțiuni de saci, greutăți, grosimi)
 * ============================================================================
 */
const CONSTRUCT_PRODUCTS = [
  {
    id: 'eps-50-200',
    code: 'TC-EPS',
    category: 'Izolații Termice',
    name: 'Polistiren Expandat Ignifugat (EPS 50 – EPS 200)',
    desc: 'Gamă completă de plăci termoizolante pentru interior, fațade, terase și pardoseli cu trafic ușor, mediu sau greu.'
  },
  {
    id: 'xps-gofrat',
    code: 'TC-XPS',
    category: 'Izolații Termice',
    name: 'Polistiren Extrudat (XPS) Suprafață Gofrată',
    desc: 'Rezistență ridicată la compresiune și umiditate, ideal pentru socluri, fundații, punți termice și pardoseli.'
  },
  {
    id: 'vata-bazaltica',
    code: 'TC-VATA',
    category: 'Izolații Termice',
    name: 'Vată Minerală Bazaltică Fațadă',
    desc: 'Plăci rigide incombustibile din rocă bazaltică, cu izolare termică și fonică superioară și permeabilitate la vapori.'
  },
  {
    id: 'vt-070',
    code: 'VT 070',
    category: 'Adezivi',
    name: 'Adeziv Lipire / Șpăcluire Polistiren Expandat',
    desc: 'Mortar adeziv pe bază de ciment pentru lipirea și șpăcluirea plăcilor de polistiren expandat la interior și exterior.'
  },
  {
    id: 'vt-080',
    code: 'VT 080',
    category: 'Adezivi',
    name: 'Adeziv Lipire / Șpăcluire Polistiren Expandat & Extrudat',
    desc: 'Adeziv cu aderență sporită destinat sistemelor de termoizolație cu polistiren expandat și extrudat.'
  },
  {
    id: 'vt-090',
    code: 'VT 090',
    category: 'Adezivi',
    name: 'Adeziv Lipire / Șpăcluire Vată Minerală & OSB',
    desc: 'Formulă profesională pentru lipirea și armarea plăcilor de vată minerală bazaltică și a suporturilor din OSB.'
  },
  {
    id: 'vt-100',
    code: 'VT 100',
    category: 'Adezivi',
    name: 'Adeziv cu Fibre de Armare pentru Termoizolații',
    desc: 'Adeziv armat cu microfibre pentru rezistență mecanică superioară și prevenirea fisurilor în masa de șpaclu.'
  },
  {
    id: 'vt-110',
    code: 'VT 110',
    category: 'Adezivi',
    name: 'Adeziv Alb cu Fibre de Armare pentru Termoizolații',
    desc: 'Adeziv alb pe bază de ciment alb și fibre de armare, ideal ca strat suport pentru tencuieli decorative deschise.'
  },
  {
    id: 'vt-122',
    code: 'VT 122',
    category: 'Adezivi',
    name: 'Adeziv Gresie & Faianță Interior',
    desc: 'Adeziv mineral standard pentru placări ceramice la interior pe suporturi absorbante de beton, tencuială sau șapă.'
  },
  {
    id: 'vt-124',
    code: 'VT 124',
    category: 'Adezivi',
    name: 'Adeziv Flexibil Gresie & Faianță Interior / Exterior',
    desc: 'Adeziv flexibil rezistent la îngheț-dezgheț pentru placări ceramice și porțelanate la interior și exterior.'
  },
  {
    id: 'vt-050',
    code: 'VT 050',
    category: 'Mortare & Șape',
    name: 'Șapă de Egalizare Interior / Exterior',
    desc: 'Mortar uscat pe bază de ciment pentru nivelarea și egalizarea pardoselilor la interior și exterior.'
  },
  {
    id: 'vt-140',
    code: 'VT 140',
    category: 'Mortare & Șape',
    name: 'Tinci Interior / Exterior',
    desc: 'Mortar fin pentru finisarea tencuielilor brute din ciment sau var-ciment la interior și exterior.'
  },
  {
    id: 'vt-155',
    code: 'VT 155',
    category: 'Mortare & Șape',
    name: 'Mortar Zidărie BCA / BCU',
    desc: 'Mortar adeziv în strat subțire pentru zidirea blocurilor de BCA, BCU și beton celular autoclavizat.'
  },
  {
    id: 'vt-160',
    code: 'VT 160',
    category: 'Mortare & Șape',
    name: 'Mortar Zidărie Cărămidă & Bloc Ceramic',
    desc: 'Mortar uscat pentru zidărie portantă și de compartimentare din cărămidă, blocuri ceramice sau beton.'
  },
  {
    id: 'vt-170',
    code: 'VT 170',
    category: 'Mortare & Șape',
    name: 'Tencuială Manuală / Mecanizată Interior & Exterior',
    desc: 'Tencuială pe bază de ciment și var pentru aplicare manuală sau mecanizată pe beton, cărămidă și BCA.'
  },
  {
    id: 'plasa-fibra',
    code: 'TC-PLASA',
    category: 'Accesorii',
    name: 'Plasă de Armare din Fibră de Sticlă',
    desc: 'Plasă alcalino-rezistentă pentru armarea stratului de șpaclu și protecția termosistemului împotriva fisurilor.'
  },
  {
    id: 'dibluri-coltare',
    code: 'TC-ACC',
    category: 'Accesorii',
    name: 'Dibluri Termosistem & Profile Colț cu Plasă',
    desc: 'Accesorii esențiale pentru fixarea mecanică a plăcilor termoizolante și protecția muchiilor fațadei.'
  }
];

/**
 * ============================================================================
 * 4. LOGO-URI VECTORIALE OFICIALE
 * ============================================================================
 */
const TheoConstructLogo = ({ size = 'md', showSubtitle = false }) => {
  const dims =
    size === 'sm'
      ? { icon: 34, text: 'text-xl', sub: 'text-[9px]' }
      : { icon: 46, text: 'text-2xl sm:text-3xl', sub: 'text-[10px]' };

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={dims.icon}
        height={dims.icon}
        viewBox="0 0 120 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <polygon points="14,50 32,41 32,54 14,62" fill="#323741" />
        <polygon points="14,68 32,60 32,73 14,80" fill="#323741" />
        <polygon points="14,86 32,79 32,96 14,96" fill="#323741" />
        <polygon points="14,32 64,7 64,25 49,33 49,96 35,96 35,40 14,49" fill="#FF5A00" />
        <polygon points="64,7 94,22 94,38 64,25" fill="#181A1F" />
        <polygon points="54,37 64,32 64,49 54,53" fill="#323741" />
        <polygon points="64,32 108,52 108,66 64,49" fill="#181A1F" />
        <polygon points="54,59 64,55 64,72 54,75" fill="#323741" />
        <polygon points="64,55 108,71 108,84 64,72" fill="#181A1F" />
        <polygon points="54,81 64,78 64,96 54,96" fill="#323741" />
        <polygon points="64,78 108,88 108,96 64,96" fill="#181A1F" />
      </svg>
      <div className="flex flex-col leading-none">
        <div className={`font-chakra font-bold tracking-tight ${dims.text}`}>
          <span className="text-[#181A1F]">Theo</span>
          <span className="text-[#FF5A00]">Construct</span>
        </div>
        {showSubtitle && (
          <span className={`font-jakarta font-semibold tracking-[0.16em] uppercase mt-1 ${dims.sub} text-zinc-600`}>
            Materiale de Construcții • Izolații
          </span>
        )}
      </div>
    </div>
  );
};

const TheoPiesaLogo = ({ size = 'md', showSubtitle = false }) => {
  const dims =
    size === 'sm'
      ? { icon: 34, text: 'text-xl', sub: 'text-[9px]' }
      : { icon: 46, text: 'text-2xl sm:text-3xl', sub: 'text-[10px]' };

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={dims.icon}
        height={dims.icon}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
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
            fill="#FFFFFF"
            stroke="#181A1F"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <rect x="59" y="54" width="6" height="28" rx="3" fill="#181A1F" />
          <circle cx="62" cy="100" r="8.5" fill="#FFFFFF" stroke="#181A1F" strokeWidth="4.5" />
          <path
            d="M39 20 C39 14.5 49 11 62 11 C75 11 85 14.5 85 20 L85 52 C85 54 82 55 79 53 C75 49 69 47 62 47 C55 47 49 49 45 53 C42 55 39 54 39 52 L39 20 Z"
            fill="#FFFFFF"
            stroke="#181A1F"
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
        <div className={`font-chakra font-bold tracking-tight ${dims.text}`}>
          <span className="text-[#181A1F]">Theo</span>
          <span className="text-[#FF5A00]">Piesa</span>
        </div>
        {showSubtitle && (
          <span className={`font-jakarta font-semibold tracking-[0.16em] uppercase mt-1 ${dims.sub} text-zinc-600`}>
            Piese Auto & Accesorii
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * 5. HELPER FUNDAL FOTOGRAFIC ESTOMPAT / BLURAT PENTRU SECȚIUNI
 * ============================================================================
 */
const SectionBg = ({ src, opacity = 'opacity-[0.14]', blur = 'blur-[2px]', overlay = 'bg-white/75' }) => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
    <img
      src={src}
      alt=""
      className={`w-full h-full object-cover scale-105 grayscale ${blur} ${opacity}`}
    />
    <div className={`absolute inset-0 ${overlay}`} />
  </div>
);

/**
 * ============================================================================
 * 6. PANOU LATERAL CERERE OFERTĂ — THEOCONSTRUCT
 * ============================================================================
 */
const QuoteDrawer = ({ isOpen, onClose, selectedItems, onRemoveItem, onClearItems }) => {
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
    const itemsList =
      selectedItems.length > 0
        ? selectedItems.map((it, i) => `${i + 1}. ${it.name} (${it.code})`).join('\n')
        : 'Cerere ofertă generală materiale de construcții';

    return [
      'Salut *TheoConstruct*! Doresc o ofertă personalizată:',
      '',
      '*Produse selectate:*',
      itemsList,
      notes ? `\n*Detalii / Cantități estimate:*\n${notes}` : '',
      siteLocation ? `*Localitate livrare:* ${siteLocation}` : '',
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
    window.open(
      `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppMessage())}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-[#181A1F]/70" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-xl bg-white text-[#181A1F] h-full overflow-y-auto border-l-2 border-[#FF5A00] flex flex-col justify-between">
        <div>
          <div className="px-6 py-5 bg-[#181A1F] text-white flex items-center justify-between border-b border-[#2E323B]">
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF5A00] uppercase block">
                THEOCONSTRUCT // SOLICITARE OFERTĂ
              </span>
              <h3 className="font-chakra font-bold text-xl mt-0.5">Cerere Ofertă Materiale</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 border border-[#2E323B] hover:border-[#FF5A00] flex items-center justify-center text-zinc-300 hover:text-white"
              aria-label="Închide"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {submitted ? (
            <div className="p-8">
              <div className="border-2 border-[#181A1F] bg-[#F8F9FA] p-6">
                <div className="w-11 h-11 bg-[#FF5A00] text-white flex items-center justify-center mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-chakra font-bold text-2xl mb-2">Cerere înregistrată!</h4>
                <p className="text-sm text-zinc-600 mb-6">
                  Revenim cu oferta de preț și termenul de livrare la numărul{' '}
                  <strong className="text-[#181A1F]">{clientPhone}</strong>.
                </p>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="w-full py-3.5 px-5 bg-[#FF5A00] hover:bg-[#e04f00] text-white font-chakra font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2"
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
                  <label className="text-xs font-chakra font-bold uppercase tracking-wider">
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
                  <div className="p-3 bg-[#F8F9FA] border border-[#E5E7EB] text-xs text-zinc-600">
                    Niciun produs bifat individual — scrie mai jos ce materiale îți trebuie.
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
                          title="Elimină"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-1.5">
                  02 // Lista de materiale / cantități estimate
                </label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Necesar polistiren, adezivi, plasă și dibluri pentru o casă sau lista de la constructor..."
                  className="w-full border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-1.5">
                  03 // Localitate șantier
                </label>
                <input
                  type="text"
                  value={siteLocation}
                  onChange={(e) => setSiteLocation(e.target.value)}
                  placeholder="Ex: București / Ilfov / Județ..."
                  className="w-full border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5E7EB]">
                <div>
                  <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-1.5">
                    Nume / Firmă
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
                  <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-1.5">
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
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#181A1F] hover:bg-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                >
                  <span>Trimite Cererea</span>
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
 * 7. SITE 1: THEOCONSTRUCT (`/` și `/construct`)
 * ============================================================================
 */
const ConstructSite = ({ onSwitchSite }) => {
  const [activeCategory, setActiveCategory] = useState('Toate');
  const [quoteItems, setQuoteItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const cfg = BRAND_CONFIG.construct;
  const categories = ['Toate', 'Izolații Termice', 'Adezivi', 'Mortare & Șape', 'Accesorii'];

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Toate') return CONSTRUCT_PRODUCTS;
    return CONSTRUCT_PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleToggleProduct = (product) => {
    setQuoteItems((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  };

  const handleRequestSingle = (product) => {
    setQuoteItems((prev) => (prev.some((p) => p.id === product.id) ? prev : [...prev, product]));
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181A1F]">
      {/* Header TheoConstruct + Buton direct spre TheoPiesa */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <TheoConstructLogo size="sm" />

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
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
              href={`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(
                'Salut TheoConstruct! Doresc o ofertă pentru materiale de construcții / izolații.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider bg-[#FF5A00] text-white hover:bg-[#e04f00]"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            {/* Buton trecere spre celălalt site: TheoPiesa */}
            <button
              type="button"
              onClick={() => onSwitchSite('piesa')}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider border border-[#E5E7EB] bg-[#F4F5F7] text-[#181A1F] hover:border-[#FF5A00] hover:text-[#FF5A00]"
              title="Mergi la site-ul TheoPiesa"
            >
              <Wrench className="w-3.5 h-3.5 text-[#FF5A00]" />
              <span>TheoPiesa</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION cu fundal șantier blurat */}
        <section className="relative border-b border-[#E5E7EB] overflow-hidden">
          <SectionBg
            src={SECTION_BACKGROUNDS.constructHero}
            opacity="opacity-[0.18]"
            blur="blur-[2px]"
            overlay="bg-gradient-to-r from-white/95 via-white/85 to-white/70"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/90 border border-[#E5E7EB] font-mono text-xs text-[#181A1F] mb-6">
                <span className="w-2 h-2 bg-[#FF5A00]" />
                MATERIALE DE CONSTRUCȚII & SISTEME DE TERMOIZOLAȚIE
              </div>

              <h1 className="font-chakra font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight text-[#181A1F] mb-6">
                Materiale de construcții și izolații pentru{' '}
                <span className="text-[#FF5A00]">proiecte durabile.</span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-700 max-w-2xl leading-relaxed mb-8">
                Polistiren expandat și extrudat, vată minerală bazaltică, adezivi, mortare uscate și
                accesorii complete pentru termosisteme. Oferte personalizate pe volum și livrare directă la șantier.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="px-7 py-4 bg-[#FF5A00] hover:bg-[#181A1F] text-white font-chakra font-bold uppercase tracking-wider text-sm inline-flex items-center gap-3"
                >
                  <span>Cere o ofertă personalizată</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={cfg.phoneHref}
                  className="px-6 py-4 bg-white/90 border border-[#181A1F] hover:bg-[#F4F5F7] text-[#181A1F] font-chakra font-bold uppercase tracking-wider text-sm inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#FF5A00]" />
                  <span>{cfg.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="border-2 border-[#181A1F] bg-white/95 backdrop-blur-md p-6 sm:p-8 relative">
                <div className="absolute -top-3 right-6 bg-[#FF5A00] text-white font-mono text-[10px] px-2.5 py-0.5 uppercase tracking-widest">
                  OFERTARE DIRECTĂ
                </div>
                <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
                  <TheoConstructLogo size="md" showSubtitle={true} />
                </div>
                <ul className="space-y-3 text-sm text-[#181A1F]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                    <span>Gamă completă de polistiren EPS, XPS și vată bazaltică</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                    <span>Adezivi, mortare uscate, șape și tencuieli certificate</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                    <span>Consultanță tehnică și transport organizat la șantier</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CATALOG PRODUSE STANDARD cu fundal arhitectural discret */}
        <section className="relative border-b border-[#E5E7EB]">
          <SectionBg
            src={SECTION_BACKGROUNDS.constructCatalog}
            opacity="opacity-[0.07]"
            blur="blur-[3px]"
            overlay="bg-[#F4F5F7]/85"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] text-[#FF5A00] uppercase block mb-2">
                  CATALOG PRODUSE // THEOCONSTRUCT
                </span>
                <h2 className="font-chakra font-bold text-3xl sm:text-4xl tracking-tight text-[#181A1F]">
                  Sisteme și materiale disponibile la ofertare
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5 border border-[#E5E7EB] p-1 bg-white">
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((product) => {
                const isInList = quoteItems.some((item) => item.id === product.id);
                return (
                  <article
                    key={product.id}
                    className="border border-[#E5E7EB] bg-white/95 backdrop-blur-sm hover:border-[#181A1F] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono mb-4">
                        <span className="px-2 py-0.5 bg-[#181A1F] text-white font-bold">
                          {product.code}
                        </span>
                        <span className="text-[#FF5A00] font-semibold uppercase">
                          {product.category}
                        </span>
                      </div>

                      <h3 className="font-chakra font-bold text-lg leading-snug text-[#181A1F] mb-2.5">
                        {product.name}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed mb-6">{product.desc}</p>
                    </div>

                    <div className="pt-4 border-t border-[#E5E7EB] flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleRequestSingle(product)}
                        className="flex-1 py-3 px-4 bg-[#181A1F] hover:bg-[#FF5A00] text-white font-chakra font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2"
                      >
                        <span>Solicită ofertă</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleProduct(product)}
                        title={isInList ? 'În lista de ofertă' : 'Adaugă în lista de ofertă'}
                        className={`px-3.5 py-3 border text-xs ${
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
          </div>
        </section>

        {/* CUM LUCRĂM cu fundal estompat */}
        <section className="relative border-b border-[#E5E7EB]">
          <SectionBg
            src={SECTION_BACKGROUNDS.constructSteps}
            opacity="opacity-[0.14]"
            blur="blur-[2px]"
            overlay="bg-white/85"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
            <span className="font-mono text-xs tracking-[0.2em] text-[#FF5A00] uppercase block mb-2">
              PROCES SIMPLU // FĂRĂ BIROCRAȚIE
            </span>
            <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-[#181A1F] mb-10">
              Cum lucrăm în 3 pași
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  step: '01',
                  title: 'Ne trimiți lista de materiale',
                  desc: 'Selectezi produsele dorite din catalog sau ne trimiți direct pe WhatsApp necesarul de pe șantier.'
                },
                {
                  step: '02',
                  title: 'Îți pregătim oferta personalizată',
                  desc: 'Calculăm oferta optimă în funcție de cantitate, disponibilitate și distanța de livrare.'
                },
                {
                  step: '03',
                  title: 'Livrăm direct la șantier',
                  desc: 'Programăm transportul astfel încât materialele să ajungă la timp pentru echipa ta.'
                }
              ].map((item) => (
                <div
                  key={item.step}
                  className="border border-[#181A1F] bg-white/95 backdrop-blur-sm p-8"
                >
                  <div className="font-chakra font-bold text-4xl text-[#FF5A00] mb-4">
                    {item.step} //
                  </div>
                  <h3 className="font-chakra font-bold text-xl text-[#181A1F] mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer TheoConstruct */}
      <footer className="bg-[#181A1F] text-white py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="font-chakra font-bold text-2xl">
              <span className="text-white">Theo</span>
              <span className="text-[#FF5A00]">Construct</span>
            </div>
            <p className="text-xs text-zinc-400 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FF5A00]" />
              {cfg.locatie}
            </p>
            <p className="text-xs text-zinc-400 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#FF5A00]" />
              {cfg.program}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={cfg.phoneHref}
              className="font-chakra font-bold text-lg text-white hover:text-[#FF5A00] flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#FF5A00]" />
              {cfg.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => onSwitchSite('piesa')}
              className="px-4 py-2.5 border border-[#2E323B] hover:border-[#FF5A00] text-xs font-chakra font-bold uppercase tracking-wider text-zinc-300 hover:text-white inline-flex items-center gap-2"
            >
              <Wrench className="w-3.5 h-3.5 text-[#FF5A00]" />
              <span>Mergi la TheoPiesa</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      <QuoteDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selectedItems={quoteItems}
        onRemoveItem={(id) => setQuoteItems((prev) => prev.filter((item) => item.id !== id))}
        onClearItems={() => setQuoteItems([])}
      />
    </div>
  );
};

/**
 * ============================================================================
 * 8. SITE 2: THEOPIESA (`/piesa` — TEMĂ LUMINOASĂ + FUNDALURI AUTO BLURATE)
 * ============================================================================
 */
const PiesaSite = ({ onSwitchSite }) => {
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

  const cfg = BRAND_CONFIG.piesa;

  const quickPartChips = [
    'Pachet Revizie (Filtre + Ulei)',
    'Plăcuțe & Discuri Frână',
    'Kit Distribuție + Pompă Apă',
    'Kit Ambreiaj / Volantă',
    'Amortizoare & Flanșe',
    'Brațe / Bucșe Suspensie',
    'Baterie Auto AGM / EFB',
    'Radiator / Termostat'
  ];

  const handleVinChange = (e) => {
    const raw = e.target.value.toUpperCase().replace(/\s+/g, '');
    if (/[IOQ]/.test(raw)) {
      setVinWarning('Seriile VIN nu conțin literele I, O sau Q (folosește cifrele 1 sau 0).');
    } else {
      setVinWarning('');
    }
    const sanitized = raw.replace(/[^A-HJ-NPR-Z0-9]/g, '').slice(0, 17);
    setVin(sanitized);
    if (sanitized.length === 17) setNoVinHandy(false);
  };

  const handleAddQuickChip = (chipText) => {
    setPartsRequested((prev) => {
      if (prev.includes(chipText)) return prev;
      return prev.trim() ? `${prev.trim()}, ${chipText}` : chipText;
    });
  };

  const buildWhatsAppMessage = () => {
    return [
      'Salut *TheoPiesa*! Doresc identificare și ofertă pentru următoarele piese auto:',
      '',
      `*Serie Șasiu (VIN):* ${vin.length > 0 ? vin : 'Trimit poză cu talonul pe WhatsApp'}`,
      carDetails ? `*Mașină:* ${carDetails}` : '',
      `*Piese căutate:* ${partsRequested || 'Specific în mesaj'}`,
      `*Preferință ofertă:* ${qualityTier}`,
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
        'Seria de șasiu (VIN) are 17 caractere. Dacă nu ai talonul la îndemână, bifează opțiunea de poză pe WhatsApp.'
      );
      return;
    }
    if (!partsRequested.trim()) {
      setFormError('Te rugăm să scrii sau să selectezi ce piese auto cauți.');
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
    window.open(
      `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppMessage())}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const isVinComplete = vin.length === 17;
  const vinProgress = Math.round((vin.length / 17) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181A1F]">
      {/* Header TheoPiesa + Buton direct spre TheoConstruct */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <TheoPiesaLogo size="sm" />

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={cfg.phoneHref}
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-chakra font-bold border border-[#E5E7EB] bg-[#F4F5F7] text-[#181A1F] hover:border-[#181A1F]"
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
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider bg-[#FF5A00] text-white hover:bg-[#e04f00]"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            {/* Buton trecere spre celălalt site: TheoConstruct */}
            <button
              type="button"
              onClick={() => onSwitchSite('construct')}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider border border-[#E5E7EB] bg-[#F4F5F7] text-[#181A1F] hover:border-[#FF5A00] hover:text-[#FF5A00]"
              title="Mergi la site-ul TheoConstruct"
            >
              <Building2 className="w-3.5 h-3.5 text-[#FF5A00]" />
              <span>TheoConstruct</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO + CONSOLA VIN pe fundal auto luminoasă & blurată */}
        <section className="relative border-b border-[#E5E7EB] overflow-hidden">
          <SectionBg
            src={SECTION_BACKGROUNDS.piesaHero}
            opacity="opacity-[0.15]"
            blur="blur-[2px]"
            overlay="bg-gradient-to-b from-white/92 via-white/85 to-[#F4F5F7]/90"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/90 border border-[#E5E7EB] font-mono text-xs text-[#181A1F] mb-5">
                  <span className="w-2 h-2 bg-[#FF5A00]" />
                  IDENTIFICARE OEM & AFTERMARKET DUPĂ SERIE ȘASIU
                </div>
                <h1 className="font-chakra font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight text-[#181A1F]">
                  Orice piesă auto, identificată exact după{' '}
                  <span className="text-[#FF5A00]">seria de șasiu (VIN).</span>
                </h1>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  Lucrăm direct cu stocurile marilor furnizori și verificăm compatibilitatea în
                  catalogul original înainte de comandă. Zero piese greșite.
                </p>
              </div>
            </div>

            {/* FORMULAR INTERACTIV IDENTIFICARE VIN (Card alb curat cu contur industrial) */}
            <div className="border-2 border-[#181A1F] bg-white/95 backdrop-blur-md">
              <div className="px-6 py-4 bg-[#181A1F] text-white flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 bg-[#FF5A00]" />
                  <span className="font-mono text-xs tracking-[0.18em] uppercase">
                    FORMULAR IDENTIFICARE PIESĂ DUPĂ VIN
                  </span>
                </div>
                <span className="font-mono text-xs text-[#FF5A00]">VERIFICARE 100% COMPATIBILITATE</span>
              </div>

              {formSubmitted ? (
                <div className="p-8 sm:p-12 max-w-2xl mx-auto text-center">
                  <div className="w-14 h-14 bg-[#FF5A00] text-white flex items-center justify-center mx-auto mb-5">
                    <Check className="w-7 h-7" />
                  </div>
                  <h2 className="font-chakra font-bold text-3xl text-[#181A1F] mb-3">
                    Cererea a fost trimisă!
                  </h2>
                  <p className="text-zinc-600 text-sm sm:text-base mb-6">
                    Verificăm piesele pentru{' '}
                    <strong className="text-[#181A1F]">{vin || carDetails || 'mașina ta'}</strong> și
                    revenim cu variantele de preț la <strong className="text-[#181A1F]">{clientPhone}</strong>.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleOpenWhatsApp}
                      className="px-6 py-4 bg-[#FF5A00] hover:bg-[#e04f00] text-white font-chakra font-bold uppercase tracking-wider text-sm inline-flex items-center justify-center gap-2"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Deschide WhatsApp (poză talon)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-4 border border-[#181A1F] text-[#181A1F] font-chakra font-bold uppercase tracking-wider text-sm"
                    >
                      Altă cerere
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E7EB]"
                >
                  {/* PAS 1 */}
                  <div className="lg:col-span-5 p-6 sm:p-8 space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00]">
                        PASUL 01 // DATE MAȘINĂ
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowVinHelp(!showVinHelp)}
                        className="text-xs font-mono text-zinc-500 hover:text-[#181A1F] inline-flex items-center gap-1 underline"
                      >
                        <Info className="w-3.5 h-3.5 text-[#FF5A00]" />
                        Unde găsesc VIN-ul?
                      </button>
                    </div>

                    {showVinHelp && (
                      <div className="p-3 bg-[#F4F5F7] border border-[#E5E7EB] text-xs text-zinc-700">
                        Seria de șasiu (VIN) are <strong>17 caractere</strong> și se găsește în talon la{' '}
                        <strong className="text-[#FF5A00]">rubrica (E)</strong> sau în colțul parbrizului.
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-chakra font-bold uppercase tracking-wider">
                          Serie Șasiu (VIN - 17 caractere)
                        </label>
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 ${
                            isVinComplete
                              ? 'bg-emerald-100 text-emerald-800'
                              : vin.length > 0
                              ? 'bg-[#FFF7ED] text-[#FF5A00]'
                              : 'text-zinc-400'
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
                          className={`w-full bg-[#F8F9FA] border px-4 py-3 font-mono text-base tracking-[0.12em] uppercase focus:outline-none ${
                            noVinHandy
                              ? 'opacity-40 border-[#E5E7EB] cursor-not-allowed'
                              : isVinComplete
                              ? 'border-emerald-600'
                              : 'border-[#181A1F]/30 focus:border-[#FF5A00]'
                          }`}
                        />
                        {isVinComplete && !noVinHandy && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 absolute right-3 top-1/2 -translate-y-1/2" />
                        )}
                      </div>

                      <div className="w-full h-1.5 bg-[#E5E7EB] mt-2">
                        <div
                          className={`h-full ${isVinComplete ? 'bg-emerald-600' : 'bg-[#FF5A00]'}`}
                          style={{ width: `${noVinHandy ? 100 : vinProgress}%` }}
                        />
                      </div>

                      {vinWarning && <p className="text-[11px] text-[#FF5A00] mt-1.5 font-mono">{vinWarning}</p>}
                    </div>

                    <button
                      type="button"
                      onClick={() => setNoVinHandy(!noVinHandy)}
                      className={`w-full p-3 border text-left text-xs flex items-center justify-between ${
                        noVinHandy
                          ? 'border-[#FF5A00] bg-[#FFF7ED] text-[#181A1F] font-semibold'
                          : 'border-[#E5E7EB] bg-[#F8F9FA] text-zinc-600 hover:border-[#181A1F]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Camera className="w-4 h-4 text-[#FF5A00] shrink-0" />
                        <span>Nu am seria la îndemână — trimit poză cu talonul pe WhatsApp</span>
                      </span>
                      <span
                        className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
                          noVinHandy ? 'border-[#FF5A00] bg-[#FF5A00] text-white' : 'border-zinc-400'
                        }`}
                      >
                        {noVinHandy && <Check className="w-3 h-3" />}
                      </span>
                    </button>

                    <div>
                      <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-1.5">
                        Marcă / Model / An / Motorizare
                      </label>
                      <input
                        type="text"
                        value={carDetails}
                        onChange={(e) => setCarDetails(e.target.value)}
                        placeholder="Ex: VW Passat B8 • 2019 • 2.0 TDI"
                        className="w-full bg-[#F8F9FA] border border-[#181A1F]/30 focus:border-[#FF5A00] px-4 py-3 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* PAS 2 */}
                  <div className="lg:col-span-4 p-6 sm:p-8 space-y-5">
                    <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00] block">
                      PASUL 02 // PIESELE DORITE
                    </span>

                    <div className="flex flex-wrap gap-1.5">
                      {quickPartChips.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => handleAddQuickChip(chip)}
                          className="px-2.5 py-1.5 bg-[#F4F5F7] border border-[#E5E7EB] hover:border-[#FF5A00] text-[11px] text-[#181A1F]"
                        >
                          + {chip}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-1.5">
                        Ce piese cauți? *
                      </label>
                      <textarea
                        rows={4}
                        value={partsRequested}
                        onChange={(e) => setPartsRequested(e.target.value)}
                        placeholder="Ex: kit distribuție, plăcuțe frână față, filtre revizie..."
                        className="w-full bg-[#F8F9FA] border border-[#181A1F]/30 focus:border-[#FF5A00] px-4 py-3 text-sm focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-1.5">
                        Preferință ofertă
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
                            className={`px-3 py-2 text-left text-xs font-semibold border ${
                              qualityTier === tier
                                ? 'border-[#FF5A00] bg-[#FFF7ED] text-[#181A1F]'
                                : 'border-[#E5E7EB] bg-[#F8F9FA] text-zinc-600'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* PAS 3 */}
                  <div className="lg:col-span-3 p-6 sm:p-8 bg-[#F8F9FA] flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00] block">
                        PASUL 03 // CONTACT
                      </span>

                      <div>
                        <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-1.5">
                          Numele tău
                        </label>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Ex: Andrei Popescu"
                          className="w-full bg-white border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-chakra font-bold uppercase tracking-wider mb-1.5">
                          Telefon *
                        </label>
                        <input
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="07XX XXX XXX"
                          className="w-full bg-white border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-2.5 text-sm focus:outline-none"
                        />
                      </div>

                      {formError && (
                        <div className="p-3 bg-red-50 border-l-4 border-[#FF5A00] text-xs text-red-900">
                          {formError}
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <button
                        type="submit"
                        className="w-full py-4 px-5 bg-[#FF5A00] hover:bg-[#181A1F] text-white font-chakra font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                      >
                        <span>Trimite cererea</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={handleOpenWhatsApp}
                        className="w-full py-3.5 px-5 bg-white border-2 border-[#181A1F] hover:border-[#FF5A00] hover:text-[#FF5A00] text-[#181A1F] font-chakra font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2"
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

        {/* CE ACOPERIM — 6 CATEGORII pe fundal auto estompat */}
        <section className="relative border-b border-[#E5E7EB]">
          <SectionBg
            src={SECTION_BACKGROUNDS.piesaCategories}
            opacity="opacity-[0.09]"
            blur="blur-[3px]"
            overlay="bg-[#F4F5F7]/85"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
            <span className="font-mono text-xs tracking-[0.2em] text-[#FF5A00] uppercase block mb-2">
              ACOPERIRE MULTI-MARCĂ // TURISME & UTILITARE
            </span>
            <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-[#181A1F] mb-10">
              Ce acoperim prin rețeaua de furnizori
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  idx: '01',
                  title: 'Sisteme de Frânare',
                  desc: 'Plăcuțe, discuri, etriere, senzori și lichid de frână identificate exact după codul PR.'
                },
                {
                  idx: '02',
                  title: 'Distribuție & Motor',
                  desc: 'Kituri distribuție curea/lanț, pompe de apă, kituri ambreiaj, volante și curele accesorii.'
                },
                {
                  idx: '03',
                  title: 'Suspensie & Direcție',
                  desc: 'Amortizoare, arcuri, flanșe, brațe, pivoți, capete de bară și bielete antiruliu.'
                },
                {
                  idx: '04',
                  title: 'Filtre & Uleiuri',
                  desc: 'Pachete complete de revizie și uleiuri conforme normelor producătorului auto.'
                },
                {
                  idx: '05',
                  title: 'Elemente Caroserie',
                  desc: 'Bare, aripi, capote, grile, faruri, stopuri, oglinzi și scuturi motor.'
                },
                {
                  idx: '06',
                  title: 'Baterii & Electrice',
                  desc: 'Acumulatori AGM/EFB, alternatoare, electromotoare, bujii, senzori și radiatoare.'
                }
              ].map((cat) => (
                <div
                  key={cat.idx}
                  className="border border-[#E5E7EB] bg-white/95 backdrop-blur-sm p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-[#FF5A00] font-bold">
                        {cat.idx} // SISTEM
                      </span>
                      <Wrench className="w-4 h-4 text-zinc-400" />
                    </div>
                    <h3 className="font-chakra font-bold text-xl text-[#181A1F] mb-2">{cat.title}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{cat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DE CE SĂ COMANZI PRIN NOI */}
        <section className="relative border-b border-[#E5E7EB]">
          <SectionBg
            src={SECTION_BACKGROUNDS.piesaWhy}
            opacity="opacity-[0.12]"
            blur="blur-[2px]"
            overlay="bg-white/88"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="mb-5">
                <TheoPiesaLogo size="md" showSubtitle={true} />
              </div>
              <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-[#181A1F] mb-4">
                De ce să comanzi prin noi
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Eliminăm complet riscul de a comanda o piesă incompatibilă. Verificăm fiecare reper
                după seria de șasiu (VIN) în cataloagele originale și îți oferim variante clare de buget.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Verificare 100% după VIN',
                  desc: 'Confirmăm potrivirea exactă pe mașina ta înainte să lansăm comanda.'
                },
                {
                  icon: Truck,
                  title: 'Acces la stocuri multiple',
                  desc: 'Căutăm simultan la marii furnizori pentru cel mai bun preț și termen.'
                }
              ].map((b, i) => (
                <div key={i} className="border border-[#181A1F] bg-white/95 backdrop-blur-sm p-6">
                  <b.icon className="w-6 h-6 text-[#FF5A00] mb-4" />
                  <h3 className="font-chakra font-bold text-lg text-[#181A1F] mb-2">{b.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer TheoPiesa */}
      <footer className="bg-[#181A1F] text-white py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="font-chakra font-bold text-2xl">
              <span className="text-white">Theo</span>
              <span className="text-[#FF5A00]">Piesa</span>
            </div>
            <p className="text-xs text-zinc-400 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FF5A00]" />
              {cfg.locatie}
            </p>
            <p className="text-xs text-zinc-400 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#FF5A00]" />
              {cfg.program}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={cfg.phoneHref}
              className="font-chakra font-bold text-lg text-white hover:text-[#FF5A00] flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#FF5A00]" />
              {cfg.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => onSwitchSite('construct')}
              className="px-4 py-2.5 border border-[#2E323B] hover:border-[#FF5A00] text-xs font-chakra font-bold uppercase tracking-wider text-zinc-300 hover:text-white inline-flex items-center gap-2"
            >
              <Building2 className="w-3.5 h-3.5 text-[#FF5A00]" />
              <span>Mergi la TheoConstruct</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

/**
 * ============================================================================
 * 9. ROOT APP — SEPARARE COMPLETĂ (`/construct` vs `/piesa`)
 * ============================================================================
 */
const getRouteFromUrl = () => {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.includes('piesa') || hash.includes('piesa')) return 'piesa';
  return 'construct';
};

export default function App() {
  const [activeSite, setActiveSite] = useState(getRouteFromUrl);

  useEffect(() => {
    const syncRoute = () => setActiveSite(getRouteFromUrl());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleSwitchSite = (target) => {
    setActiveSite(target);
    const newPath = target === 'piesa' ? '/piesa' : '/';
    window.history.pushState({}, '', newPath);
    window.scrollTo(0, 0);
  };

  return (
    <div className="font-jakarta antialiased selection:bg-[#FF5A00] selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        .font-chakra { font-family: 'Chakra Petch', sans-serif; }
        .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>

      {activeSite === 'piesa' ? (
        <PiesaSite onSwitchSite={handleSwitchSite} />
      ) : (
        <ConstructSite onSwitchSite={handleSwitchSite} />
      )}
    </div>
  );
}
