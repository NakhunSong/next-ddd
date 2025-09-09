import { Cart } from '@/domain/aggregates/Cart';

export interface ICartRepository {
  findByUserId(userId: string): Promise<Cart | null>;
  save(cart: Cart): Promise<void>;
  update(cart: Cart): Promise<void>;
  delete(cartId: string): Promise<void>;
}
