// Product type definition
export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string[];
  category: string;
  subCategory: string;
  sizes: string[];
  date: number;
  bestseller: boolean;
}

// Shop context type
export interface ShopContextType {
  products: Product[];
  currency: string;
}