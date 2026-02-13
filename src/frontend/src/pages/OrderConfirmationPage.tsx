import { useParams, Link } from '@tanstack/react-router';
import { useOrder } from '@/hooks/useOrders';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { CheckCircle2 } from 'lucide-react';
import { useProduct } from '@/hooks/useCatalog';

export default function OrderConfirmationPage() {
  const { orderId } = useParams({ from: '/order-confirmation/$orderId' });
  const { data: order, isLoading, isError } = useOrder(orderId);
  const { data: product } = useProduct(order?.productId || '');

  if (isLoading) {
    return (
      <div className="container px-4 py-8 md:py-12">
        <div className="mx-auto max-w-2xl space-y-4">
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="container px-4 py-8 md:py-12">
        <div className="mx-auto max-w-2xl rounded-lg border border-destructive/50 bg-destructive/10 p-8 text-center">
          <p className="mb-4 text-destructive">Order not found or failed to load.</p>
          <Button asChild variant="outline">
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container px-4 py-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-green-600" />
          <h1 className="mb-2 font-serif text-3xl font-bold md:text-4xl">Order Confirmed!</h1>
          <p className="text-muted-foreground">
            Thank you for your order. We'll send you a confirmation email shortly.
          </p>
        </div>

        <div className="space-y-6">
          {/* Order Details */}
          <div className="rounded-lg border bg-muted/30 p-6">
            <h2 className="mb-4 font-serif text-xl font-semibold">Order Details</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order ID</span>
                <span className="font-medium">#{order.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customer Name</span>
                <span className="font-medium">{order.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping Address</span>
                <span className="font-medium text-right">{order.address}</span>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="rounded-lg border bg-muted/30 p-6">
            <h2 className="mb-4 font-serif text-xl font-semibold">Order Summary</h2>
            {product && (
              <div className="flex gap-4">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-20 w-20 rounded-lg border object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">Quantity: {order.quantity.toString()}</p>
                  <p className="mt-1 font-semibold">
                    ${((Number(product.price) * Number(order.quantity)) / 100).toFixed(2)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild className="flex-1">
              <Link to="/products">Continue Shopping</Link>
            </Button>
            <Button asChild variant="outline" className="flex-1">
              <Link to="/">Return Home</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
