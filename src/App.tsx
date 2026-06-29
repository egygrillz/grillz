import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings, BookOpen, Calculator, ChevronRight, ChevronLeft,
  Diamond, Gem, Shield, HelpCircle, User, Phone,
  Sparkles, PenTool, Layers, Clock,
  RotateCcw, Check, AlertTriangle, Heart,
  Menu, X, Home
} from 'lucide-react';
import { useStore } from '@/store';
import { calculatePrice, formatPrice } from '@/lib/calculator';
import { canHaveStones, canHaveAnodization, MATERIALS, GOLD_KARATS, DESIGN_LEVELS, ARCH_OPTIONS, GRILL_TYPES, DIAMOND_TYPES, STONE_PLACEMENTS, ENAMEL_OPTIONS, ENGRAVING_OPTIONS, PLATING_OPTIONS, ANODIZATION_OPTIONS, TIMELINE_OPTIONS, MOLD_OPTIONS, DIAMOND_COLOR_SCALE, DIAMOND_CLARITY_SCALE, DIAMOND_SHAPES, GEMSTONE_CATEGORIES, CONSULTATION_STAGES, GOLDEN_RULES, OBJECTION_HANDLING, CLOSING_CHECKLIST, CARE_INSTRUCTIONS } from '@/data/consultationData';
import StoneVoid from '@/components/StoneVoid';
import './App.css';

const tabs = [
  { id: 'configurator', label: 'Configurator', icon: Settings },
  { id: 'reference', label: 'Reference', icon: BookOpen },
  { id: 'consultation', label: 'Consultation', icon: HelpCircle },
];

