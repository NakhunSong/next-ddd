import { Money } from '../value-objects/Money';

export interface ProductProps {
  id: string;
  name: string;
  description: string;
  price: Money;
  stock: number;
  imageUrl: string;
  category: string;
}

export class Product {
  private readonly id: string;
  private readonly name: string;
  private readonly description: string;
  private readonly price: Money;
  private stock: number;
  private readonly imageUrl: string;
  private readonly category: string;

  constructor(props: ProductProps) {
    this.id = props.id;
    this.name = props.name;
    this.description = props.description;
    this.price = props.price;
    this.stock = props.stock;
    this.imageUrl = props.imageUrl;
    this.category = props.category;
  }

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getDescription(): string {
    return this.description;
  }

  getPrice(): Money {
    return this.price;
  }

  getStock(): number {
    return this.stock;
  }

  getImageUrl(): string {
    return this.imageUrl;
  }

  getCategory(): string {
    return this.category;
  }

  isAvailable(): boolean {
    return this.stock > 0;
  }

  decreaseStock(quantity: number): void {
    if (this.stock < quantity) {
      throw new Error('Insufficient stock');
    }
    this.stock -= quantity;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      price: {
        amount: this.price.getAmount(),
        currency: this.price.getCurrency(),
      },
      stock: this.stock,
      imageUrl: this.imageUrl,
      category: this.category,
    };
  }
}
