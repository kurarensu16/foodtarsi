import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import RestaurantCard from "../components/RestaurantCard";
import { RESTAURANTS } from "../lib/images";
import { getFavorites, toggleFavorite } from "../utils/favorites";

export default function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<string[]>(getFavorites);

  const handleToggleFavorite = (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    toggleFavorite(name);
    setFavorites(getFavorites());
  };

  const favoriteRestaurants = RESTAURANTS.filter(r => favorites.includes(r.name));

  return (
    <div className="min-h-screen bg-background text-on-surface page-enter">
      <Header showBackButton backHref="/home" showFavorites={false} />
      <main className="pb-28 px-6 pt-4">
        <h1 className="headline-md text-on-surface mb-6">Your Favorites</h1>

        {favoriteRestaurants.length === 0 ? (
          <div className="text-center py-12">
            <i className="fa-regular fa-heart text-6xl text-outline mb-4"></i>
            <h3 className="headline-md text-on-surface mb-2">
              No favorites yet
            </h3>
            <p className="body-md text-on-surface-variant mb-6">
              Tap the heart icon on any restaurant to save it here
            </p>
            <button
              onClick={() => navigate("/home")}
              className="btn-primary"
            >
              Browse Restaurants
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="label-sm text-on-surface-variant">
              {favoriteRestaurants.length} saved
            </p>
            {favoriteRestaurants.map((restaurant) => (
              <div key={restaurant.name} className="relative">
                <RestaurantCard
                  {...restaurant}
                  onClick={() => navigate(`/restaurant/${encodeURIComponent(restaurant.name)}`)}
                  isFavorite={true}
                  onToggleFavorite={(e) => handleToggleFavorite(e, restaurant.name)}
                />
              </div>
            ))}
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
}