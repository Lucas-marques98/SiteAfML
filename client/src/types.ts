export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  original_price?: number;
  discount?: number;
  image: string;
  images?: string[];
  description?: string;
  features?: string[];
  affiliate_link?: string;
  badge?: string;
  sold_count?: string;
  rating?: number;
  gender?: string;
  ml_item_id?: string;
  reviews?: Array<{ author?: string; rating?: number; text?: string }>;
  active?: boolean;
  in_stock?: boolean;
  free_shipping?: boolean;
  is_best_seller?: boolean;
  is_new?: boolean;
  origin?: string;
  stock_status?: string;
  frete?: string;
  source_url?: string;
  updated_at?: string;
}
