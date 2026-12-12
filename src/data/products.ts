export type ProductCategory = 'Audio' | 'Computing' | 'Desk Setup' | 'Wearables';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  oldPrice?: number;
  rating?: number;
  image: string;
  description: string;
}
