'use client';

import { Cart } from '@/domain/aggregates/Cart';

interface HeaderProps {
  cart: Cart | null;
  onCartClick: () => void;
}

export function Header({ cart, onCartClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">Shopping Mall</h1>
          </div>

          <nav className="flex items-center space-x-8">
            <a href="/" className="text-gray-700 hover:text-gray-900">
              Products
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900">
              Categories
            </a>
            <button onClick={onCartClick} className="relative p-2 text-gray-700 hover:text-gray-900">
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              {cart && !cart.isEmpty() && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.getTotalItems()}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
