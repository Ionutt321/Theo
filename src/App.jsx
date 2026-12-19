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
 * FUNDALURI FOTOGRAFICE PE SECȚIUNI (Blurate & Estompate)
 * ============================================================================
 * Poți înlocui oricând link-urile de mai jos cu pozele tale proprii puse în
 * folderul `public/images/` din proiectul GitHub, de exemplu:
 *   hero: '/images/coperta.jpg',
 *   catalogBanner: '/images/polistiren.jpg',
 *   steps: '/images/adezivi.jpg',
 *   (sau '/images/mortare.jpg')
 */
const SECTION_BACKGROUNDS = {
  construct: {
    // Șantier & arhitectură modernă (poți schimba în '/images/coperta.jpg')
    hero: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80',
    // Depozit & materiale de construcții (poți schimba în '/images/polistiren.jpg')
    catalogBanner: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80',
    // Fațadă & logistică șantier (poți schimba în '/images/adezivi.jpg' sau '/images/mortare.jpg')
    steps: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80'
  },
  piesa: {
    // Service auto modern luminos (poți schimba cu o poză locală din '/images/...')
    hero: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1600&q=80',
    // Componente auto de precizie — frânare & suspensie
    categories: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1600&q=80',
    // Logistică & piese auto
    benefits: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=1600&q=80'
  }
};

/**
 * Strat reutilizabil pentru fundal fotografic blurat + gradient curat (ZERO animații)
 */
const BlurredSectionBg = ({
  imageUrl,
  opacityClass = 'opacity-[0.18]',
  blurClass = 'blur-[3px]',
  overlayClass = 'bg-gradient-to-r from-white via-white/90 to-white/65',
  showGrid = false
}) => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <div
      className={`absolute -inset-2 bg-cover bg-center ${blurClass} ${opacityClass}`}
      style={{ backgroundImage: `url('${imageUrl}')` }}
    />
    <div className={`absolute inset-0 ${overlayClass}`} />
    {showGrid && (
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(24,26,31,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,26,31,0.05) 1px, transparent 1px)',
          backgroundSize: '44px 44px'
        }}
      />
    )}
  </div>
);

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
 * SITE INDEPENDENT 1: THEOCONSTRUCT (`/` și `/construct`) — TEMĂ LIGHT STRATIFICATĂ
 * ============================================================================
 */
