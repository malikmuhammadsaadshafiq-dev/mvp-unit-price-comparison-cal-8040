export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  unit: 'g' | 'kg' | 'oz' | 'lb' | 'ml' | 'l' | 'fl_oz' | 'gal' | 'count';
  barcode?: string;
  store?: string;
  dateAdded: number;
  image?: string;
}

export type UnitType = 'weight' | 'volume' | 'count';

export interface UnitDefinition {
  label: string;
  type: UnitType;
  conversionToBase: number;
}