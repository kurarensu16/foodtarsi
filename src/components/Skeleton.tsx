interface SkeletonProps {
  className?: string;
  variant?: "text" | "card" | "image" | "circle" | "title";
  width?: string;
  height?: string;
}

export default function Skeleton({ className = "", variant = "text", width, height }: SkeletonProps) {
  const baseClass = "animate-pulse bg-surface-container-high rounded";

  const variantClass = {
    text: "h-4 w-full",
    title: "h-6 w-3/4",
    card: "h-32 w-full rounded-2xl",
    image: "h-44 w-full rounded-xl",
    circle: "h-12 w-12 rounded-full",
  }[variant];

  return (
    <div
      className={`${baseClass} ${variantClass} ${className}`}
      style={{ width, height }}
    />
  );
}

export function RestaurantCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <Skeleton variant="image" />
      <div className="p-4 space-y-3">
        <Skeleton variant="title" />
        <Skeleton variant="text" width="60%" />
        <div className="flex gap-4 pt-3 border-t border-outline-variant/20">
          <Skeleton variant="text" width="80px" />
          <Skeleton variant="text" width="60px" />
        </div>
      </div>
    </div>
  );
}

export function MenuItemSkeleton() {
  return (
    <div className="card p-3 flex gap-3">
      <Skeleton variant="image" className="w-20 h-20 !rounded-lg flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton variant="title" className="!h-5" />
        <Skeleton variant="text" width="70%" />
        <Skeleton variant="text" width="40%" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <Skeleton variant="title" className="!h-8" />
      <div className="flex gap-2">
        <Skeleton variant="text" width="80px" className="!rounded-full !h-8" />
        <Skeleton variant="text" width="100px" className="!rounded-full !h-8" />
        <Skeleton variant="text" width="70px" className="!rounded-full !h-8" />
      </div>
      <div className="space-y-4">
        <RestaurantCardSkeleton />
        <RestaurantCardSkeleton />
        <RestaurantCardSkeleton />
      </div>
    </div>
  );
}