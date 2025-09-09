import { cartService } from '@/app/api/_services';
import { NextRequest, NextResponse } from 'next/server';

const getUserId = (request: NextRequest): string => {
  return request.headers.get('x-user-id') || 'anonymous';
};

export async function PUT(request: NextRequest, { params }: { params: Promise<{ productId: string }> }) {
  try {
    const userId = getUserId(request);
    const { productId } = await params;
    const { quantity } = await request.json();

    if (quantity === undefined || quantity < 0) {
      return NextResponse.json({ error: 'Valid quantity is required' }, { status: 400 });
    }

    const cart = await cartService.updateCartItem(userId, productId, quantity);

    return NextResponse.json(cart.toJSON());
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update cart item' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ productId: string }> }) {
  try {
    const userId = getUserId(request);
    const { productId } = await params;

    const cart = await cartService.removeFromCart(userId, productId);

    return NextResponse.json(cart.toJSON());
  } catch (error) {
    return NextResponse.json({ error: 'Failed to remove from cart' }, { status: 500 });
  }
}
