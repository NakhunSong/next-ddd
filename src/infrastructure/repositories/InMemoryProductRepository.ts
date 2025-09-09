import { Product } from '@/domain/entities/Product';
import { IProductRepository } from '@/domain/repositories/IProductRepository';
import { Money } from '@/domain/value-objects/Money';

export class InMemoryProductRepository implements IProductRepository {
  private products: Map<string, Product> = new Map();

  constructor() {
    this.seedProducts();
  }

  private seedProducts(): void {
    const sampleProducts = [
      new Product({
        id: '1',
        name: 'MacBook Pro 14"',
        description: 'Apple M3 Pro chip, 18GB RAM, 512GB SSD',
        price: new Money(2390000, 'KRW'),
        stock: 10,
        imageUrl: 'https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/mbp14-spacegray-select-202310',
        category: 'Electronics',
      }),
      new Product({
        id: '2',
        name: 'iPhone 15 Pro',
        description: 'A17 Pro chip, 256GB, Titanium',
        price: new Money(1550000, 'KRW'),
        stock: 25,
        imageUrl:
          'https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/iphone15pro-digitalmat-gallery-1-202309',
        category: 'Electronics',
      }),
      new Product({
        id: '3',
        name: 'AirPods Pro 2',
        description: 'Active Noise Cancellation, USB-C',
        price: new Money(359000, 'KRW'),
        stock: 50,
        imageUrl: 'https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/MTJV3',
        category: 'Electronics',
      }),
      new Product({
        id: '4',
        name: 'Nike Air Max 270',
        description: "Men's Shoes, Black/White",
        price: new Money(179000, 'KRW'),
        stock: 15,
        imageUrl:
          'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/awjogtdnqxniqqk0wpgf/air-max-270-mens-shoes-KkLcGR.png',
        category: 'Fashion',
      }),
      new Product({
        id: '5',
        name: "Levi's 501 Original Jeans",
        description: 'Classic straight fit, Dark wash',
        price: new Money(98000, 'KRW'),
        stock: 30,
        imageUrl: 'https://lsco.scene7.com/is/image/lsco/005010101-front-pdp',
        category: 'Fashion',
      }),
      new Product({
        id: '6',
        name: 'Sony WH-1000XM5',
        description: 'Wireless Noise Canceling Headphones',
        price: new Money(449000, 'KRW'),
        stock: 20,
        imageUrl: 'https://www.sony.com/image/5d02da5df552836db894cead8a68f5f3',
        category: 'Electronics',
      }),
    ];

    sampleProducts.forEach((product) => {
      this.products.set(product.getId(), product);
    });
  }

  async findAll(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async findById(id: string): Promise<Product | null> {
    return this.products.get(id) || null;
  }

  async findByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter((product) => product.getCategory() === category);
  }

  async save(product: Product): Promise<void> {
    this.products.set(product.getId(), product);
  }

  async update(product: Product): Promise<void> {
    if (!this.products.has(product.getId())) {
      throw new Error('Product not found');
    }
    this.products.set(product.getId(), product);
  }

  async delete(id: string): Promise<void> {
    this.products.delete(id);
  }
}
