import { Product } from '@/domain/entities/Product';
import { Money } from '@/domain/value-objects/Money';

export class ProductClientService {
  private baseUrl = '/api/products';

  async getAllProducts(): Promise<Product[]> {
    const response = await fetch(this.baseUrl);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    const data = await response.json();
    return data.map(this.mapToProduct);
  }

  async getProductById(id: string): Promise<Product | null> {
    const response = await fetch(`${this.baseUrl}/${id}`);
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error('Failed to fetch product');
    }

    const data = await response.json();
    return this.mapToProduct(data);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    const response = await fetch(`${this.baseUrl}?category=${category}`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    const data = await response.json();
    return data.map(this.mapToProduct);
  }

  private mapToProduct(data: any): Product {
    return new Product({
      id: data.id,
      name: data.name,
      description: data.description,
      price: new Money(data.price.amount, data.price.currency),
      stock: data.stock,
      imageUrl: data.imageUrl,
      category: data.category,
    });
  }
}

export const productClientService = new ProductClientService();
