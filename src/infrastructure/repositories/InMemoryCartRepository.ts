import { Cart } from '@/domain/aggregates/Cart';
import { ICartRepository } from '@/domain/repositories/ICartRepository';

export class InMemoryCartRepository implements ICartRepository {
  private carts: Map<string, Cart> = new Map();

  async findByUserId(userId: string): Promise<Cart | null> {
    for (const cart of this.carts.values()) {
      if (cart.getUserId() === userId) {
        return cart;
      }
    }
    return null;
  }

  async save(cart: Cart): Promise<void> {
    this.carts.set(cart.getId(), cart);
  }

  async update(cart: Cart): Promise<void> {
    if (!this.carts.has(cart.getId())) {
      throw new Error('Cart not found');
    }
    this.carts.set(cart.getId(), cart);
  }

  async delete(cartId: string): Promise<void> {
    this.carts.delete(cartId);
  }
}
