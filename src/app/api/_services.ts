import { CartService } from '@/application/server/services/CartService';
import { ProductService } from '@/application/server/services/ProductService';
import { InMemoryCartRepository } from '@/infrastructure/repositories/InMemoryCartRepository';
import { InMemoryProductRepository } from '@/infrastructure/repositories/InMemoryProductRepository';

const productRepository = new InMemoryProductRepository();
const cartRepository = new InMemoryCartRepository();

export const productService = new ProductService(productRepository);
export const cartService = new CartService(cartRepository, productRepository);
