import { useQuery } from '@tanstack/react-query';
import type { Product } from '@/backend';
import {
  fetchGoogleSheetProducts,
  getCategoriesFromProducts,
  findProductById,
} from '@/lib/googleSheetCatalog';

/**
 * Fetch all products from Google Sheet.
 */
export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: fetchGoogleSheetProducts,
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    retry: 2,
  });
}

/**
 * Fetch a single product by ID from Google Sheet.
 */
export function useProduct(id: string) {
  const { data: products, ...rest } = useProducts();

  return {
    ...rest,
    data: products ? findProductById(products, id) : null,
  };
}

/**
 * Get unique categories derived from Google Sheet products.
 */
export function useCategories() {
  const { data: products, ...rest } = useProducts();

  return {
    ...rest,
    data: products ? getCategoriesFromProducts(products) : [],
  };
}
