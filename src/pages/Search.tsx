import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import RestaurantCard from "../components/RestaurantCard";
import { RESTAURANTS } from "../lib/images";
import { mockMenuData } from "./Restaurant";
import { saveSearchQuery, getRecentSearches, clearRecentSearches } from "../utils/search";
import { getFavorites, toggleFavorite } from "../utils/favorites";

const categories = ["All", "Pinoy Favorites", "Silog", "Pulutan", "Goto & Lugaw", "Desserts", "Drinks", "Rice Meals", "Gulay", "Merienda"];

type SearchTab = "restaurants" | "menu";

export default function Search() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeTab, setActiveTab] = useState<SearchTab>("restaurants");
  const [showRecent, setShowRecent] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(getFavorites);

  const handleToggleFavorite = (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    toggleFavorite(name);
    setFavorites(getFavorites());
  };

  const recentSearches = getRecentSearches();

  const allMenuItems = useMemo(() => {
    const items: {
      id: number;
      name: string;
      description: string;
      price: string;
      imageSrc: string;
      restaurantName: string;
      category: string;
    }[] = [];

    Object.entries(mockMenuData).forEach(([restaurantName, data]) => {
      data.categories.forEach((cat) => {
        cat.items.forEach((item: any) => {
          items.push({ ...item, restaurantName, category: cat.name });
        });
      });
    });

    return items;
  }, []);

  const filteredRestaurants = useMemo(() => {
    let filtered = RESTAURANTS;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q)
      );
    }
    if (selectedCategory !== "All") {
      filtered = filtered.filter((r) =>
        r.cuisine.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }
    return filtered;
  }, [searchQuery, selectedCategory]);

  const filteredMenuItems = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allMenuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.restaurantName.toLowerCase().includes(q)
    );
  }, [searchQuery, allMenuItems]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      saveSearchQuery(query.trim());
    }
  };

  const handleRecentClick = (query: string) => {
    handleSearch(query);
    setShowRecent(false);
  };

  const handleItemClick = (restaurantName: string) => {
    navigate(`/restaurant/${encodeURIComponent(restaurantName)}`);
  };

  const handleRestaurantClick = (restaurantName: string) => {
    handleItemClick(restaurantName);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface page-enter">
      <Header showBackButton backHref="/home" showFavorites={false} />
      <main className="pb-28 px-6 pt-4">
        <div className="relative mb-4">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-outline"></i>
          <input
            type="search"
            placeholder="Search restaurants or menu items"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => setShowRecent(true)}
            onBlur={() => setTimeout(() => setShowRecent(false), 200)}
            className="input-field pl-12"
          />

          {showRecent && !searchQuery && recentSearches.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg border border-outline-variant/20 z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant/20">
                <span className="label-sm text-on-surface-variant">Recent Searches</span>
                <button
                  onClick={clearRecentSearches}
                  className="label-sm text-primary hover:underline"
                >
                  Clear
                </button>
              </div>
              {recentSearches.map((query) => (
                <button
                  key={query}
                  onMouseDown={() => handleRecentClick(query)}
                  className="w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high transition-colors"
                >
                  <i className="fa-solid fa-clock-rotate-left text-outline"></i>
                  <span className="body-md text-on-surface">{query}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-4 mb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full label-lg transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-high text-on-surface-variant"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab("restaurants")}
            className={`flex-1 py-2 rounded-lg label-lg font-semibold transition-all ${
              activeTab === "restaurants"
                ? "bg-primary-container text-on-primary-container"
                : "text-on-surface-variant"
            }`}
          >
            Restaurants
          </button>
          <button
            onClick={() => setActiveTab("menu")}
            className={`flex-1 py-2 rounded-lg label-lg font-semibold transition-all ${
              activeTab === "menu"
                ? "bg-primary-container text-on-primary-container"
                : "text-on-surface-variant"
            }`}
          >
            Menu Items
            {searchQuery.trim() && (
              <span className="ml-1 text-sm">({filteredMenuItems.length})</span>
            )}
          </button>
        </div>

        {activeTab === "restaurants" ? (
          <>
            <h2 className="headline-md text-on-surface mb-4">
              {searchQuery
                ? `Restaurants for "${searchQuery}"`
                : "All Restaurants"}
            </h2>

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
                <i className="fa-solid fa-store text-6xl text-outline mb-4"></i>
                <h3 className="headline-md text-on-surface mb-2">
                  No restaurants found
                </h3>
                <p className="body-md text-on-surface-variant">
                  Try a different search term or category
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            <h2 className="headline-md text-on-surface mb-4">
              {searchQuery
                ? `Menu items for "${searchQuery}"`
                : "Browse all menu items"}
            </h2>

            {!searchQuery.trim() ? (
              <div className="text-center py-12">
                <i className="fa-solid fa-utensils text-6xl text-outline mb-4"></i>
                <h3 className="headline-md text-on-surface mb-2">
                  Search for menu items
                </h3>
                <p className="body-md text-on-surface-variant">
                  Type a dish name to find it across all restaurants
                </p>
              </div>
            ) : filteredMenuItems.length > 0 ? (
              <div className="space-y-3">
                {filteredMenuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.restaurantName)}
                    className="card p-3 flex gap-3 w-full text-left hover:border-primary/30 transition-all"
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="body-md text-on-surface font-semibold truncate">
                        {item.name}
                      </p>
                      <p className="label-sm text-on-surface-variant truncate">
                        {item.restaurantName}
                      </p>
                      <p className="label-sm text-on-surface-variant truncate mt-0.5">
                        {item.description}
                      </p>
                      <p className="text-lg text-primary font-bold mt-1">
                        {item.price}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <i className="fa-solid fa-magnifying-glass text-6xl text-outline mb-4"></i>
                <h3 className="headline-md text-on-surface mb-2">
                  No menu items found
                </h3>
                <p className="body-md text-on-surface-variant">
                  Try a different search term
                </p>
              </div>
            )}
          </>
        )}
      </main>
      <BottomNav />
    </div>
  );
}