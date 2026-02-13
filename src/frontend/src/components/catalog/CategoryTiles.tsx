import { Link } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { useCategories } from '@/hooks/useCatalog';
import { Skeleton } from '@/components/ui/skeleton';

export default function CategoryTiles() {
  const { data: categories, isLoading, isError } = useCategories();

  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="aspect-square w-full" />
            <Skeleton className="h-6 w-3/4 mx-auto" />
          </div>
        ))}
      </div>
    );
  }

  if (isError || !categories || categories.length === 0) {
    return null;
  }

  // Use the same image for all categories (from assets)
  const categoryImage = '/assets/generated/category-tiles-set.dim_1200x1200.png';

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => (
        <Link 
          key={category} 
          to="/products" 
          search={{ category }}
          className="group"
        >
          <Card className="overflow-hidden transition-shadow hover:shadow-md">
            <CardContent className="p-0">
              <div className="aspect-square overflow-hidden bg-muted/30">
                <img
                  src={categoryImage}
                  alt={category}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-serif text-lg font-semibold group-hover:text-primary">
                  {category}
                </h3>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
