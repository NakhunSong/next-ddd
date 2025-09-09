'use client';

import { cartClientService } from '@/application/client/services/CartClientService';
import { Product } from '@/domain/entities/Product';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onCartUpdate?: () => void;
}

export function ProductCard({ product, onCartUpdate }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = async () => {
    try {
      setIsAdding(true);
      await cartClientService.addToCart(product.getId(), quantity);
      setQuantity(1);
      if (onCartUpdate) {
        onCartUpdate();
      }
    } catch (error) {
      console.error('Failed to add to cart:', error);
      alert('Failed to add to cart');
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-w-1 aspect-h-1 w-full h-64 bg-gray-200">
        <img src={product.getImageUrl()} alt={product.getName()} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.getName()}</h3>
        <p className="text-sm text-gray-600 mb-2">{product.getDescription()}</p>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-gray-900">{product.getPrice().format()}</span>
          <span className="text-sm text-gray-500">Stock: {product.getStock()}</span>
        </div>
        {product.isAvailable() ? (
          <div className="flex gap-2">
            <input
              type="number"
              min="1"
              max={product.getStock()}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="w-20 px-2 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isAdding ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>
        ) : (
          <button disabled className="w-full bg-gray-300 text-gray-500 py-2 px-4 rounded-md cursor-not-allowed">
            Out of Stock
          </button>
        )}
      </div>
    </div>
  );
}
