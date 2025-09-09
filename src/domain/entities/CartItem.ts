import { Money } from '../value-objects/Money';
import { Product } from './Product';

export class CartItem {
  private readonly product: Product;
  private quantity: number;

  constructor(product: Product, quantity: number) {
    if (quantity <= 0) {
      throw new Error('Quantity must be positive');
    }
    if (!product.isAvailable()) {
      throw new Error('Product is out of stock');
    }
    if (product.getStock() < quantity) {
      throw new Error('Insufficient stock');
    }
    this.product = product;
    this.quantity = quantity;
  }

  getProduct(): Product {
    return this.product;
  }

  getQuantity(): number {
    return this.quantity;
  }

  updateQuantity(newQuantity: number): void {
    if (newQuantity <= 0) {
      throw new Error('Quantity must be positive');
    }
    if (this.product.getStock() < newQuantity) {
      throw new Error('Insufficient stock');
    }
    this.quantity = newQuantity;
  }

  getSubtotal(): Money {
    return this.product.getPrice().multiply(this.quantity);
  }

  toJSON() {
    return {
      product: this.product.toJSON(),
      quantity: this.quantity,
      subtotal: {
        amount: this.getSubtotal().getAmount(),
        currency: this.getSubtotal().getCurrency(),
      },
    };
  }
}
