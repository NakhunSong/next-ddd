import { CartItem } from "../entities/CartItem";
import { Product } from "../entities/Product";
import { Money } from "../value-objects/Money";

export class Cart {
  private readonly id: string;
  private items: CartItem[];
  private readonly userId: string;

  constructor(id: string, userId: string, items: CartItem[] = []) {
    this.id = id;
    this.userId = userId;
    this.items = items;
  }

  getId(): string {
    return this.id;
  }

  getUserId(): string {
    return this.userId;
  }

  getItems(): CartItem[] {
    return [...this.items];
  }

  addItem(product: Product, quantity: number): void {
    const existingItem = this.items.find(
      (item) => item.getProduct().getId() === product.getId(),
    );

    if (existingItem) {
      const newQuantity = existingItem.getQuantity() + quantity;
      existingItem.updateQuantity(newQuantity);
    } else {
      this.items.push(new CartItem(product, quantity));
    }
  }

  removeItem(productId: string): void {
    this.items = this.items.filter(
      (item) => item.getProduct().getId() !== productId,
    );
  }

  updateItemQuantity(productId: string, quantity: number): void {
    const item = this.items.find(
      (item) => item.getProduct().getId() === productId,
    );

    if (!item) {
      throw new Error("Item not found in cart");
    }

    if (quantity === 0) {
      this.removeItem(productId);
    } else {
      item.updateQuantity(quantity);
    }
  }

  getTotal(): Money {
    if (this.items.length === 0) {
      return new Money(0, "KRW");
    }

    return this.items.reduce(
      (total, item) => total.add(item.getSubtotal()),
      new Money(0, "KRW"),
    );
  }

  getTotalItems(): number {
    return this.items.reduce((sum, item) => sum + item.getQuantity(), 0);
  }

  clear(): void {
    this.items = [];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      items: this.items.map((item) => item.toJSON()),
      total: {
        amount: this.getTotal().getAmount(),
        currency: this.getTotal().getCurrency(),
      },
      totalItems: this.getTotalItems(),
    };
  }
}
