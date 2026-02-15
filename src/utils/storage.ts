import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types';
import { DEMO_PRODUCTS } from '../constants/units';

const STORAGE_KEY = '@unit_price_products';

export async function getProducts(): Promise<Product[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue != null) {
      return JSON.parse(jsonValue);
    }
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_PRODUCTS));
    return DEMO_PRODUCTS;
  } catch (e) {
    console.error('Error loading products:', e);
    return DEMO_PRODUCTS;
  }
}

export async function saveProduct(product: Product): Promise<void> {
  try {
    const products = await getProducts();
    const existingIndex = products.findIndex(p => p.id === product.id);
    if (existingIndex >= 0) {
      products[existingIndex] = product;
    } else {
      products.unshift(product);
    }
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (e) {
    console.error('Error saving product:', e);
    throw e;
  }
}

export async function deleteProduct(id: string): Promise<void> {
  try {
    const products = await getProducts();
    const filtered = products.filter(p => p.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.error('Error deleting product:', e);
    throw e;
  }
}