
import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  { id: "1", name: "Manzana Israel", category: "frutas", unit: "kg", price: 3.50, imageUrl: "https://picsum.photos/seed/apple/400/300", available: true, isOffer: true, updatedAt: new Date().toISOString() },
  { id: "2", name: "Plátano de Seda", category: "frutas", unit: "mno", price: 2.00, imageUrl: "https://picsum.photos/seed/banana/400/300", available: true, isOffer: false, updatedAt: new Date().toISOString() },
  { id: "3", name: "Papa Amarilla", category: "verduras", unit: "kg", price: 4.80, imageUrl: "https://picsum.photos/seed/potato/400/300", available: true, isOffer: false, updatedAt: new Date().toISOString() },
  { id: "4", name: "Cebolla Roja", category: "verduras", unit: "kg", price: 2.50, imageUrl: "https://picsum.photos/seed/onion/400/300", available: true, isOffer: true, updatedAt: new Date().toISOString() },
  { id: "5", name: "Ajos Pelados", category: "verduras", unit: "pqte", price: 2.00, imageUrl: "https://picsum.photos/seed/garlic/400/300", available: true, isOffer: false, updatedAt: new Date().toISOString() },
  { id: "6", name: "Lenteja Bebe", category: "menestras", unit: "bolsa", price: 5.20, imageUrl: "https://picsum.photos/seed/lentils/400/300", available: true, isOffer: false, updatedAt: new Date().toISOString() },
  { id: "7", name: "Arroz Extra", category: "menestras", unit: "kg", price: 4.20, imageUrl: "https://picsum.photos/seed/rice/400/300", available: true, isOffer: false, updatedAt: new Date().toISOString() },
  { id: "8", name: "Atún Florida", category: "enlatados", unit: "lata", price: 5.50, imageUrl: "https://picsum.photos/seed/tuna/400/300", available: true, isOffer: false, updatedAt: new Date().toISOString() },
  { id: "9", name: "Leche Gloria", category: "enlatados", unit: "lata", price: 4.20, imageUrl: "https://picsum.photos/seed/milk/400/300", available: true, isOffer: false, updatedAt: new Date().toISOString() }
];

export const WHATSAPP_NUMBERS = [
  { label: 'Atención 1', number: '51925940657' },
  { label: 'Atención 2', number: '51920337916' }
];
