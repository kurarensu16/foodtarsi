interface RestaurantCardProps {
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
  imageSrc: string;
  imageAlt: string;
  onClick?: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: (e: React.MouseEvent) => void;
}

export default function RestaurantCard({
  name,
  cuisine,
  rating,
  deliveryTime,
  deliveryFee,
  imageSrc,
  imageAlt,
  onClick,
  isFavorite,
  onToggleFavorite,
}: RestaurantCardProps) {
  return (
    <button
      className="card card-elevated group cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-primary/30 active:scale-[0.99] text-left w-full"
      onClick={onClick}
      type="button"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          alt={imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={imageSrc}
        />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <i className="fa-solid fa-star text-secondary-container text-lg"></i>
          <span className="label-lg text-on-surface font-semibold">
            {rating}
          </span>
        </div>
        {onToggleFavorite && (
          <button
            onClick={onToggleFavorite}
            className="absolute top-3 left-3 w-8 h-8 bg-white/95 rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform z-10"
          >
            <i className={`fa-solid fa-heart ${isFavorite ? "text-error" : "text-outline"}`}></i>
          </button>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h4 className="headline-md text-on-surface">{name}</h4>
            <p className="body-md text-on-surface-variant">{cuisine}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 pt-3 border-t border-outline-variant/20">
          <div className="flex items-center gap-1.5 text-on-surface-variant">
            <i className="fa-solid fa-clock text-lg"></i>
            <span className="label-sm">{deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1.5 text-on-surface-variant">
            <i className="fa-solid fa-motorcycle text-lg"></i>
            <span className="label-sm">{deliveryFee}</span>
          </div>
        </div>
      </div>
    </button>
  );
}