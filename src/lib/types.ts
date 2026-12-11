// Shared domain types for Terra & Knot.
// All data is stored client-side in localStorage; nothing here is persisted
// to a server.

export type ID = string;

export interface Product {
  id: ID;
  name: string;
  description: string;
  price: number; // USD
  category: ProductCategory;
  glaze: string; // e.g. "Oat Speckle"
  inStock: boolean;
  // CSS gradient or image URL used as the product "mockup". We use CSS
  // gradients so the static export ships no binary assets and the
  // dashboard still works fully offline.
  imageGradient: string;
  createdAt: number;
  updatedAt: number;
}

export type ProductCategory =
  | 'Mugs'
  | 'Bowls'
  | 'Vases'
  | 'Plates'
  | 'Cups'
  | 'Accessories';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Mugs',
  'Bowls',
  'Vases',
  'Plates',
  'Cups',
  'Accessories',
];

export interface MicroblogPost {
  id: ID;
  title: string;
  body: string;
  author: string;
  tag: MicroblogTag;
  createdAt: number;
  updatedAt: number;
}

export type MicroblogTag =
  | 'Studio'
  | 'New Work'
  | 'Restock'
  | 'Events'
  | 'Process';

export const MICROBLOG_TAGS: MicroblogTag[] = [
  'Studio',
  'New Work',
  'Restock',
  'Events',
  'Process',
];

export interface Testimonial {
  id: ID;
  name: string;
  role: string;
  location: string;
  quote: string;
  // Demonstration content — not a verified review.
  demo: true;
}

export interface AdminSession {
  email: string;
  loginAt: number;
  // DEMO ONLY — never use this pattern for real auth. See README.
  demo: true;
}
