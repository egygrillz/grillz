import type { Material, GoldKarat, DesignLevel, DiamondType, StonePlacement, EnamelLevel, EngravingSize, PlatingType, AnodizationType, Timeline, MoldType } from '@/store';
import { GOLD_KARATS, STONE_PLACEMENTS, ENAMEL_OPTIONS, ENGRAVING_OPTIONS, PLATING_OPTIONS, ANODIZATION_OPTIONS, TIMELINE_OPTIONS, MOLD_OPTIONS, getQuantityDiscount } from '@/data/consultationData';

export interface PriceBreakdown {
  materialCost: number;
  designCost: number;
  stoneCost: number;
  enamelCost: number;
  engravingCost: number;
  platingCost: number;
  anodizationCost: number;
  moldCost: number;
  timelineModifier: number;
  quantityDiscount: number;
  subtotal: number;
  total: number;
  perTooth: number;
  lines: PriceLine[];
}

export interface PriceLine {
  label: string;
  amount: number;
  perTooth?: boolean;
}

export function calculatePrice(params: {
  material: Material | null;
  goldKarat: GoldKarat;
  teethCount: number;
  arch: 'top' | 'bottom' | 'full';
  grillType: 'removable' | 'permanent' | 'open_face' | 'half_cap';
  designLevel: DesignLevel;
  diamondType: DiamondType;
  stonePlacement: StonePlacement;
  accentStoneCount: number;
  enamelLevel: EnamelLevel;
  engravingSize: EngravingSize;
  plating: PlatingType;
  anodization: AnodizationType;
  timeline: Timeline;
  moldType: MoldType;
  goldPricePerGram: number;
  silverPricePerGram: number;
  usdToEgp: number;
}): PriceBreakdown {
  const lines: PriceLine[] = [];
  
  // Calculate effective teeth count
  let effectiveTeeth = params.teethCount;
  if (params.arch === 'full') {
    effectiveTeeth = params.teethCount * 2;
  }
  
  // ============ 1. MATERIAL COST ============
  let materialCost = 0;
  let materialLabel = '';
  
  if (params.material === 'chrome') {
    materialCost = 1000 * effectiveTeeth;
    materialLabel = 'Cobalt Chrome';
  } else if (params.material === 'titanium') {
    materialCost = 2000 * effectiveTeeth;
    materialLabel = 'Titanium';
  } else if (params.material === 'aluminum') {
    materialCost = 1600 * effectiveTeeth;
    materialLabel = 'Aluminum';
  } else if (params.material === 'silver') {
    // Silver formula: (200 + 37.5 + 46 + 2.3 * silver_price) * 2.8
    const productionCost = 200 + 37.5 + 46 + (2.3 * params.silverPricePerGram);
    const retailPerTooth = productionCost * 2.8;
    materialCost = retailPerTooth * effectiveTeeth;
    materialLabel = `Silver 925 (@ ${params.silverPricePerGram} EGP/g)`;
  } else if (params.material === 'gold') {
    const karat = GOLD_KARATS.find(k => k.id === params.goldKarat);
    const purityFactor = {
      '10k': 0.417, '14k': 0.583, '18k': 0.75, '21k': 0.875, '22k': 0.917
    }[params.goldKarat] || 0.75;
    
    // Base production cost
    const baseProduction = 310; // 200 + 60 + 50
    const effectiveGoldPrice = params.goldPricePerGram * purityFactor;
    const goldCost = 1.15 * effectiveGoldPrice;
    const totalCost = baseProduction + goldCost;
    const margin = karat?.margin || 2.8;
    const retailPerTooth = totalCost * margin;
    materialCost = retailPerTooth * effectiveTeeth;
    materialLabel = `Gold ${params.goldKarat.toUpperCase()} (@ ${params.goldPricePerGram.toLocaleString()} EGP/g)`;
  }
  
  if (materialCost > 0) {
    lines.push({ label: materialLabel, amount: materialCost, perTooth: true });
  }
  
  // ============ 2. DESIGN COMPLEXITY ============
  const complexityIncrease = [0, 0.05, 0.10, 0.15, 0.25, 0.40][params.designLevel - 1] || 0;
  const designNames = ['Basic', 'Simple', 'Medium', 'Hard', 'Complex', 'Master'];
  const designCost = materialCost * complexityIncrease;
  
  if (designCost > 0) {
    lines.push({ label: `Design: ${designNames[params.designLevel - 1]} (+${Math.round(complexityIncrease * 100)}%)`, amount: designCost });
  }
  
  // ============ 3. GRILL TYPE MODIFIER ============
  let grillModifier = 0;
  if (params.grillType === 'permanent') grillModifier = 0.20;
  else if (params.grillType === 'half_cap') grillModifier = 0.10;
  
  const grillCost = (materialCost + designCost) * grillModifier;
  
  if (grillCost > 0) {
    const grillLabels: Record<string, string> = { permanent: 'Permanent Bond', half_cap: 'Half Cap' };
    lines.push({ label: grillLabels[params.grillType] || '', amount: grillCost });
  }
  
  // ============ 4. STONE COST ============
  let stoneCost = 0;
  
  if (params.diamondType !== 'none' && params.stonePlacement !== 'none') {
    const placement = STONE_PLACEMENTS.find(p => p.id === params.stonePlacement);
    
    if (params.stonePlacement === 'accent') {
      // Per-stone pricing
      const stoneMultiplier = {
        cz: 50, // retail per stone for CZ
        moissanite: 375, // cost ~125 * 3
        natural: 0, // variable - use placeholder
        lab_grown: 0, // variable
      }[params.diamondType] || 0;
      
      if (params.diamondType === 'natural' || params.diamondType === 'lab_grown') {
        // Natural diamonds: need supplier cost - show placeholder
        stoneCost = params.accentStoneCount * 2500; // placeholder
        lines.push({ label: `Natural Diamond (${params.accentStoneCount} stones) - VERIFY WITH SUPPLIER`, amount: stoneCost });
      } else {
        stoneCost = params.accentStoneCount * stoneMultiplier;
        lines.push({ label: `${placement?.name} (${params.accentStoneCount} x ${params.diamondType.toUpperCase()})`, amount: stoneCost });
      }
    } else {
      // Flat-rate iced out pricing
      const flatPrice = placement?.flatPrice || 0;
      stoneCost = flatPrice * effectiveTeeth;
      
      if (params.diamondType === 'cz') {
        lines.push({ label: `${placement?.name} (CZ included)`, amount: stoneCost, perTooth: true });
      } else if (params.diamondType === 'moissanite') {
        // Moissanite adds stone cost on top
        const moissaniteStoneCost = effectiveTeeth * 500; // approximate
        stoneCost += moissaniteStoneCost;
        lines.push({ label: `${placement?.name} setting`, amount: flatPrice * effectiveTeeth, perTooth: true });
        lines.push({ label: 'Moissanite stones', amount: moissaniteStoneCost });
      } else {
        const naturalStoneCost = effectiveTeeth * 2000; // placeholder
        stoneCost += naturalStoneCost;
        lines.push({ label: `${placement?.name} setting`, amount: flatPrice * effectiveTeeth, perTooth: true });
        lines.push({ label: `${params.diamondType === 'natural' ? 'Natural' : 'Lab-Grown'} diamonds - VERIFY WITH SUPPLIER`, amount: naturalStoneCost });
      }
    }
  }
  
  // ============ 5. ENAMEL ============
  const enamelOption = ENAMEL_OPTIONS.find(e => e.id === params.enamelLevel);
  const enamelCost = (enamelOption?.price || 0) * effectiveTeeth;
  if (enamelCost > 0) {
    lines.push({ label: `Enamel: ${enamelOption?.name}`, amount: enamelCost, perTooth: true });
  }
  
  // ============ 6. ENGRAVING ============
  const engravingOption = ENGRAVING_OPTIONS.find(e => e.id === params.engravingSize);
  const engravingCost = (engravingOption?.price || 0) * effectiveTeeth;
  if (engravingCost > 0) {
    lines.push({ label: `Engraving: ${engravingOption?.name}`, amount: engravingCost, perTooth: true });
  }
  
  // ============ 7. PLATING ============
  const platingOption = PLATING_OPTIONS.find(p => p.id === params.plating);
  const platingCost = (platingOption?.price || 0) * effectiveTeeth;
  if (platingCost > 0) {
    lines.push({ label: `Plating: ${platingOption?.name}`, amount: platingCost, perTooth: true });
  }
  
  // ============ 8. ANODIZATION ============
  const anodOption = ANODIZATION_OPTIONS.find(a => a.id === params.anodization);
  const anodizationCost = (anodOption?.price || 0) * effectiveTeeth;
  if (anodizationCost > 0) {
    lines.push({ label: `Anodization: ${anodOption?.name}`, amount: anodizationCost, perTooth: true });
  }
  
  // ============ 9. MOLD ============
  const moldOption = MOLD_OPTIONS.find(m => m.id === params.moldType);
  const moldCost = moldOption?.price || 0;
  if (moldCost > 0) {
    lines.push({ label: `DIY Impression Kit`, amount: moldCost });
  }
  
  // ============ SUBTOTAL ============
  const subtotal = materialCost + designCost + grillCost + stoneCost + enamelCost + engravingCost + platingCost + anodizationCost + moldCost;
  
  // ============ QUANTITY DISCOUNT ============
  const discountRate = getQuantityDiscount(effectiveTeeth);
  const laborPortion = designCost + stoneCost + enamelCost + engravingCost + engravingCost + platingCost + anodizationCost;
  const quantityDiscount = laborPortion * discountRate;
  
  if (quantityDiscount > 0) {
    lines.push({ label: `Quantity Discount (${effectiveTeeth} teeth, -${Math.round(discountRate * 100)}%)`, amount: -quantityDiscount });
  }
  
  // ============ TIMELINE ============
  const timelineOption = TIMELINE_OPTIONS.find(t => t.id === params.timeline);
  const timelineModifier = timelineOption?.modifier || 0;
  const timelineCost = (subtotal - quantityDiscount) * timelineModifier;
  
  if (timelineCost > 0) {
    lines.push({ label: `${timelineOption?.name} Delivery (+${Math.round(timelineModifier * 100)}%)`, amount: timelineCost });
  }
  
  // ============ TOTAL ============
  const total = Math.ceil((subtotal - quantityDiscount + timelineCost) / 50) * 50; // Round to nearest 50
  
  return {
    materialCost,
    designCost,
    stoneCost,
    enamelCost,
    engravingCost,
    platingCost,
    anodizationCost,
    moldCost,
    timelineModifier: timelineCost,
    quantityDiscount,
    subtotal,
    total,
    perTooth: effectiveTeeth > 0 ? Math.round(total / effectiveTeeth) : 0,
    lines,
  };
}

export function formatPrice(amount: number): string {
  return amount.toLocaleString('en-EG', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
