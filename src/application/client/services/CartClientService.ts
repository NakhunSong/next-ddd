import { Cart } from '@/domain/aggregates/Cart';
import { CartItem } from '@/domain/entities/CartItem';
import { Product } from '@/domain/entities/Product';
import { Money } from '@/domain/value-objects/Money';

export class CartClientService {
  private baseUrl = '/api/cart';
  private userId = 'anonymous';

  setUserId(userId: string): void {
    this.userId = userId;
  }

  private getHeaders(): HeadersInit {
    return {
      'Content-Type': 'application/json',
      'x-user-id': this.userId,
    };
  }

  async getCart(): Promise<Cart> {
    const response = await fetch(this.baseUrl, {
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch cart');
    }

    const data = await response.json();
    return this.mapToCart(data);
  }

  async addToCart(productId: string, quantity: number): Promise<Cart> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ productId, quantity }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to add to cart');
    }

    const data = await response.json();
    return this.mapToCart(data);
  }

  async updateCartItem(productId: string, quantity: number): Promise<Cart> {
    const response = await fetch(`${this.baseUrl}/items/${productId}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ quantity }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update cart item');
    }

    const data = await response.json();
    return this.mapToCart(data);
  }

  async removeFromCart(productId: string): Promise<Cart> {
    const response = await fetch(`${this.baseUrl}/items/${productId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to remove from cart');
    }

    const data = await response.json();
    return this.mapToCart(data);
  }

  async clearCart(): Promise<Cart> {
    const response = await fetch(this.baseUrl, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to clear cart');
    }

    const data = await response.json();
    return this.mapToCart(data);
  }

  private mapToCart(data: any): Cart {
    const items = data.items.map((item: any) => {
      const product = new Product({
        id: item.product.id,
        name: item.product.name,
        description: item.product.description,
        price: new Money(item.product.price.amount, item.product.price.currency),
        stock: item.product.stock,
        imageUrl: item.product.imageUrl,
        category: item.product.category,
      });
      return new CartItem(product, item.quantity);
    });

    return new Cart(data.id, data.userId, items);
  }
}

export const cartClientService = new CartClientService();