const ConstructSite = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('Toate');
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [quoteItems, setQuoteItems] = useState([]);

  const cfg = BRAND_CONFIG.construct;
  const bgs = SECTION_BACKGROUNDS.construct;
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
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <a href="#top" className="focus:outline-none">
            <TheoConstructLogo size="sm" darkBg={false} />
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate('piesa')}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider border border-[#E5E7EB] bg-[#F4F5F7] text-[#181A1F] hover:border-[#181A1F]"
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
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-chakra font-bold tracking-wider border border-[#E5E7EB] bg-[#F4F5F7] text-[#181A1F] hover:border-[#181A1F]"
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
        {/* 1. HERO SECTION — Fundal șantier blurat ce se pierde în alb */}
        <section className="relative border-b border-[#E5E7EB] overflow-hidden bg-white">
          <BlurredSectionBg
            imageUrl={bgs.hero}
            opacityClass="opacity-[0.22]"
            blurClass="blur-[3px]"
            overlayClass="bg-gradient-to-r from-white via-white/90 to-white/55"
            showGrid={true}
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm border border-[#E5E7EB] font-mono text-xs text-[#181A1F] mb-6">
                <span className="w-2 h-2 bg-[#FF5A00]" />
                TERMOIZOLAȚII • ADEZIVI • MORTARE USCATE • ACCESORII
              </div>

              <h1 className="font-chakra font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#181A1F] mb-6">
                Materiale de construcții și sisteme de izolații pentru{' '}
                <span className="text-[#FF5A00]">proiecte durabile.</span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-700 max-w-2xl leading-relaxed mb-8">
                Ofertare directă pe bază de listă sau proiect, produse certificate conform standardelor
                europene și livrare organizată direct la adresa șantierului.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setQuoteDrawerOpen(true)}
                  className="px-7 py-4 bg-[#FF5A00] hover:bg-[#181A1F] text-white font-chakra font-bold uppercase tracking-wider text-sm inline-flex items-center gap-3"
                >
                  <span>Cere ofertă</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 bg-white/90 backdrop-blur-sm border border-[#181A1F] hover:bg-[#F4F5F7] text-[#181A1F] font-chakra font-bold uppercase tracking-wider text-sm inline-flex items-center gap-2.5"
                >
                  <MessageSquare className="w-4 h-4 text-[#FF5A00]" />
                  <span>Scrie pe WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="border-2 border-[#181A1F] bg-white/90 backdrop-blur-md p-6 sm:p-8 relative shadow-sm">
                <div className="absolute -top-3 right-6 bg-[#FF5A00] text-white font-mono text-[10px] px-2.5 py-0.5 uppercase tracking-widest">
                  OFERTARE DIRECTĂ
                </div>
                <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
                  <TheoConstructLogo size="md" darkBg={false} showSubtitle={true} />
                </div>
                <ul className="space-y-3.5 text-sm text-[#181A1F]">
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

        {/* 2. CATALOG PRODUSE STANDARD — Bandă header cu fundal depozit/materiale blurat */}
        <section className="bg-white">
          <div className="relative border-b border-[#E5E7EB] overflow-hidden bg-[#F4F5F7]">
            <BlurredSectionBg
              imageUrl={bgs.catalogBanner}
              opacityClass="opacity-[0.18]"
              blurClass="blur-[3px]"
              overlayClass="bg-gradient-to-r from-[#F4F5F7]/95 via-[#F4F5F7]/85 to-white/75"
              showGrid={true}
            />
            <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
                  GAMĂ PRODUSE STANDARD // THEOCONSTRUCT
                </span>
                <h2 className="font-chakra font-bold text-3xl sm:text-4xl tracking-tight text-[#181A1F]">
                  Materiale disponibile la ofertare
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5 border border-[#181A1F]/15 p-1 bg-white/90 backdrop-blur-md">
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
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E5E7EB]">
              {filteredProducts.map((product) => {
                const isInList = quoteItems.some((item) => item.id === product.id);
                return (
                  <article
                    key={product.id}
                    className="border-r border-b border-[#E5E7EB] bg-white hover:bg-[#F4F5F7] flex flex-col justify-between p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono mb-4">
                        <span className="text-[#FF5A00] font-bold">{product.code}</span>
                        <span className="px-2 py-0.5 bg-[#F4F5F7] border border-[#E5E7EB] text-zinc-600">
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
          </div>
        </section>

        {/* 3. CUM LUCRĂM — 3 carduri frosted-white peste fundal fațadă & șantier blurat */}
        <section className="relative border-t border-[#E5E7EB] py-20 overflow-hidden bg-[#F4F5F7]">
          <BlurredSectionBg
            imageUrl={bgs.steps}
            opacityClass="opacity-[0.20]"
            blurClass="blur-[3px]"
            overlayClass="bg-gradient-to-b from-white/85 via-[#F4F5F7]/85 to-white/90"
            showGrid={false}
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8">
            <div className="mb-12">
              <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
                FLUX DE LUCRU // SIMPLU ȘI DIRECT
              </span>
              <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-[#181A1F]">
                Cum lucrăm în 3 pași
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                <div
                  key={item.step}
                  className="p-8 sm:p-10 bg-white/92 backdrop-blur-sm border border-[#181A1F]/15 border-t-4 border-t-[#FF5A00]"
                >
                  <div className="font-chakra font-bold text-4xl text-[#FF5A00] mb-5">{item.step} //</div>
                  <h3 className="font-chakra font-bold text-xl mb-3 text-[#181A1F]">{item.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer luminos exclusiv TheoConstruct */}
      <footer className="bg-[#F4F5F7] text-[#181A1F] border-t border-[#E5E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6 space-y-4">
            <TheoConstructLogo size="sm" darkBg={false} showSubtitle={true} />
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md">
              Materiale de construcții, sisteme complete de termoizolații, adezivi, mortare uscate și
              accesorii livrate direct la șantier.
            </p>
          </div>

          <div className="md:col-span-6 space-y-3">
            <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest block mb-3">
              CONTACT & OFERTARE THEOCONSTRUCT
            </span>
            <div className="space-y-2.5 text-sm text-zinc-700">
              <a
                href={cfg.phoneHref}
                className="flex items-center gap-2.5 font-chakra font-bold text-lg text-[#181A1F] hover:text-[#FF5A00]"
              >
                <Phone className="w-4 h-4 text-[#FF5A00]" />
                {cfg.phoneDisplay}
              </a>
              <div className="flex items-start gap-2.5 text-xs text-zinc-600">
                <Clock className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                <span>{cfg.program}</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-zinc-600">
                <MapPin className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                <span>{cfg.locatie}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 border-t border-[#E5E7EB] text-xs text-zinc-500 font-mono">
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
 * SITE INDEPENDENT 2: THEOPIESA (`/piesa`) — BRIGHT LIGHT AUTOMOTIVE LAB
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
  const bgs = SECTION_BACKGROUNDS.piesa;

  const quickPartChips = [
    'Pachet Revizie',
    'Plăcuțe & Discuri Frână',
    'Kit Distribuție',
    'Kit Ambreiaj',
    'Amortizoare',
    'Brațe / Bucșe',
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
    <div className="min-h-screen flex flex-col bg-white text-[#181A1F] font-jakarta">
      {/* Header luminos propriu TheoPiesa */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <a href="#top" className="focus:outline-none">
            <TheoPiesaLogo size="sm" darkBg={false} />
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate('construct')}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2.5 text-xs font-chakra font-bold uppercase tracking-wider border border-[#E5E7EB] bg-[#F4F5F7] text-[#181A1F] hover:border-[#181A1F]"
              title="Mergi la TheoConstruct"
            >
              <Building2 className="w-3.5 h-3.5 text-[#FF5A00]" />
              <span>TheoConstruct →</span>
            </button>

            <a
              href={cfg.phoneHref}
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-chakra font-bold tracking-wider border border-[#E5E7EB] bg-[#F4F5F7] text-[#181A1F] hover:border-[#181A1F]"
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
        {/* 1. HERO + CONSOLA INTERACTIVĂ DE IDENTIFICARE VIN (Luminos, cu fundal service blurat) */}
        <section className="relative border-b border-[#E5E7EB] overflow-hidden bg-white">
          <BlurredSectionBg
            imageUrl={bgs.hero}
            opacityClass="opacity-[0.18]"
            blurClass="blur-[3px]"
            overlayClass="bg-gradient-to-b from-white/90 via-white/82 to-[#F4F5F7]/92"
            showGrid={true}
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm border border-[#E5E7EB] font-mono text-xs text-[#181A1F] mb-5">
                  <span className="w-2 h-2 bg-[#FF5A00]" />
                  IDENTIFICARE OEM & AFTERMARKET DUPĂ SERIE ȘASIU (VIN)
                </div>
                <h1 className="font-chakra font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#181A1F]">
                  Orice piesă auto, identificată exact după{' '}
                  <span className="text-[#FF5A00]">seria de șasiu</span>
                </h1>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  Lucrăm direct cu stocurile marilor furnizori și verificăm fiecare reper în catalogul
                  original al producătorului pentru compatibilitate 100%.
                </p>
              </div>
            </div>

            {/* Consolă Alb Pur Elevată */}
            <div className="border-2 border-[#181A1F] bg-white/95 backdrop-blur-md shadow-sm">
              <div className="px-6 py-4 bg-[#F4F5F7] border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 bg-[#FF5A00]" />
                  <span className="font-mono text-xs tracking-[0.2em] text-[#181A1F] font-bold uppercase">
                    CONSOLĂ IDENTIFICARE PIESĂ // VERIFICARE VIN
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-[#FF5A00]">RĂSPUNS RAPID</span>
              </div>

              {formSubmitted ? (
                <div className="p-8 sm:p-12 max-w-2xl mx-auto text-center">
                  <div className="w-14 h-14 bg-[#FF5A00] text-white flex items-center justify-center mx-auto mb-5">
                    <Check className="w-7 h-7" />
                  </div>
                  <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest block mb-2">
                    CERERE PRELUATĂ
                  </span>
                  <h2 className="font-chakra font-bold text-3xl text-[#181A1F] mb-3">
                    Identificăm piesele în catalogul OE
                  </h2>
                  <p className="text-zinc-600 text-sm sm:text-base mb-6">
                    Verificăm reperele pentru{' '}
                    <strong className="text-[#181A1F]">{vin || carDetails || 'mașina ta'}</strong> și revenim cu
                    variantele de preț și disponibilitate la{' '}
                    <strong className="text-[#181A1F]">{clientPhone}</strong>.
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
                      className="px-6 py-4 border border-[#181A1F] hover:bg-[#F4F5F7] text-[#181A1F] font-chakra font-bold uppercase tracking-wider text-sm"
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
                  {/* Pasul 1: Vehicul & VIN */}
                  <div className="lg:col-span-5 p-6 sm:p-8 space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00]">
                        PASUL 01 // DATE VEHICUL
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowVinHelp(!showVinHelp)}
                        className="text-xs font-mono text-zinc-600 hover:text-[#181A1F] inline-flex items-center gap-1 underline"
                      >
                        <Info className="w-3.5 h-3.5 text-[#FF5A00]" />
                        Unde găsesc VIN-ul?
                      </button>
                    </div>

                    {showVinHelp && (
                      <div className="p-3.5 bg-[#F4F5F7] border border-[#E5E7EB] text-xs text-zinc-700 leading-relaxed">
                        Seria de șasiu (VIN) are <strong>17 caractere</strong> și se găsește în{' '}
                        <strong className="text-[#FF5A00]">Talon la rubrica (E)</strong>, în cartea mașinii sau în
                        colțul stânga-jos al parbrizului.
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F]">
                          Serie Șasiu (VIN - 17 caractere)
                        </label>
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 ${
                            isVinComplete
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                              : vin.length > 0
                              ? 'bg-[#FFF7ED] text-[#FF5A00] border border-[#FF5A00]/30'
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
                          className={`w-full bg-white border px-4 py-3.5 font-mono text-base tracking-[0.14em] uppercase focus:outline-none ${
                            noVinHandy
                              ? 'opacity-45 bg-[#F4F5F7] border-[#E5E7EB] cursor-not-allowed'
                              : isVinComplete
                              ? 'border-emerald-600 text-[#181A1F]'
                              : 'border-[#181A1F]/30 focus:border-[#FF5A00] text-[#181A1F]'
                          }`}
                        />
                        {isVinComplete && !noVinHandy && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 absolute right-3.5 top-1/2 -translate-y-1/2" />
                        )}
                      </div>

                      {/* Bară statică de progres */}
                      <div className="w-full h-1.5 bg-[#E5E7EB] mt-2 overflow-hidden">
                        <div
                          className={`h-full ${isVinComplete ? 'bg-emerald-600' : 'bg-[#FF5A00]'}`}
                          style={{ width: `${noVinHandy ? 100 : vinProgressPercent}%` }}
                        />
                      </div>

                      {vinWarning && (
                        <p className="text-[11px] text-[#FF5A00] mt-2 font-mono font-semibold">{vinWarning}</p>
                      )}
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => setNoVinHandy(!noVinHandy)}
                        className={`w-full p-3 border text-left text-xs flex items-center justify-between ${
                          noVinHandy
                            ? 'border-[#FF5A00] bg-[#FFF7ED] text-[#181A1F] font-semibold'
                            : 'border-[#E5E7EB] bg-[#F4F5F7] text-zinc-700 hover:border-[#181A1F]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Camera className="w-4 h-4 text-[#FF5A00] shrink-0" />
                          <span>Nu am seria la îndemână — trimit poză cu talonul pe WhatsApp</span>
                        </span>
                        <span
                          className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
                            noVinHandy ? 'border-[#FF5A00] bg-[#FF5A00] text-white' : 'border-zinc-400 bg-white'
                          }`}
                        >
                          {noVinHandy && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-2">
                        Marcă / Model / An / Motorizare
                      </label>
                      <input
                        type="text"
                        value={carDetails}
                        onChange={(e) => setCarDetails(e.target.value)}
                        placeholder="Ex: VW Passat B8 • 2019 • 2.0 TDI 150 CP"
                        className="w-full bg-white border border-[#181A1F]/30 focus:border-[#FF5A00] px-4 py-3 text-sm text-[#181A1F] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Pasul 2: Piese dorite & Preferință ofertare */}
                  <div className="lg:col-span-4 p-6 sm:p-8 space-y-6">
                    <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00] block">
                      PASUL 02 // PIESELE DORITE
                    </span>

                    <div>
                      <span className="text-[11px] font-mono text-zinc-500 block mb-2">
                        SELECȚIE RAPIDĂ (1-CLICK):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {quickPartChips.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => handleAddQuickChip(chip)}
                            className="px-2.5 py-1.5 bg-[#F4F5F7] border border-[#E5E7EB] hover:border-[#FF5A00] text-[11px] font-medium text-[#181A1F]"
                          >
                            + {chip}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-2">
                        Descrie piesele necesare *
                      </label>
                      <textarea
                        rows={4}
                        value={partsRequested}
                        onChange={(e) => setPartsRequested(e.target.value)}
                        placeholder="Ex: Kit distribuție, plăcuțe frână față, filtre revizie..."
                        className="w-full bg-white border border-[#181A1F]/30 focus:border-[#FF5A00] px-4 py-3 text-sm text-[#181A1F] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-2">
                        Preferință Ofertare
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          'Optim Calitate/Preț',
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
                                : 'border-[#E5E7EB] bg-[#F4F5F7] text-zinc-600 hover:text-[#181A1F]'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pasul 3: Contact */}
                  <div className="lg:col-span-3 p-6 sm:p-8 bg-[#F4F5F7]/70 flex flex-col justify-between space-y-6">
                    <div className="space-y-5">
                      <span className="font-chakra font-bold text-sm uppercase tracking-wider text-[#FF5A00] block">
                        PASUL 03 // CONTACT
                      </span>

                      <div>
                        <label className="block text-xs font-chakra font-bold uppercase tracking-wider text-[#181A1F] mb-1.5">
                          Nume
                        </label>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Numele tău"
                          className="w-full bg-white border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-3 text-sm text-[#181A1F] focus:outline-none"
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
                          className="w-full bg-white border border-[#181A1F]/30 focus:border-[#FF5A00] px-3.5 py-3 text-sm text-[#181A1F] focus:outline-none"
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

        {/* 2. CE ACOPERIM — 6 carduri albe peste fundal piese auto blurat */}
        <section className="relative border-b border-[#E5E7EB] py-20 overflow-hidden bg-[#F4F5F7]">
          <BlurredSectionBg
            imageUrl={bgs.categories}
            opacityClass="opacity-[0.18]"
            blurClass="blur-[3px]"
            overlayClass="bg-[#F4F5F7]/88"
            showGrid={false}
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8">
            <div className="mb-12">
              <span className="font-mono text-xs tracking-[0.22em] text-[#FF5A00] uppercase block mb-2">
                ACOPERIRE MULTI-MARCĂ // TURISME & UTILITARE
              </span>
              <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-[#181A1F]">
                Ce acoperim prin rețeaua de furnizori
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  idx: '01',
                  title: 'Sisteme de Frânare',
                  brands: 'ATE • Brembo • Textar • TRW • Zimmermann',
                  desc: 'Plăcuțe și discuri de frână identificate după codul PR, etriere, senzori și lichid de frână.'
                },
                {
                  idx: '02',
                  title: 'Distribuție, Motor & Transmisie',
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
                  title: 'Filtre & Uleiuri OE',
                  brands: 'Mann-Filter • Mahle • Hengst • Motul • Castrol • OE',
                  desc: 'Pachete complete de revizie cu filtre și uleiuri conform normei exacte a producătorului.'
                },
                {
                  idx: '05',
                  title: 'Elemente Caroserie & Iluminat',
                  brands: 'Hella • Valeo • Marelli • Prasco • OE',
                  desc: 'Bare, aripi, capote, grile, faruri LED/Xenon/Halogen, stopuri, oglinzi și scuturi motor.'
                },
                {
                  idx: '06',
                  title: 'Baterii, Răcire & Electrice',
                  brands: 'Varta • Bosch • Banner • Nissens • Valeo',
                  desc: 'Acumulatori AGM/EFB, alternatoare, electromotoare, senzori, bujii, radiatoare și AC.'
                }
              ].map((cat) => (
                <div
                  key={cat.idx}
                  className="border border-[#181A1F]/15 bg-white/92 backdrop-blur-sm p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs text-[#FF5A00] font-bold">{cat.idx} // SISTEM</span>
                      <Wrench className="w-4 h-4 text-zinc-400" />
                    </div>
                    <h3 className="font-chakra font-bold text-xl text-[#181A1F] mb-2.5">{cat.title}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed mb-6">{cat.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-[#E5E7EB] font-mono text-[11px] text-[#181A1F] font-semibold">
                    {cat.brands}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. DE CE SĂ COMANZI PRIN NOI — Alb curat cu textură logistică blurată în fundal */}
        <section className="relative py-20 overflow-hidden bg-white">
          <BlurredSectionBg
            imageUrl={bgs.benefits}
            opacityClass="opacity-[0.14]"
            blurClass="blur-[4px]"
            overlayClass="bg-gradient-to-r from-white via-white/92 to-white/80"
            showGrid={true}
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="mb-6">
                  <TheoPiesaLogo size="md" darkBg={false} showSubtitle={true} />
                </div>
                <h2 className="font-chakra font-bold text-3xl sm:text-4xl text-[#181A1F] mb-4">
                  De ce să comanzi prin TheoPiesa
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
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
                    title: '2–3 Variante Clare de Buget',
                    desc: 'Îți prezentăm transparent opțiunile Original (OE), Premium și Optim calitate/preț.'
                  },
                  {
                    title: 'Suport Rapid & Flote B2B',
                    desc: 'Facturare rapidă pentru persoane juridice, flote și service-uri, cu contact direct.'
                  }
                ].map((benefit, i) => (
                  <div
                    key={i}
                    className="border border-[#181A1F]/15 bg-white/90 backdrop-blur-md p-6"
                  >
                    <div className="w-8 h-8 bg-[#FFF7ED] border border-[#FF5A00]/40 text-[#FF5A00] font-mono text-xs font-bold flex items-center justify-center mb-4">
                      0{i + 1}
                    </div>
                    <h3 className="font-chakra font-bold text-lg text-[#181A1F] mb-2">{benefit.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer luminos exclusiv TheoPiesa */}
      <footer className="bg-[#F4F5F7] text-[#181A1F] border-t border-[#E5E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6 space-y-4">
            <TheoPiesaLogo size="sm" darkBg={false} showSubtitle={true} />
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md">
              Piese auto OEM și Aftermarket identificate exact după seria de șasiu (VIN), pentru
              turisme, utilitare și flote.
            </p>
          </div>

          <div className="md:col-span-6 space-y-3">
            <span className="font-mono text-xs text-[#FF5A00] uppercase tracking-widest block mb-3">
              CONTACT & OFERTARE THEOPIESA
            </span>
            <div className="space-y-2.5 text-sm text-zinc-700">
              <a
                href={cfg.phoneHref}
                className="flex items-center gap-2.5 font-chakra font-bold text-lg text-[#181A1F] hover:text-[#FF5A00]"
              >
                <Phone className="w-4 h-4 text-[#FF5A00]" />
                {cfg.phoneDisplay}
              </a>
              <div className="flex items-start gap-2.5 text-xs text-zinc-600">
                <Clock className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                <span>{cfg.program}</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-zinc-600">
                <MapPin className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                <span>{cfg.locatie}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 border-t border-[#E5E7EB] text-xs text-zinc-500 font-mono">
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
