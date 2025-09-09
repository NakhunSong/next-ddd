import { NextRequest, NextResponse } from 'next/server';
import { cartService } from '../_services';

const getUserId = (request: NextRequest): string => {
  return request.headers.get('x-user-id') || 'anonymous';
};

export async function GET(request: NextRequest) {
  try {
    const userId = getUserId(request);
    const cart = await cartService.getCart(userId);

    return NextResponse.json(cart.toJSON());
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch cart' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = getUserId(request);
    const { productId, quantity } = await request.json();

    if (!productId || !quantity) {
      return NextResponse.json({ error: 'Product ID and quantity are required' }, { status: 400 });
    }

    const cart = await cartService.addToCart(userId, productId, quantity);

    return NextResponse.json(cart.toJSON());
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to add to cart' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const userId = getUserId(request);
    const cart = await cartService.clearCart(userId);

    return NextResponse.json(cart.toJSON());
  } catch (error) {
    return NextResponse.json({ error: 'Failed to clear cart' }, { status: 500 });
  }
}
