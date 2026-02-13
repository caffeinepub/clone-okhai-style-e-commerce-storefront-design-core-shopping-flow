import { useParams, useNavigate } from '@tanstack/react-router';
import { useProduct } from '@/hooks/useCatalog';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/products/$productId' });
  const navigate = useNavigate();
  const { data: product, isLoading, isError, error } = useProduct(productId);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    if (!product) return;

    addItem({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      imageUrl: product.imageUrl,
      quantity: 1,
    });

    toast.success('Added to cart', {
      description: `${product.name} has been added to your cart.`,
    });
  };

  if (isLoading) {
    return (
      <div className="container px-4 py-8 md:py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="container px-4 py-8 md:py-12">
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-8 text-center">
          <p className="mb-2 font-semibold text-destructive">Product not found or failed to load</p>
          <p className="mb-4 text-sm text-destructive/80">
            {error instanceof Error ? error.message : 'The product may not exist in the Google Sheet.'}
          </p>
          <Button onClick={() => navigate({ to: '/products' })} variant="outline">
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container px-4 py-8 md:py-12">
      <Button
        variant="ghost"
        className="mb-6 gap-2"
        onClick={() => navigate({ to: '/products' })}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Button>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        {/* Product Image */}
        <div className="overflow-hidden rounded-lg border bg-muted/30">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-4">
            <Badge variant="secondary" className="mb-3">
              {product.category}
            </Badge>
            <h1 className="mb-2 font-serif text-3xl font-bold md:text-4xl">{product.name}</h1>
            <p className="text-2xl font-semibold">${(Number(product.price) / 100).toFixed(2)}</p>
          </div>

          <div className="mb-6 border-t pt-6">
            <h2 className="mb-3 font-serif text-lg font-semibold">Description</h2>
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          <div className="mb-6 border-t pt-6">
            <h2 className="mb-3 font-serif text-lg font-semibold">Details</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Handcrafted with care</li>
              <li>• Sustainable materials</li>
              <li>• Supports artisan communities</li>
              <li>• Each piece is unique</li>
            </ul>
          </div>

          <div className="mt-auto">
            <Button size="lg" className="w-full gap-2" onClick={handleAddToCart}>
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
