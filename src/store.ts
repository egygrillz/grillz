import { create } from 'zustand';

export type Material = 'chrome' | 'titanium' | 'aluminum' | 'silver' | 'gold';
export type GoldKarat = '10k' | '14k' | '18k' | '21k' | '22k';
export type Arch = 'top' | 'bottom' | 'full';
export type GrillType = 'removable' | 'permanent' | 'open_face' | 'half_cap';
export type DesignLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type DiamondType = 'none' | 'cz' | 'moissanite' | 'natural' | 'lab_grown';
export type StonePlacement = 'none' | 'accent' | 'pave' | 'micro_pave' | 'channel' | 'invisible';
export type EnamelLevel = 'none' | 'single' | 'multi' | 'master';
export type EngravingSize = 'none' | 'small' | 'medium' | 'large';
export type PlatingType = 'none' | 'black_gold' | 'white_gold_premium' | 'rose_gold' | 'white_gold' | 'silver_plating';
export type AnodizationType = 'none' | 'single' | 'dual' | 'multi';
export type Timeline = 'standard' | 'rush' | 'emergency';
export type MoldType = 'in_person' | 'diy_kit';

export interface AppState {
  // Client Info
  clientName: string;
  clientPhone: string;
  
  // Material
  material: Material | null;
  goldKarat: GoldKarat;
  
  // Teeth & Arch
  arch: Arch;
  teethCount: number;
  
  // Grill Type
  grillType: GrillType;
  
  // Design
  designLevel: DesignLevel;
  
  // Stones
  diamondType: DiamondType;
  stonePlacement: StonePlacement;
  accentStoneCount: number;
  
  // Add-ons
  enamelLevel: EnamelLevel;
  engravingSize: EngravingSize;
  plating: PlatingType;
  anodization: AnodizationType;
  
  // Order
  timeline: Timeline;
  moldType: MoldType;
  
  // Daily rates (editable)
  goldPricePerGram: number;
  silverPricePerGram: number;
  usdToEgp: number;
  
  // UI
  currentStep: number;
  isConfiguratorOpen: boolean;
  activeTab: string;
  showReference: boolean;
  
  // Actions
  setClientName: (name: string) => void;
  setClientPhone: (phone: string) => void;
  setMaterial: (material: Material | null) => void;
  setGoldKarat: (karat: GoldKarat) => void;
  setArch: (arch: Arch) => void;
  setTeethCount: (count: number) => void;
  setGrillType: (type: GrillType) => void;
  setDesignLevel: (level: DesignLevel) => void;
  setDiamondType: (type: DiamondType) => void;
  setStonePlacement: (placement: StonePlacement) => void;
  setAccentStoneCount: (count: number) => void;
  setEnamelLevel: (level: EnamelLevel) => void;
  setEngravingSize: (size: EngravingSize) => void;
  setPlating: (plating: PlatingType) => void;
  setAnodization: (anod: AnodizationType) => void;
  setTimeline: (tl: Timeline) => void;
  setMoldType: (mold: MoldType) => void;
  setGoldPrice: (price: number) => void;
  setSilverPrice: (price: number) => void;
  setUsdToEgp: (rate: number) => void;
  setCurrentStep: (step: number) => void;
  setConfiguratorOpen: (open: boolean) => void;
  setActiveTab: (tab: string) => void;
  setShowReference: (show: boolean) => void;
  reset: () => void;
}

const initialState = {
  clientName: '',
  clientPhone: '',
  material: null as Material | null,
  goldKarat: '18k' as GoldKarat,
  arch: 'top' as Arch,
  teethCount: 6,
  grillType: 'removable' as GrillType,
  designLevel: 1 as DesignLevel,
  diamondType: 'none' as DiamondType,
  stonePlacement: 'none' as StonePlacement,
  accentStoneCount: 1,
  enamelLevel: 'none' as EnamelLevel,
  engravingSize: 'none' as EngravingSize,
  plating: 'none' as PlatingType,
  anodization: 'none' as AnodizationType,
  timeline: 'standard' as Timeline,
  moldType: 'in_person' as MoldType,
  goldPricePerGram: 5060,
  silverPricePerGram: 125,
  usdToEgp: 50.5,
  currentStep: 0,
  isConfiguratorOpen: true,
  activeTab: 'configurator',
  showReference: false,
};

export const useStore = create<AppState>((set) => ({
  ...initialState,
  setClientName: (name) => set({ clientName: name }),
  setClientPhone: (phone) => set({ clientPhone: phone }),
  setMaterial: (material) => set({ material }),
  setGoldKarat: (goldKarat) => set({ goldKarat }),
  setArch: (arch) => set({ arch }),
  setTeethCount: (teethCount) => set({ teethCount }),
  setGrillType: (grillType) => set({ grillType }),
  setDesignLevel: (designLevel) => set({ designLevel }),
  setDiamondType: (diamondType) => set({ diamondType }),
  setStonePlacement: (stonePlacement) => set({ stonePlacement }),
  setAccentStoneCount: (accentStoneCount) => set({ accentStoneCount }),
  setEnamelLevel: (enamelLevel) => set({ enamelLevel }),
  setEngravingSize: (engravingSize) => set({ engravingSize }),
  setPlating: (plating) => set({ plating }),
  setAnodization: (anodization) => set({ anodization }),
  setTimeline: (timeline) => set({ timeline }),
  setMoldType: (moldType) => set({ moldType }),
  setGoldPrice: (goldPricePerGram) => set({ goldPricePerGram }),
  setSilverPrice: (silverPricePerGram) => set({ silverPricePerGram }),
  setUsdToEgp: (usdToEgp) => set({ usdToEgp }),
  setCurrentStep: (currentStep) => set({ currentStep }),
  setConfiguratorOpen: (isConfiguratorOpen) => set({ isConfiguratorOpen }),
  setActiveTab: (activeTab) => set({ activeTab }),
  setShowReference: (showReference) => set({ showReference }),
  reset: () => set({ ...initialState }),
}));
