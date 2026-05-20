import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { mockMenuData } from "./Restaurant";
import { notify } from "../utils/notifications";

const mockItems: Record<string, {
  name: string;
  description: string;
  price: string;
  restaurant: string;
  imageSrc: string;
  calories: string;
  prepTime: string;
}> = {
  "1": {
    name: "Margherita Pizza",
    description: "A classic Italian pizza featuring fresh mozzarella cheese, sweet basil leaves, and San Marzano tomato sauce on a perfectly baked crust. Simple yet delicious.",
    price: "₱420",
    restaurant: "Artisan Crust Pizzeria",
    imageSrc: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&h=600&fit=crop",
    calories: "850 kcal",
    prepTime: "15-20 min"
  },
  "2": {
    name: "Pepperoni Feast",
    description: "Double pepperoni pizza loaded with generous portions of spicy pepperoni and melted mozzarella cheese. Perfect for meat lovers.",
    price: "₱480",
    restaurant: "Artisan Crust Pizzeria",
    imageSrc: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop",
    calories: "950 kcal",
    prepTime: "15-20 min"
  },
  "5": {
    name: "Mediterranean Bowl",
    description: "A healthy bowl featuring fluffy quinoa, seasoned chickpeas, fresh cucumber, juicy tomatoes, and crumbled feta cheese with a light lemon dressing.",
    price: "₱320",
    restaurant: "The Green Bowl",
    imageSrc: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
    calories: "450 kcal",
    prepTime: "10-15 min"
  }
};

export default function MenuItem() {
  const params = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart, updateQuantity, getItemQuantity } = useCart();
  const [quantity, setQuantity] = useState(1);

  const findMenuItem = (id: string) => {
    if (mockItems[id]) {
      return mockItems[id];
    }
    for (const restaurantName of Object.keys(mockMenuData)) {
      const restaurant = mockMenuData[restaurantName];
      for (const category of restaurant.categories) {
        const found = category.items.find((i: any) => i.id.toString() === id);
        if (found) {
          return {
            name: found.name,
            description: found.description || "A mouthwatering selection prepared with locally-sourced premium ingredients and authentic traditional flavors.",
            price: found.price,
            restaurant: restaurantName,
            imageSrc: found.imageSrc || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
            calories: found.calories || "450 kcal",
            prepTime: restaurant.deliveryTime || "15-25 min"
          };
        }
      }
    }
    return null;
  };

  const item = findMenuItem(params.id || "");
  const itemInCart = isInCart(params.id || "");
  const currentCartQty = getItemQuantity(params.id || "");

  useEffect(() => {
    if (itemInCart && currentCartQty > 0) {
      setQuantity(currentCartQty);
    }
  }, [itemInCart, currentCartQty]);

  const parsedPrice = item ? parseFloat(item.price.replace('₱', '').replace(/,/g, '')) : 0;

  const handleQuantityIncrease = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    if (itemInCart) {
      updateQuantity(params.id || "", newQty);
      notify.success("Quantity updated in cart! 🛒");
    }
  };

  const handleQuantityDecrease = () => {
    if (quantity > 1) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      if (itemInCart) {
        updateQuantity(params.id || "", newQty);
        notify.success("Quantity updated in cart! 🛒");
      }
    }
  };

  const handleAddToCart = () => {
    if (item) {
      if (itemInCart) {
        navigate('/cart');
        return;
      }
      
      addToCart({
        id: params.id || "",
        name: item.name,
        price: parsedPrice,
        imageSrc: item.imageSrc,
        restaurant: item.restaurant,
        restaurantId: item.restaurant.toLowerCase().replace(/\s+/g, '-'),
        size: "regular"
      });
      
      if (quantity > 1) {
        updateQuantity(params.id || "", quantity);
      }
      
      notify.success(`${item.name} added to cart! 🎉`);
    }
  };

  if (!item) {
    return (
      <div className="min-h-screen bg-background text-on-surface flex items-center justify-center">
        <div className="text-center">
          <h1 className="headline-lg text-on-surface mb-4">Item Not Found</h1>
          <button onClick={() => navigate('/home')} className="btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <header className="w-full top-0 sticky z-40 shadow-sm bg-surface/80 backdrop-blur-md flex justify-between items-center px-6 py-4">
        <button onClick={() => navigate(-1)} className="text-on-surface-variant p-2 hover:bg-surface-container-high hover:text-primary transition-all duration-200 rounded-full cursor-pointer -ml-2">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="headline-md text-on-surface truncate">{item.name}</h1>
        <div className="w-10"></div>
      </header>

      <main className="pb-32">
        <div className="relative w-full h-64">
          <img
            src={item.imageSrc}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        <div className="px-6 -mt-12 relative z-10">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <h1 className="headline-lg text-on-surface mb-2">{item.name}</h1>
            <p className="body-md text-on-surface-variant mb-4">{item.restaurant}</p>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1 text-on-surface-variant">
                <i className="fa-solid fa-fire"></i>
                <span className="label-sm">{item.calories}</span>
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant">
                <i className="fa-solid fa-clock"></i>
                <span className="label-sm">{item.prepTime}</span>
              </div>
            </div>
            <p className="text-3xl text-primary font-bold">{item.price}</p>
          </div>

          <div className="card p-6 mb-6">
            <h2 className="label-lg text-on-surface mb-3">Description</h2>
            <p className="body-md text-on-surface-variant">{item.description}</p>
          </div>

          <div className="card p-6">
            <h2 className="label-lg text-on-surface mb-3">Special Instructions</h2>
            <textarea
              placeholder="Add a note (e.g., extra cheese, no onions)"
              className="input-field h-24 resize-none"
            ></textarea>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-surface/95 backdrop-blur-lg border-t border-outline-variant/30 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={handleQuantityDecrease}
            className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <i className="fa-solid fa-minus"></i>
          </button>
          <span className="headline-sm text-on-surface font-bold w-8 text-center">{quantity}</span>
          <button 
            onClick={handleQuantityIncrease}
            className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <i className="fa-solid fa-plus"></i>
          </button>
        </div>
        <button 
          onClick={handleAddToCart}
          className="btn-primary flex-1 flex items-center justify-center gap-2 cursor-pointer"
        >
          <i className="fa-solid fa-cart-shopping"></i>
          <span>{itemInCart ? `Go to Cart • ₱${(parsedPrice * quantity).toFixed(2)}` : `Add to Cart • ₱${(parsedPrice * quantity).toFixed(2)}`}</span>
        </button>
      </div>
    </div>
  );
}