import { Link, useNavigate } from '@tanstack/react-router';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import CartLineItem from '@/components/cart/CartLineItem';
import { ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.getSubtotal());
  const estimatedTotal = useCartStore((state) => state.getEstimatedTotal());

  if (items.length === 0) {
    return (
      <div className="container px-4 py-16 md:py-24">
        <div className="mx-auto max-w-md text-center">
          <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
          <h1 className="mb-2 font-serif text-2xl font-bold">Your cart is empty</h1>
          <p className="mb-6 text-muted-foreground">
            Discover our collection of handcrafted pieces.
          </p>
          <Button asChild>
            <Link to="/products">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container px-4 py-8 md:py-12">
      <h1 className="mb-8 font-serif text-3xl font-bold md:text-4xl">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <CartLineItem key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="rounded-lg border bg-muted/30 p-6">
            <h2 className="mb-4 font-serif text-xl font-semibold">Order Summary</h2>

            <div className="space-y-3 border-b pb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">${(subtotal / 100).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">Calculated at checkout</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between">
              <span className="font-semibold">Estimated Total</span>
              <span className="font-semibold">${(estimatedTotal / 100).toFixed(2)}</span>
            </div>

            <Button
              className="mt-6 w-full"
              size="lg"
              onClick={() => navigate({ to: '/checkout' })}
            >
              Proceed to Checkout
            </Button>

            <Button
              variant="ghost"
              className="mt-3 w-full"
              onClick={() => navigate({ to: '/products' })}
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
