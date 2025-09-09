'use client';

import { cartClientService } from '@/application/client/services/CartClientService';
import { productClientService } from '@/application/client/services/ProductClientService';
import { Cart } from '@/domain/aggregates/Cart';
import { Product } from '@/domain/entities/Product';
import { CartDrawer } from '@/presentation/components/CartDrawer';
import { Header } from '@/presentation/components/Header';
import { ProductCard } from '@/presentation/components/ProductCard';
import { useEffect, useState } from 'react';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Cart | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      loadProductsByCategory(selectedCategory);
    } else {
      loadProducts();
    }
  }, [selectedCategory]);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const fetchedProducts = await productClientService.getAllProducts();
      setProducts(fetchedProducts);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadProductsByCategory = async (category: string) => {
    try {
      setIsLoading(true);
      const fetchedProducts = await productClientService.getProductsByCategory(category);
      setProducts(fetchedProducts);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadCart = async () => {
    try {
      const fetchedCart = await cartClientService.getCart();
      setCart(fetchedCart);
    } catch (error) {
      console.error('Failed to load cart:', error);
    }
  };

  const categories = ['', 'Electronics', 'Fashion'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header cart={cart} onCartClick={() => setIsCartOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Products</h2>

          <div className="flex gap-2 mb-6">
            {categories.map((category) => (
              <button
                key={category || 'all'}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md transition-colors ${
                  selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category || 'All'}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-lg text-gray-500">Loading products...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.getId()} product={product} onCartUpdate={loadCart} />
            ))}
          </div>
        )}
      </main>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} onCartUpdate={loadCart} />
    </div>
  );
}
