import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import ProductCard from '@/components/catalog/ProductCard';
import CategoryTiles from '@/components/catalog/CategoryTiles';
import { useProducts } from '@/hooks/useCatalog';
import { Skeleton } from '@/components/ui/skeleton';
import CatalogLoadError from '@/components/catalog/CatalogLoadError';

export default function HomePage() {
  const { data: products, isLoading, isError, error } = useProducts();

  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden md:h-[600px]">
        <img
          src="/assets/generated/hero-textile-banner.dim_1600x600.png"
          alt="Handcrafted textiles"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-background/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container px-4 text-center">
            <h1 className="mb-4 font-serif text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Timeless Elegance
              <br />
              Handcrafted Heritage
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Discover exquisite handcrafted textiles that celebrate India's rich artistic traditions and timeless beauty.
            </p>
            <Button asChild size="lg" className="gap-2">
              <Link to="/products">
                Explore Collection <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container px-4 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl">Shop by Collection</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Each collection showcases the finest traditional Indian craftsmanship, where heritage meets contemporary design.
          </p>
        </div>
        <CategoryTiles />
      </section>

      {/* Featured Products */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl">Featured Products</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Handpicked pieces that embody the essence of traditional artistry and refined elegance.
            </p>
          </div>

          {isLoading && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-square w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          )}

          {isError && (
            <CatalogLoadError error={error} />
          )}

          {!isLoading && !isError && featuredProducts.length === 0 && (
            <div className="rounded-lg border bg-muted/30 p-8 text-center">
              <p className="text-muted-foreground">No products available. Please configure your Google Sheet.</p>
            </div>
          )}

          {!isLoading && !isError && featuredProducts.length > 0 && (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <div className="mt-12 text-center">
                <Button asChild variant="outline" size="lg">
                  <Link to="/products">View All Products</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Story Section */}
      <section className="container px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 font-serif text-3xl font-bold md:text-4xl">Our Story</h2>
          <p className="mb-4 text-lg text-muted-foreground">
            House of Abhilasha was born from a deep appreciation for India's textile heritage and the skilled artisans who keep these traditions alive. We partner with master craftspeople across the country, bringing their exceptional work to discerning customers who value authenticity and quality.
          </p>
          <p className="text-lg text-muted-foreground">
            Each piece in our collection represents hours of meticulous handwork, traditional techniques passed through generations, and a commitment to sustainable practices. When you choose House of Abhilasha, you're not just acquiring beautiful textiles—you're preserving cultural heritage and supporting artisan communities.
          </p>
        </div>
      </section>
    </div>
  );
}