const refSubTabs = [
  { id: 'materials', label: 'Materials', icon: Layers },
  { id: 'diamonds', label: 'Diamonds', icon: Diamond },
  { id: 'gemstones', label: 'Gemstones', icon: Gem },
  { id: 'settings', label: 'Settings', icon: Shield },
];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const store = useStore();
  const activeTab = store.activeTab;
  const setActiveTab = store.setActiveTab;
  const [refTab, setRefTab] = useState('materials');

  const price = calculatePrice({
    material: store.material,
    goldKarat: store.goldKarat,
    teethCount: store.teethCount,
    arch: store.arch,
    grillType: store.grillType,
    designLevel: store.designLevel,
    diamondType: store.diamondType,
    stonePlacement: store.stonePlacement,
    accentStoneCount: store.accentStoneCount,
    enamelLevel: store.enamelLevel,
    engravingSize: store.engravingSize,
    plating: store.plating,
    anodization: store.anodization,
    timeline: store.timeline,
    moldType: store.moldType,
    goldPricePerGram: store.goldPricePerGram,
    silverPricePerGram: store.silverPricePerGram,
    usdToEgp: store.usdToEgp,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDismissWelcome = useCallback(() => {
    setShowWelcome(false);
  }, []);

  useEffect(() => {
    if (showWelcome) {
      const handleWheel = () => handleDismissWelcome();
      const handleTouch = () => handleDismissWelcome();
      window.addEventListener('wheel', handleWheel, { once: true });
      window.addEventListener('touchstart', handleTouch, { once: true });
      return () => {
        window.removeEventListener('wheel', handleWheel);
        window.removeEventListener('touchstart', handleTouch);
      };
    }
  }, [showWelcome, handleDismissWelcome]);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <StoneVoid />

      {/* Welcome Overlay */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={handleDismissWelcome}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-7xl font-light tracking-[0.2em] text-white mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                AURUM
              </h1>
              <p className="text-xl text-white/60 font-light tracking-wide mb-2">
                Custom Grillz Configurator
              </p>
              <div className="w-16 h-px bg-white/30 mx-auto my-6" />
              <p className="text-sm text-white/40 tracking-widest uppercase animate-pulse">
                Scroll to Begin
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Bar */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/10' : ''}`}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-light tracking-[0.15em] text-white/80">AURUM</h1>
          <div className="w-9" />
        </div>

        {/* Tab Pills */}
        <div className="flex justify-center gap-2 pb-3 px-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-white text-black'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </motion.header>

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-[#121212] border-r border-white/10 z-50 overflow-y-auto"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <h2 className="text-lg font-light tracking-[0.15em]">AURUM</h2>
                <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-full hover:bg-white/10">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Client Info */}
              <div className="p-4 space-y-3 border-b border-white/10">
                <h3 className="text-xs font-medium tracking-widest uppercase text-white/40">Client Info</h3>
                <div className="space-y-2">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="text"
                      placeholder="Client Name"
                      value={store.clientName}
                      onChange={(e) => store.setClientName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={store.clientPhone}
                      onChange={(e) => store.setClientPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Daily Rates */}
              <div className="p-4 space-y-3 border-b border-white/10">
                <h3 className="text-xs font-medium tracking-widest uppercase text-white/40">Daily Rates</h3>
                <div className="space-y-2">
                  <div>
                    <label className="text-xs text-white/40 mb-1 block">Gold (EGP/g)</label>
                    <input
                      type="number"
                      value={store.goldPricePerGram}
                      onChange={(e) => store.setGoldPrice(Number(e.target.value))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-[#FFD700] focus:outline-none focus:border-[#FFD700]/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 mb-1 block">Silver (EGP/g)</label>
                    <input
                      type="number"
                      value={store.silverPricePerGram}
                      onChange={(e) => store.setSilverPrice(Number(e.target.value))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-[#C0C0C0] focus:outline-none focus:border-[#C0C0C0]/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 mb-1 block">USD to EGP</label>
                    <input
                      type="number"
                      value={store.usdToEgp}
                      onChange={(e) => store.setUsdToEgp(Number(e.target.value))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="p-4 space-y-2">
                <h3 className="text-xs font-medium tracking-widest uppercase text-white/40 mb-2">Actions</h3>
                <button
                  onClick={() => { store.reset(); setSidebarOpen(false); }}
                  className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-white/5 transition-colors text-left"
                >
                  <RotateCcw className="w-4 h-4 text-white/40" />
                  <span className="text-sm text-white/60">Reset Configurator</span>
                </button>
              </div>

              {/* Nav Links */}
              <div className="p-4 space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                      className={`flex items-center gap-3 w-full p-3 rounded-xl transition-colors text-left ${
                        activeTab === tab.id ? 'bg-white/10 text-white' : 'hover:bg-white/5 text-white/60'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10 pt-28 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'configurator' && (
              <motion.div
                key="configurator"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <ConfiguratorPanel />
              </motion.div>
            )}
            {activeTab === 'reference' && (
              <motion.div
                key="reference"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Ref sub-tabs */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                  {refSubTabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setRefTab(tab.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                          refTab === tab.id
                            ? 'bg-white/15 text-white border border-white/20'
                            : 'bg-white/5 text-white/50 border border-transparent hover:bg-white/10'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
                <ReferencePanel tab={refTab} />
              </motion.div>
            )}
            {activeTab === 'consultation' && (
              <motion.div
                key="consultation"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ConsultationPanel />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Price Footer */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, duration: 0.5, type: 'spring' }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-lg"
      >
        <div className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-full px-6 py-3 flex items-center justify-between gap-4 shadow-2xl">
          <div>
            <p className="text-[10px] font-medium tracking-widest uppercase text-white/40">Estimated Total</p>
            <p className="text-xl font-bold text-[#FFD700] tabular-nums" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatPrice(price.total)} <span className="text-sm font-normal text-white/60">EGP</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-white/40">{price.perTooth > 0 ? `${formatPrice(price.perTooth)} EGP / tooth` : ''}</p>
            <button
              onClick={() => setActiveTab('configurator')}
              className="mt-1 bg-white text-black px-5 py-2 rounded-full text-xs font-semibold hover:bg-white/90 transition-colors"
            >
              View Quote
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ==================== CONFIGURATOR PANEL ====================
function ConfiguratorPanel() {
  const store = useStore();
  const [expandedSection, setExpandedSection] = useState<string | null>('material');

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  const price = calculatePrice({
    material: store.material,
    goldKarat: store.goldKarat,
    teethCount: store.teethCount,
    arch: store.arch,
    grillType: store.grillType,
    designLevel: store.designLevel,
    diamondType: store.diamondType,
    stonePlacement: store.stonePlacement,
    accentStoneCount: store.accentStoneCount,
    enamelLevel: store.enamelLevel,
    engravingSize: store.engravingSize,
    plating: store.plating,
    anodization: store.anodization,
    timeline: store.timeline,
    moldType: store.moldType,
    goldPricePerGram: store.goldPricePerGram,
    silverPricePerGram: store.silverPricePerGram,
    usdToEgp: store.usdToEgp,
  });

  const sections = [
    { id: 'material', label: 'Material', icon: Layers },
    { id: 'design', label: 'Design & Arch', icon: PenTool },
    { id: 'stones', label: 'Stones', icon: Diamond },
    { id: 'addons', label: 'Add-ons', icon: Sparkles },
    { id: 'timeline', label: 'Timeline & Mold', icon: Clock },
    { id: 'quote', label: 'Price Breakdown', icon: Calculator },
  ];

  return (
    <div className="space-y-4">
      {sections.map((section) => {
        const Icon = section.icon;
        const isOpen = expandedSection === section.id;
        return (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-3xl overflow-hidden"
          >
            <button
              onClick={() => toggleSection(section.id)}
              className="flex items-center justify-between w-full p-5 text-left hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white/60" />
                </div>
                <div>
                  <h3 className="text-base font-medium text-white">{section.label}</h3>
                  <SectionSummary sectionId={section.id} />
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 text-white/40 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5">
                    {section.id === 'material' && <MaterialSelector />}
                    {section.id === 'design' && <DesignSelector />}
                    {section.id === 'stones' && <StoneSelector />}
                    {section.id === 'addons' && <AddonSelector />}
                    {section.id === 'timeline' && <TimelineSelector />}
                    {section.id === 'quote' && <QuoteBreakdown price={price} />}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

function SectionSummary({ sectionId }: { sectionId: string }) {
  const store = useStore();
  switch (sectionId) {
    case 'material':
      return (
        <p className="text-xs text-white/40">
          {store.material ? MATERIALS.find(m => m.id === store.material)?.name : 'Select a metal'}
          {store.material === 'gold' ? ` (${store.goldKarat.toUpperCase()})` : ''}
        </p>
      );
    case 'design':
      return (
        <p className="text-xs text-white/40">
          {store.teethCount} teeth · {store.arch} · Level {store.designLevel}
        </p>
      );
    case 'stones':
      return (
        <p className="text-xs text-white/40">
          {store.diamondType === 'none' ? 'No stones' : `${DIAMOND_TYPES.find(d => d.id === store.diamondType)?.name}`}
        </p>
      );
    case 'addons':
      return (
        <p className="text-xs text-white/40">
          {[
            store.enamelLevel !== 'none' && 'Enamel',
            store.engravingSize !== 'none' && 'Engraving',
            store.plating !== 'none' && 'Plating',
            store.anodization !== 'none' && 'Anodization',
          ].filter(Boolean).join(' · ') || 'No add-ons'}
        </p>
      );
    case 'timeline':
      return (
        <p className="text-xs text-white/40">
          {TIMELINE_OPTIONS.find(t => t.id === store.timeline)?.name} · {MOLD_OPTIONS.find(m => m.id === store.moldType)?.name}
        </p>
      );
    default:
      return null;
  }
}

// ==================== MATERIAL SELECTOR ====================
function MaterialSelector() {
  const store = useStore();
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {MATERIALS.map((mat) => (
          <button
            key={mat.id}
            onClick={() => store.setMaterial(mat.id)}
            className={`relative p-4 rounded-2xl border transition-all duration-300 text-left group ${
              store.material === mat.id
                ? 'border-white/30 bg-white/[0.08]'
                : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.05]'
            }`}
          >
            <div className="w-full aspect-square rounded-xl overflow-hidden mb-3 bg-black/40">
              <img
                src={mat.image}
                alt={mat.name}
                className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-sm font-medium text-white">{mat.name}</p>
            <p className="text-xs text-white/40">{mat.subtitle}</p>
            {mat.basePrice > 0 && (
              <p className="text-xs text-[#FFD700] mt-1">{mat.basePrice.toLocaleString()} EGP/tooth</p>
            )}
            {mat.id === 'silver' && (
              <p className="text-xs text-[#C0C0C0] mt-1">Daily rate</p>
            )}
            {mat.id === 'gold' && (
              <p className="text-xs text-[#FFD700] mt-1">Daily rate</p>
            )}
          </button>
        ))}
      </div>

      {/* Gold Karat Selector */}
      <AnimatePresence>
        {store.material === 'gold' && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Select Karat</p>
            <div className="flex gap-2 flex-wrap">
              {GOLD_KARATS.map((k) => (
                <button
                  key={k.id}
                  onClick={() => store.setGoldKarat(k.id)}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                    store.goldKarat === k.id
                      ? 'bg-[#FFD700] text-black'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {k.name}
                </button>
              ))}
            </div>
            <p className="text-xs text-white/40 mt-2">
              {GOLD_KARATS.find(k => k.id === store.goldKarat)?.note}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Material Description */}
      {store.material && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
        >
          <p className="text-xs text-white/50">{MATERIALS.find(m => m.id === store.material)?.description}</p>
        </motion.div>
      )}
    </div>
  );
}

// ==================== DESIGN SELECTOR ====================
function DesignSelector() {
  const store = useStore();
  return (
    <div className="space-y-4">
      {/* Arch */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Arch</p>
        <div className="flex gap-2">
          {ARCH_OPTIONS.map((arch) => (
            <button
              key={arch.id}
              onClick={() => store.setArch(arch.id)}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                store.arch === arch.id
                  ? 'bg-white/15 text-white border border-white/20'
                  : 'bg-white/5 text-white/50 border border-transparent hover:bg-white/10'
              }`}
            >
              {arch.name}
            </button>
          ))}
        </div>
      </div>

      {/* Teeth Count */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Teeth Count</p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => store.setTeethCount(Math.max(1, store.teethCount - 1))}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 text-center">
            <p className="text-3xl font-light text-white">{store.teethCount}</p>
            <p className="text-xs text-white/40">teeth</p>
          </div>
          <button
            onClick={() => store.setTeethCount(Math.min(16, store.teethCount + 1))}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Grill Type */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Grill Type</p>
        <div className="grid grid-cols-2 gap-2">
          {GRILL_TYPES.map((gt) => (
            <button
              key={gt.id}
              onClick={() => store.setGrillType(gt.id)}
              className={`p-3 rounded-xl text-sm font-medium transition-all text-left ${
                store.grillType === gt.id
                  ? 'bg-white/15 text-white border border-white/20'
                  : 'bg-white/5 text-white/50 border border-transparent hover:bg-white/10'
              }`}
            >
              <p className="font-medium">{gt.name}</p>
              <p className="text-xs text-white/40 mt-0.5">{gt.description}</p>
              {gt.modifier > 0 && (
                <p className="text-xs text-[#FFD700]/70 mt-0.5">+{Math.round(gt.modifier * 100)}%</p>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Design Level */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Design Complexity</p>
        <div className="grid grid-cols-3 gap-2">
          {DESIGN_LEVELS.map((level) => (
            <button
              key={level.level}
              onClick={() => store.setDesignLevel(level.level as 1 | 2 | 3 | 4 | 5 | 6)}
              className={`p-3 rounded-xl border transition-all text-left ${
                store.designLevel === level.level
                  ? 'border-white/30 bg-white/[0.08]'
                  : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15'
              }`}
            >
              <div className="w-full aspect-square rounded-lg overflow-hidden mb-2 bg-black/40">
                <img
                  src={level.image}
                  alt={level.name}
                  className="w-full h-full object-contain p-1"
                />
              </div>
              <p className="text-xs font-medium text-white">L{level.level}</p>
              <p className="text-[10px] text-white/40">{level.name}</p>
              {level.increase > 0 && (
                <p className="text-[10px] text-[#FFD700]/60">+{Math.round(level.increase * 100)}%</p>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== STONE SELECTOR ====================
function StoneSelector() {
  const store = useStore();
  const hasStones = canHaveStones(store.material);

  if (!hasStones) {
    return (
      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
        <div className="flex items-center gap-2 text-white/40">
          <AlertTriangle className="w-4 h-4" />
          <p className="text-sm">Diamond and gemstone settings are only available on Silver and Gold.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Diamond Type */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Stone Type</p>
        <div className="grid grid-cols-2 gap-2">
          {DIAMOND_TYPES.map((dt) => (
            <button
              key={dt.id}
              onClick={() => store.setDiamondType(dt.id)}
              className={`p-3 rounded-xl border transition-all text-left ${
                store.diamondType === dt.id
                  ? 'border-white/30 bg-white/[0.08]'
                  : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15'
              }`}
            >
              {dt.image && (
                <div className="w-full aspect-square rounded-lg overflow-hidden mb-2 bg-black/40">
                  <img src={dt.image} alt={dt.name} className="w-full h-full object-contain p-1" />
                </div>
              )}
              <p className="text-xs font-medium text-white">{dt.name}</p>
              <p className="text-[10px] text-white/40 mt-0.5">{dt.bestFor}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Stone Placement */}
      {store.diamondType !== 'none' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Setting Style</p>
          <div className="flex gap-2 flex-wrap">
            {STONE_PLACEMENTS.map((sp) => (
              <button
                key={sp.id}
                onClick={() => store.setStonePlacement(sp.id)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                  store.stonePlacement === sp.id
                    ? 'bg-white/15 text-white border border-white/20'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 border border-transparent'
                }`}
              >
                {sp.name}
                {sp.flatPrice > 0 && <span className="text-[#FFD700]/70 ml-1">+{sp.flatPrice}</span>}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Accent Stone Count */}
      {store.diamondType !== 'none' && store.stonePlacement === 'accent' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Number of Accent Stones</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => store.setAccentStoneCount(Math.max(1, store.accentStoneCount - 1))}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <p className="text-2xl font-light text-white flex-1 text-center">{store.accentStoneCount}</p>
            <button
              onClick={() => store.setAccentStoneCount(Math.min(20, store.accentStoneCount + 1))}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ==================== ADDON SELECTOR ====================
function AddonSelector() {
  const store = useStore();
  const canAnodize = canHaveAnodization(store.material);

  return (
    <div className="space-y-4">
      {/* Enamel */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Enamel</p>
        <div className="flex gap-2 flex-wrap">
          {ENAMEL_OPTIONS.map((e) => (
            <button
              key={e.id}
              onClick={() => store.setEnamelLevel(e.id)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                store.enamelLevel === e.id
                  ? 'bg-white/15 text-white border border-white/20'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 border border-transparent'
              }`}
            >
              {e.name}
              {e.price > 0 && <span className="text-[#FFD700]/70 ml-1">+{e.price}/t</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Engraving */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Laser Engraving</p>
        <div className="flex gap-2 flex-wrap">
          {ENGRAVING_OPTIONS.map((e) => (
            <button
              key={e.id}
              onClick={() => store.setEngravingSize(e.id)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                store.engravingSize === e.id
                  ? 'bg-white/15 text-white border border-white/20'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 border border-transparent'
              }`}
            >
              {e.name}
              {e.price > 0 && <span className="text-[#FFD700]/70 ml-1">+{e.price}/t</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Plating */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Plating</p>
        <div className="grid grid-cols-3 gap-2">
          {PLATING_OPTIONS.map((p) => (
            <button
              key={p.id}
              onClick={() => store.setPlating(p.id)}
              className={`p-2 rounded-xl border transition-all text-center ${
                store.plating === p.id
                  ? 'border-white/30 bg-white/[0.08]'
                  : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15'
              }`}
            >
              {p.image && (
                <div className="w-full aspect-square rounded-lg overflow-hidden mb-1.5 bg-black/40">
                  <img src={p.image} alt={p.name} className="w-full h-full object-contain p-0.5" />
                </div>
              )}
              <p className="text-[10px] font-medium text-white leading-tight">{p.name}</p>
              {p.price > 0 && <p className="text-[10px] text-[#FFD700]/60">+{p.price}/t</p>}
            </button>
          ))}
        </div>
      </div>

      {/* Anodization */}
      {canAnodize && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Anodization</p>
          <div className="flex gap-2 flex-wrap">
            {ANODIZATION_OPTIONS.map((a) => (
              <button
                key={a.id}
                onClick={() => store.setAnodization(a.id)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                  store.anodization === a.id
                    ? 'bg-white/15 text-white border border-white/20'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 border border-transparent'
                }`}
              >
                {a.name}
                {a.price > 0 && <span className="text-[#FFD700]/70 ml-1">+{a.price}/t</span>}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ==================== TIMELINE SELECTOR ====================
function TimelineSelector() {
  const store = useStore();
  return (
    <div className="space-y-4">
      {/* Timeline */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Delivery Timeline</p>
        <div className="space-y-2">
          {TIMELINE_OPTIONS.map((tl) => (
            <button
              key={tl.id}
              onClick={() => store.setTimeline(tl.id)}
              className={`flex items-center justify-between w-full p-4 rounded-xl border transition-all text-left ${
                store.timeline === tl.id
                  ? 'border-white/30 bg-white/[0.08]'
                  : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15'
              }`}
            >
              <div>
                <p className="text-sm font-medium text-white">{tl.name}</p>
                <p className="text-xs text-white/40">{tl.description}</p>
              </div>
              {tl.modifier > 0 && (
                <span className="text-sm text-[#FFD700]">+{Math.round(tl.modifier * 100)}%</span>
              )}
              {tl.modifier === 0 && (
                <span className="text-sm text-white/40">No extra</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Mold */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Mold / Impression</p>
        <div className="flex gap-2">
          {MOLD_OPTIONS.map((m) => (
            <button
              key={m.id}
              onClick={() => store.setMoldType(m.id)}
              className={`flex-1 p-4 rounded-xl border transition-all text-left ${
                store.moldType === m.id
                  ? 'border-white/30 bg-white/[0.08]'
                  : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15'
              }`}
            >
              <p className="text-sm font-medium text-white">{m.name}</p>
              <p className="text-xs text-white/40">{m.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== QUOTE BREAKDOWN ====================
function QuoteBreakdown({ price }: { price: ReturnType<typeof calculatePrice> }) {
  return (
    <div className="space-y-3">
      {price.lines.length === 0 ? (
        <p className="text-sm text-white/40 text-center py-8">Select a material to see the price breakdown</p>
      ) : (
        <>
          {price.lines.map((line, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
              <span className="text-sm text-white/60">{line.label}</span>
              <span className={`text-sm font-medium tabular-nums ${line.amount < 0 ? 'text-green-400' : 'text-white'}`}>
                {line.amount < 0 ? '-' : ''}{formatPrice(Math.abs(line.amount))} EGP
              </span>
            </div>
          ))}
          <div className="pt-3 border-t border-white/20">
            <div className="flex items-center justify-between">
              <span className="text-base font-medium text-white">Total</span>
              <span className="text-2xl font-bold text-[#FFD700] tabular-nums">{formatPrice(price.total)} EGP</span>
            </div>
            {price.perTooth > 0 && (
              <p className="text-right text-xs text-white/40 mt-1">{formatPrice(price.perTooth)} EGP per tooth</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ==================== REFERENCE PANEL ====================
function ReferencePanel({ tab }: { tab: string }) {
  switch (tab) {
    case 'materials':
      return <MaterialsReference />;
    case 'diamonds':
      return <DiamondsReference />;
    case 'gemstones':
      return <GemstonesReference />;
    case 'settings':
      return <SettingsReference />;
    default:
      return null;
  }
}

function MaterialsReference() {
  return (
    <div className="space-y-4">
      {MATERIALS.map((mat) => (
        <div key={mat.id} className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-black/40 flex-shrink-0">
              <img src={mat.image} alt={mat.name} className="w-full h-full object-contain p-1" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-white">{mat.name}</h4>
              <p className="text-xs text-white/40">{mat.subtitle}</p>
              <div className="flex gap-3 mt-2 flex-wrap">
                {mat.hasDiamonds && <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/10 text-green-400">Diamonds</span>}
                {mat.hasGemstones && <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/10 text-green-400">Gemstones</span>}
                {mat.hasAnodization && <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400">Anodization</span>}
                {mat.hasPlating && <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400">Plating</span>}
                {mat.hasEnamel && <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400">Enamel</span>}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function DiamondsReference() {
  return (
    <div className="space-y-4">
      {/* Diamond Types */}
      <div>
        <h4 className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Diamond Types</h4>
        <div className="space-y-2">
          {DIAMOND_TYPES.map((dt) => (
            <div key={dt.id} className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
              <div className="flex items-center gap-2 mb-1">
                <Diamond className="w-4 h-4 text-[#FFD700]" />
                <h5 className="text-sm font-medium text-white">{dt.name}</h5>
              </div>
              <p className="text-xs text-white/50">{dt.description}</p>
              <div className="flex gap-3 mt-2">
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${dt.passesTester ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                  {dt.passesTester ? 'Passes Tester' : 'Fails Tester'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Color Scale */}
      <div>
        <h4 className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Color Scale (D-Z)</h4>
        <div className="space-y-1">
          {DIAMOND_COLOR_SCALE.map((c) => (
            <div key={c.grade} className="flex items-center gap-3 py-1.5 px-3 rounded-lg bg-white/[0.03]">
              <span className="text-xs font-bold text-white/60 w-6">{c.grade}</span>
              <span className="text-xs text-white/40 flex-1">{c.category}</span>
              <span className="text-xs text-white/30">{c.description}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Clarity Scale */}
      <div>
        <h4 className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Clarity Scale</h4>
        <div className="space-y-1">
          {DIAMOND_CLARITY_SCALE.map((c) => (
            <div key={c.grade} className="flex items-center gap-3 py-1.5 px-3 rounded-lg bg-white/[0.03]">
              <span className="text-xs font-bold text-white/60 w-10">{c.grade}</span>
              <span className="text-xs text-white/40 flex-1">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Shapes */}
      <div>
        <h4 className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">Available Cuts</h4>
        <div className="flex flex-wrap gap-2">
          {DIAMOND_SHAPES.map((shape) => (
            <span key={shape} className="px-3 py-1.5 rounded-full bg-white/[0.05] text-xs text-white/60 border border-white/[0.08]">
              {shape}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function GemstonesReference() {
  return (
    <div className="space-y-4">
      {GEMSTONE_CATEGORIES.map((cat) => (
        <div key={cat.name}>
          <h4 className="text-xs font-medium tracking-widest uppercase text-white/40 mb-3">{cat.name}</h4>
          <div className="space-y-2">
            {cat.stones.map((stone) => (
              <div key={stone.name} className="flex items-center justify-between py-2 px-3 rounded-lg bg-white/[0.03]">
                <div className="flex items-center gap-3">
                  <Gem className="w-4 h-4 text-white/30" />
                  <span className="text-sm text-white/80">{stone.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white/40">{stone.color}</span>
                  <span className="text-xs text-white/30">Mohs {stone.hardness}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SettingsReference() {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
        <h4 className="text-sm font-medium text-white mb-2">Accent Stone Settings</h4>
        <div className="space-y-2">
          {[
            { name: 'Flush / Gypsy', price: 150, desc: 'Stone sunk into metal - smooth finish' },
            { name: '2-Prong', price: 175, desc: 'Two metal claws at opposite poles' },
            { name: '3-Prong / Trilogy', price: 200, desc: 'Three evenly spaced claws' },
            { name: '4-Prong (Standard)', price: 200, desc: 'Classic four-claw' },
            { name: '6-Prong', price: 220, desc: 'Six claws - very secure' },
            { name: 'Bezel (Full)', price: 250, desc: 'Full metal rim around stone' },
            { name: 'Bezel (Half / Open)', price: 225, desc: 'Metal on sides only' },
            { name: 'Bar Setting', price: 200, desc: 'Parallel metal bars hold stone' },
          ].map((s) => (
            <div key={s.name} className="flex items-center justify-between py-1.5">
              <div>
                <p className="text-xs text-white/70">{s.name}</p>
                <p className="text-[10px] text-white/30">{s.desc}</p>
              </div>
              <span className="text-xs text-[#FFD700]">+{s.price} EGP</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
        <h4 className="text-sm font-medium text-white mb-2">Iced Out Settings (Per Tooth)</h4>
        <div className="space-y-2">
          {[
            { name: 'Standard Pave', price: 1000, desc: 'Classic wall of ice - round stones' },
            { name: 'Micro-Pave', price: 1200, desc: 'Tighter, smaller stones - ultra fine' },
            { name: 'French Pave', price: 1100, desc: 'V-cuts beneath each stone' },
            { name: 'Channel Set', price: 1500, desc: 'Linear rows between metal walls' },
            { name: 'Invisible Set', price: 2500, desc: 'No visible metal - stones appear floating' },
          ].map((s) => (
            <div key={s.name} className="flex items-center justify-between py-1.5">
              <div>
                <p className="text-xs text-white/70">{s.name}</p>
                <p className="text-[10px] text-white/30">{s.desc}</p>
              </div>
              <span className="text-xs text-[#FFD700]">+{s.price} EGP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== CONSULTATION PANEL ====================
function ConsultationPanel() {
  const [activeConsultTab, setActiveConsultTab] = useState('flow');

  const consultTabs = [
    { id: 'flow', label: 'Flow', icon: Home },
    { id: 'rules', label: 'Golden Rules', icon: Sparkles },
    { id: 'objections', label: 'Objections', icon: AlertTriangle },
    { id: 'checklist', label: 'Checklist', icon: Check },
    { id: 'care', label: 'Care', icon: Heart },
  ];

  return (
    <div>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {consultTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveConsultTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeConsultTab === tab.id
                  ? 'bg-white/15 text-white border border-white/20'
                  : 'bg-white/5 text-white/50 border border-transparent hover:bg-white/10'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeConsultTab === 'flow' && (
        <div className="space-y-4">
          {CONSULTATION_STAGES.map((stage, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center text-xs font-bold text-white/60">
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">{stage.title}</h4>
                  <span className="text-[10px] text-white/40">{stage.duration}</span>
                </div>
              </div>
              <div className="space-y-1.5 ml-11">
                {stage.questions.map((q, qi) => (
                  <p key={qi} className="text-xs text-white/50 flex items-start gap-2">
                    <span className="text-white/20 mt-0.5">-</span>
                    {q}
                  </p>
                ))}
              </div>
              <p className="text-[10px] text-[#FFD700]/60 mt-2 ml-11 italic">{stage.tip}</p>
            </motion.div>
          ))}
        </div>
      )}

      {activeConsultTab === 'rules' && (
        <div className="space-y-3">
          {GOLDEN_RULES.map((rule, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08]"
            >
              <span className="text-xs font-bold text-[#FFD700]/60 w-5 flex-shrink-0">{i + 1}</span>
              <p className="text-sm text-white/70">{rule}</p>
            </motion.div>
          ))}
        </div>
      )}

      {activeConsultTab === 'objections' && (
        <div className="space-y-3">
          {OBJECTION_HANDLING.map((obj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08]"
            >
              <p className="text-sm font-medium text-white/80 mb-2">"{obj.objection}"</p>
              <p className="text-xs text-white/50 italic">{obj.response}</p>
            </motion.div>
          ))}
        </div>
      )}

      {activeConsultTab === 'checklist' && (
        <div className="space-y-2">
          {CLOSING_CHECKLIST.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03]"
            >
              <div className="w-5 h-5 rounded border border-white/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-white/20" />
              </div>
              <span className="text-sm text-white/60">{item}</span>
            </motion.div>
          ))}
        </div>
      )}

      {activeConsultTab === 'care' && (
        <div className="space-y-2">
          {CARE_INSTRUCTIONS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03]"
            >
              <Heart className="w-4 h-4 text-[#B76E79] flex-shrink-0 mt-0.5" />
              <span className="text-sm text-white/60">{item}</span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
