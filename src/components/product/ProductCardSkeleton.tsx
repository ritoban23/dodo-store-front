"use client";

export function ProductCardSkeleton() {
  return (
    <div className="p-4 w-full sm:w-[260px] border border-border-tertiary bg-bg-primary rounded-lg flex flex-col animate-pulse">
      {/* Image skeleton */}
      <div className="relative overflow-hidden aspect-square w-full bg-bg-secondary rounded-lg mb-4" />

      {/* Content area */}
      <div className="flex flex-col bg-bg-primary gap-2 mt-2">
        {/* Title skeleton */}
        <div className="h-5 bg-bg-secondary rounded w-3/4" />

        {/* Price skeleton */}
        <div className="flex items-baseline gap-2">
          <div className="h-4 bg-bg-secondary rounded w-1/3" />
          <div className="h-3 bg-bg-secondary rounded w-1/4" />
        </div>
      </div>

      {/* Button skeleton */}
      <div className="h-10 bg-bg-secondary rounded-md mt-5 w-full" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 items-start gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={`skeleton-${i}`} />
      ))}
    </div>
  );
}
