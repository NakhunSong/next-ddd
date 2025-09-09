import { Cart } from '@/domain/aggregates/Cart';
import { ICartRepository } from '@/domain/repositories/ICartRepository';
import { IProductRepository } from '@/domain/repositories/IProductRepository';

export class CartService {
  constructor(
    private cartRepository: ICartRepository,
    private productRepository: IProductRepository,
  ) {}

  async getCart(userId: string): Promise<Cart> {
    let cart = await this.cartRepository.findByUserId(userId);
    if (!cart) {
      cart = new Cart(`cart_${userId}_${Date.now()}`, userId, []);
      await this.cartRepository.save(cart);
    }
    return cart;
  }

  async addToCart(userId: string, productId: string, quantity: number): Promise<Cart> {
    const cart = await this.getCart(userId);
    const product = await this.productRepository.findById(productId);

    if (!product) {
      throw new Error('Product not found');
    }

    cart.addItem(product, quantity);
    await this.cartRepository.update(cart);

    return cart;
  }

  async updateCartItem(userId: string, productId: string, quantity: number): Promise<Cart> {
    const cart = await this.getCart(userId);
    cart.updateItemQuantity(productId, quantity);
    await this.cartRepository.update(cart);

    return cart;
  }

  async removeFromCart(userId: string, productId: string): Promise<Cart> {
    const cart = await this.getCart(userId);
    cart.removeItem(productId);
    await this.cartRepository.update(cart);

    return cart;
  }

  async clearCart(userId: string): Promise<Cart> {
    const cart = await this.getCart(userId);
    cart.clear();
    await this.cartRepository.update(cart);

    return cart;
  }
}
