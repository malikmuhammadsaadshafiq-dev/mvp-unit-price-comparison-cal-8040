import { Product } from '../types';
import { UNITS } from '../constants/units';

export function calculateUnitPrice(product: Product): number {
  const unitDef = UNITS[product.unit];
  if (!unitDef) return 0;
  
  const baseQuantity = product.quantity * unitDef.conversionToBase;
  return product.price / baseQuantity;
}

export function formatUnitPrice(price: number, unit: string): string {
  const unitDef = UNITS[unit];
  if (!unitDef) return `$${price.toFixed(2)}`;
  
  let displayUnit = '';
  let multiplier = 1;
  
  switch (unitDef.type) {
    case 'weight':
      displayUnit = '100g';
      multiplier = 100;
      break;
    case 'volume':
      displayUnit = '100ml';
      multiplier = 100;
      break;
    case 'count':
      displayUnit = 'ea';
      multiplier = 1;
      break;
  }
  
  const adjustedPrice = price * multiplier;
  return `$${adjustedPrice.toFixed(2)}/${displayUnit}`;
}

export function compareProducts(productA: Product, productB: Product): { 
  winner: Product | null; 
  savings: number; 
  percentSavings: number;
} {
  const priceA = calculateUnitPrice(productA);
  const priceB = calculateUnitPrice(productB);
  
  if (priceA < priceB) {
    const savings = (priceB - priceA) * (productA.quantity * UNITS[productA.unit].conversionToBase);
    const percentSavings = ((priceB - priceA) / priceB) * 100;
    return { winner: productA, savings, percentSavings };
  } else if (priceB < priceA) {
    const savings = (priceA - priceB) * (productB.quantity * UNITS[productB.unit].conversionToBase);
    const percentSavings = ((priceA - priceB) / priceA) * 100;
    return { winner: productB, savings, percentSavings };
  }
  
  return { winner: null, savings: 0, percentSavings: 0 };
}