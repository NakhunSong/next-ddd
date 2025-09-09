'use client';

import { cartClientService } from '@/application/client/services/CartClientService';
import { Cart } from '@/domain/aggregates/Cart';
import { useState } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Cart | null;
  onCartUpdate: () => void;
}

export function CartDrawer({ isOpen, onClose, cart, onCartUpdate }: CartDrawerProps) {
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const handleUpdateQuantity = async (productId: string, newQuantity: number) => {
    try {
      setIsUpdating(productId);
      if (newQuantity === 0) {
        await cartClientService.removeFromCart(productId);
      } else {
        await cartClientService.updateCartItem(productId, newQuantity);
      }
      onCartUpdate();
    } catch (error) {
      console.error('Failed to update cart:', error);
      alert('Failed to update cart');
    } finally {
      setIsUpdating(null);
    }
  };

  const handleClearCart = async () => {
    try {
      await cartClientService.clearCart();
      onCartUpdate();
    } catch (error) {
      console.error('Failed to clear cart:', error);
      alert('Failed to clear cart');
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 flex flex-col">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-xl font-semibold">Shopping Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {!cart || cart.isEmpty() ? (
            <p className="text-gray-500 text-center mt-8">Your cart is empty</p>
          ) : (
            <div className="space-y-4">
              {cart.getItems().map((item) => (
                <div key={item.getProduct().getId()} className="border rounded-lg p-3">
                  <div className="flex gap-3">
                    <img
                      src={item.getProduct().getImageUrl()}
                      alt={item.getProduct().getName()}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{item.getProduct().getName()}</h3>
                      <p className="text-sm text-gray-600">{item.getProduct().getPrice().format()}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => handleUpdateQuantity(item.getProduct().getId(), item.getQuantity() - 1)}
                          disabled={isUpdating === item.getProduct().getId()}
                          className="w-8 h-8 rounded border hover:bg-gray-100 disabled:opacity-50"
                        >
                          -
                        </button>
                        <span className="w-12 text-center">{item.getQuantity()}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.getProduct().getId(), item.getQuantity() + 1)}
                          disabled={
                            isUpdating === item.getProduct().getId() ||
                            item.getQuantity() >= item.getProduct().getStock()
                          }
                          className="w-8 h-8 rounded border hover:bg-gray-100 disabled:opacity-50"
                        >
                          +
                        </button>
                        <button
                          onClick={() => handleUpdateQuantity(item.getProduct().getId(), 0)}
                          disabled={isUpdating === item.getProduct().getId()}
                          className="ml-auto text-red-500 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 text-right">
                    <span className="text-sm font-medium">Subtotal: {item.getSubtotal().format()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart && !cart.isEmpty() && (
          <div className="border-t p-4 space-y-3">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>{cart.getTotal().format()}</span>
            </div>
            <button
              onClick={handleClearCart}
              className="w-full py-2 px-4 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition-colors"
            >
              Clear Cart
            </button>
            <button className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              Checkout ({cart.getTotalItems()} items)
            </button>
          </div>
        )}
      </div>
    </>
  );
}
