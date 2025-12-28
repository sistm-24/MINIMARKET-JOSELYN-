
export type Category = 'todas' | 'ofertas' | 'frutas' | 'verduras' | 'menestras' | 'enlatados';

export interface Product {
  id: string;
  name: string;
  category: Category;
  unit: string;
  price: number;
  imageUrl: string;
  available: boolean;
  isOffer: boolean;
  updatedAt: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface AppState {
  products: Product[];
  cart: CartItem[];
  isAdmin: boolean;
  currentCategory: Category;
  searchQuery: string;
}
