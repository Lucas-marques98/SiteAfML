import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import HeroSection from '../components/HeroSection';
import ProductsSection from '../components/ProductsSection';
import ReviewsSection from '../components/ReviewsSection';

const API_URL = import.meta.env.VITE_API_URL ?? '';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Products Grid Section */}
      <ProductsSection products={products} loading={loading} />

      {/* Static customer reviews */}
      <ReviewsSection />
    </main>
  );
}
