import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import RestaurantCard from "../components/RestaurantCard";
import { RESTAURANTS } from "../lib/images";
import { getFavorites, toggleFavorite } from "../utils/favorites";

const categories = ["All", "Pinoy Favorites", "Silog", "Pulutan", "Goto & Lugaw", "Desserts", "Drinks", "Rice Meals", "Gulay", "Merienda"];

const mockSearchSuggestions = [
  "Adobo", "Sinigang", "Lechon", "Lumpia", "Halo-Halo", "Pancit",
  "Tapsilog", "BBQ", "Ginataan", "Kaldereta", "Menudo", "Bibingka",
  "Goto", "Empanada", "Silog", "Pinoy", "Pinoy favorites", "Merienda"
];

export default function HomeFeed() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const [favorites, setFavorites] = useState<string[]>(getFavorites);

  const handleToggleFavorite = (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    toggleFavorite(name);
    setFavorites(getFavorites());
  };

  const handleRestaurantClick = (restaurantName: string) => {
    navigate(`/restaurant/${encodeURIComponent(restaurantName)}`);
  };

  const filteredRestaurants = useMemo(() => {
    let filtered = RESTAURANTS;
    if (searchQuery.trim()) {
      filtered = filtered.filter(restaurant =>
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory !== "All") {
      filtered = filtered.filter(restaurant =>
        restaurant.cuisine.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }
    return filtered;
  }, [searchQuery, selectedCategory]);

  const filteredSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return mockSearchSuggestions.filter(suggestion =>
      suggestion.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 8);
  }, [searchQuery]);

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || filteredSuggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedSuggestionIndex(prev =>
          prev < filteredSuggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedSuggestionIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedSuggestionIndex >= 0) {
          handleSuggestionClick(filteredSuggestions[selectedSuggestionIndex]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface page-enter">
      <Header />
      <main className="pb-28">
        <section className="px-6 mt-4">
          <div className="flex items-center gap-2 mb-4 cursor-pointer">
            <i className="fa-solid fa-location-dot text-primary"></i>
            <span className="label-lg text-on-surface-variant">
              Delivery to:{" "}
              <span className="text-on-surface font-bold">Campus</span>
            </span>
            <i className="fa-solid fa-chevron-down text-on-surface-variant"></i>
          </div>
          <div className="relative">
            <label htmlFor="search" className="sr-only">Search restaurants</label>
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none z-10"></i>
            <input
              id="search"
              className="input-field pl-12 cursor-text transition-all duration-200 focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="Search for food or restaurants"
              type="search"
              aria-label="Search restaurants"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
                setSelectedSuggestionIndex(-1);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              onKeyDown={handleKeyDown}
            />
            {showSuggestions && filteredSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg border border-outline-variant/20 z-50 overflow-hidden">
                {filteredSuggestions.map((suggestion, index) => (
                  <button
                    key={suggestion}
                    type="button"
                    onMouseDown={() => handleSuggestionClick(suggestion)}
                    className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${
                      index === selectedSuggestionIndex
                        ? 'bg-surface-container-high text-primary'
                        : 'hover:bg-surface-container-high text-on-surface'
                    }`}
                  >
                    <i className="fa-solid fa-magnifying-glass text-outline"></i>
                    <span className="label-md">{suggestion}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
        <section className="mt-8">
          <div className="flex overflow-x-auto hide-scrollbar gap-2 px-6 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`whitespace-nowrap px-5 py-2.5 rounded-full label-lg transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary text-on-primary shadow-md active:scale-95"
                    : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest active:scale-95"
                }`}
                type="button"
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
        <section className="px-6 mt-8">
          <div className="relative w-full h-52 rounded-2xl overflow-hidden shadow-md">
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
              alt="Featured Promotion - 50% Off Fresh Farm Bowls"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5">
              <span className="bg-secondary-container text-on-secondary-container w-fit px-3 py-1 rounded-lg label-sm mb-2 shadow-sm">
                PROMO
              </span>
              <h2 className="headline-md text-white drop-shadow-sm">50% Off Fresh Farm Bowls</h2>
              <p className="body-md text-white/90">Valid until this weekend only</p>
            </div>
          </div>
        </section>
        <section className="px-6 mt-8 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="headline-md text-on-surface">Popular Near You</h3>
            <button className="label-lg text-primary cursor-pointer hover:underline transition-all duration-200" type="button">
              See all
            </button>
          </div>
          {filteredRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.name}
                {...restaurant}
                onClick={() => handleRestaurantClick(restaurant.name)}
                isFavorite={favorites.includes(restaurant.name)}
                onToggleFavorite={(e) => handleToggleFavorite(e, restaurant.name)}
              />
            ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <i className="fa-solid fa-magnifying-glass text-6xl text-outline mb-4"></i>
              <h3 className="headline-md text-on-surface mb-2">No restaurants found</h3>
              <p className="body-md text-on-surface-variant">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </section>
      </main>
      <BottomNav />
    </div>
  );
}