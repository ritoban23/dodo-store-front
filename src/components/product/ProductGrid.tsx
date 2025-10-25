import { ProductCard, ProductCardProps } from "./ProductCard";
import { ProductGridSkeleton } from "./ProductCardSkeleton";

interface ProductGridProps {
  title: string;
  products: ProductCardProps[];
  checkoutBaseUrl: string;
  isLoading?: boolean;
  skeletonCount?: number;
}

export function ProductGrid({
  title,
  products,
  checkoutBaseUrl,
  isLoading = false,
  skeletonCount = 4,
}: ProductGridProps) {
  // Empty state
  if (!isLoading && products.length === 0) {
    return (
      <>
        <h2 className="text-text-primary w-full mb-6 text-left font-display text-lg font-medium">
          {title}
        </h2>
        <div className="w-full rounded-lg border-2 border-dashed border-border-secondary p-12 text-center">
          <p className="text-text-secondary text-sm mb-2">No products available</p>
          <p className="text-text-tertiary text-xs">
            Check back later for new products
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <h2 className="text-text-primary w-full mb-6 text-left font-display text-lg font-medium">
        {title}
      </h2>
      {isLoading ? (
        <ProductGridSkeleton count={skeletonCount} />
      ) : (
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 items-start gap-6">
          {products.map((product, index) => (
            <ProductCard
              key={`${product.product_id}-${index}`}
              {...product}
              checkoutBaseUrl={checkoutBaseUrl}
            />
          ))}
        </div>
      )}
    </>
  );
} 