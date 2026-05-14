import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { useCart } from "../contexts/CartContext";
import { notify } from "../utils/notifications";

export const mockMenuData: Record<
  string,
  {
    cuisine: string;
    rating: number;
    deliveryTime: string;
    deliveryFee: string;
    imageSrc: string;
    categories: { name: string; items: any[] }[];
  }
> = {
  "Lumpia ni Lola": {
    cuisine: "Lumpia • Snacks • Turon",
    rating: 4.7,
    deliveryTime: "15-25 min",
    deliveryFee: "₱25 fee",
    imageSrc: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop",
    categories: [
      {
        name: "Pinakamamili",
        items: [
          { id: 1, name: "Lumpia Shanghai", description: "Crispy pork spring rolls with sweet chili sauce", price: "₱120", imageSrc: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop", isPopular: true },
          { id: 2, name: "Turon", description: "Crispy banana lumpia with caramelized sugar", price: "₱80", imageSrc: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=200&h=200&fit=crop", isPopular: true },
          { id: 3, name: "Lumpia Ubeng", description: "Sweet potato and jicama spring rolls", price: "₱100", imageSrc: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop", isPopular: true },
        ],
      },
      {
        name: "Lumpia",
        items: [
          { id: 4, name: "Lumpia Fresca", description: "Fresh vegetable lumpia with peanut sauce", price: "₱90", imageSrc: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop" },
          { id: 5, name: "Lumpia Paksiw", description: "Sweet and sour pork lumpia", price: "₱110", imageSrc: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop" },
          { id: 6, name: "Egg Lumpia", description: "Egg-wrapped spring rolls with garlic sauce", price: "₱95", imageSrc: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Cue & Tuyo",
        items: [
          { id: 7, name: "Camote Cue", description: "Crispy caramelized sweet potato", price: "₱50", imageSrc: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=200&h=200&fit=crop" },
          { id: 8, name: "Banana Cue", description: "Crispy sugar-coated banana on stick", price: "₱40", imageSrc: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=200&h=200&fit=crop" },
          { id: 9, name: "Tostada", description: "Crispy toast with various toppings", price: "₱60", imageSrc: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
  "Sinangag Express": {
    cuisine: "Silog • Tapa • Sinangag",
    rating: 4.5,
    deliveryTime: "20-35 min",
    deliveryFee: "₱30 fee",
    imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=400&h=300&fit=crop",
    categories: [
      {
        name: "Silog Selection",
        items: [
          { id: 10, name: "Tapsilog", description: "Cured beef tapa with garlic rice and egg", price: "₱180", imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=200&h=200&fit=crop", isPopular: true },
          { id: 11, name: "Longganisang Logoc", description: "Philippine sausage with garlic rice and egg", price: "₱150", imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=200&h=200&fit=crop", isPopular: true },
          { id: 12, name: "Bangus Sinangag", description: "Milkfish deboned with garlic rice and egg", price: "₱165", imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=200&h=200&fit=crop", isPopular: true },
          { id: 13, name: "Tocilog", description: "Sweet cured pork with garlic rice and egg", price: "₱140", imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Silog na Baboy",
        items: [
          { id: 14, name: "Pork Sinangag", description: "Grilled pork with garlic rice and egg", price: "₱155", imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=200&h=200&fit=crop" },
          { id: 15, name: "Lechon Sinangag", description: "Lechon with garlic rice and egg", price: "₱220", imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=200&h=200&fit=crop" },
          { id: 16, name: "Bacon Sinangag", description: "Crispy bacon with garlic rice and egg", price: "₱145", imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Extras",
        items: [
          { id: 17, name: "Itlog na Maulat", description: "Scrambled egg with tomatoes and onions", price: "₱50", imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=200&h=200&fit=crop" },
          { id: 18, name: "Sinangag na Kanin", description: "Garlic fried rice (solo)", price: "₱40", imageSrc: "https://images.unsplash.com/photo-1617093727343-374698b08b2c?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
  "Pinoy BBQ House": {
    cuisine: "BBQ • Inihaw • Skewers",
    rating: 4.6,
    deliveryTime: "25-40 min",
    deliveryFee: "₱35 fee",
    imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&h=300&fit=crop",
    categories: [
      {
        name: "BBQ Variants",
        items: [
          { id: 19, name: "Pork BBQ", description: "Sweet and savory pork skewers (5 sticks)", price: "₱150", imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop", isPopular: true },
          { id: 20, name: "Chicken BBQ", description: "Marinated chicken skewers (5 sticks)", price: "₱140", imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop", isPopular: true },
          { id: 21, name: "BBQ Spareribs", description: "C肥肉 pork ribs with special sauce", price: "₱280", imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop", isPopular: true },
        ],
      },
      {
        name: "Inihaw",
        items: [
          { id: 22, name: "Inihaw na Bangus", description: "Grilled milkfish stuffed with tomatoes", price: "₱250", imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop" },
          { id: 23, name: "Chicken Inihaw", description: "Grilled chicken with charcoal flavor", price: "₱180", imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop" },
          { id: 24, name: "Pork Liempo", description: "Grilled pork belly with crispy skin", price: "₱200", imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Street Favorites",
        items: [
          { id: 25, name: "Isaw Manok", description: "Chicken intestine skewers (5 pcs)", price: "₱80", imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop" },
          { id: 26, name: "Hotdog sa Tisa", description: "Grilled hotdog on clay pot", price: "₱60", imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop" },
          { id: 27, name: "Sizzling Sisig", description: "Sizzling pork sisig with egg", price: "₱180", imageSrc: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
  "Ginataan Kingdom": {
    cuisine: "Ginataan • Coconut • Spicy",
    rating: 4.4,
    deliveryTime: "30-45 min",
    deliveryFee: "₱40 fee",
    imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&h=300&fit=crop",
    categories: [
      {
        name: "Ginataan Specials",
        items: [
          { id: 28, name: "Ginataang Langka", description: "Young jackfruit in coconut milk", price: "₱180", imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=200&h=200&fit=crop", isPopular: true },
          { id: 29, name: "Ginataang Tilapia", description: "Tilapia fish in coconut milk", price: "₱160", imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=200&h=200&fit=crop", isPopular: true },
          { id: 30, name: "Ginataang Shrimp", description: "Shrimp in creamy coconut sauce", price: "₱220", imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=200&h=200&fit=crop", isPopular: true },
          { id: 31, name: "Ginataang Paksiw", description: "Fish in sour coconut stew", price: "₱170", imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Coconut Dishes",
        items: [
          { id: 32, name: "Ginataang Crab", description: "Crab in rich coconut milk", price: "₱350", imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=200&h=200&fit=crop" },
          { id: 33, name: "Ginataang Squash", description: "Squash in coconut cream", price: "₱120", imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=200&h=200&fit=crop" },
          { id: 34, name: "Ginataang Bagoong", description: "Shrimp paste in coconut milk", price: "₱140", imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Curry & Spicy",
        items: [
          { id: 35, name: "Coconut Curry", description: "Chicken in coconut curry sauce", price: "₱190", imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=200&h=200&fit=crop" },
          { id: 36, name: "Spicy Ginataan", description: "Spicy pork in coconut milk", price: "₱175", imageSrc: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
  "Pancit Canton": {
    cuisine: "Noodles • Canton • Bihon",
    rating: 4.3,
    deliveryTime: "20-35 min",
    deliveryFee: "₱30 fee",
    imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=400&h=300&fit=crop",
    categories: [
      {
        name: "Pancit Collection",
        items: [
          { id: 37, name: "Pancit Canton", description: "Stir-fried egg noodles with vegetables", price: "₱140", imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=200&h=200&fit=crop", isPopular: true },
          { id: 38, name: "Pancit Malabon", description: "Thick noodles with shrimp and egg", price: "₱160", imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=200&h=200&fit=crop", isPopular: true },
          { id: 39, name: "Pancit Bihon", description: "Rice noodles with soy sauce", price: "₱130", imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=200&h=200&fit=crop", isPopular: true },
          { id: 40, name: "Sotanghon", description: "Glass noodles with chicken", price: "₱135", imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Merienda Noodles",
        items: [
          { id: 41, name: "Laing", description: "Taro leaves in coconut milk with noodles", price: "₱150", imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=200&h=200&fit=crop" },
          { id: 42, name: "Misua", description: "Thin wheat noodles in broth", price: "₱110", imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=200&h=200&fit=crop" },
          { id: 43, name: "Bihon Guisado", description: "Stir-fried rice noodles with pork", price: "₱125", imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Extras",
        items: [
          { id: 44, name: "Canton Guisado", description: "Stir-fried canton with meat", price: "₱145", imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=200&h=200&fit=crop" },
          { id: 45, name: "Pancit Cabbage", description: "Noodles with cabbage and shrimp", price: "₱120", imageSrc: "https://images.unsplash.com/photo-1585032226651-759b368d9166?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
  "Lechon Republic": {
    cuisine: "Lechon • Kawali • Sisdal",
    rating: 4.8,
    deliveryTime: "35-50 min",
    deliveryFee: "₱50 fee",
    imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=400&h=300&fit=crop",
    categories: [
      {
        name: "Lechon Favorites",
        items: [
          { id: 46, name: "Lechon Kawali", description: "Crispy pork belly with liver sauce", price: "₱280", imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=200&h=200&fit=crop", isPopular: true },
          { id: 47, name: "Lechon Belly", description: "Roasted pork belly with crispy skin", price: "₱320", imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=200&h=200&fit=crop", isPopular: true },
          { id: 48, name: "Sisdal na Baboy", description: "Pork with crushed rice on top", price: "₱250", imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=200&h=200&fit=crop", isPopular: true },
          { id: 49, name: "Crispy Pata", description: "Crispy pork knuckle", price: "₱380", imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Lechon Parts",
        items: [
          { id: 50, name: "Lechon Head", description: "Whole roasted pig (order ahead)", price: "₱3500", imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=200&h=200&fit=crop" },
          { id: 51, name: "Lechon Belly Slice", description: "1/4 kilo of lechon belly", price: "₱200", imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=200&h=200&fit=crop" },
          { id: 52, name: "Lechon Sauce", description: "Lechon gravy (side order)", price: "₱40", imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Crispy Specials",
        items: [
          { id: 53, name: "Chicharon Bulaklak", description: "Flower-shaped pork rinds", price: "₱180", imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=200&h=200&fit=crop" },
          { id: 54, name: "Hamonada", description: "Sweet glazed pork roast", price: "₱270", imageSrc: "https://images.unsplash.com/photo-1604908176997-125f25cc6f03?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
  "Carinderiya Tara": {
    cuisine: "Home-cook • Classic • Traditional",
    rating: 4.5,
    deliveryTime: "30-45 min",
    deliveryFee: "₱35 fee",
    imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    categories: [
      {
        name: "Pinoy Classics",
        items: [
          { id: 55, name: "Chicken Adobo", description: "Soy-vinegar braised chicken", price: "₱180", imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop", isPopular: true },
          { id: 56, name: "Sinigang na Baboy", description: "Sour pork soup with vegetables", price: "₱210", imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop", isPopular: true },
          { id: 57, name: "Kaldereta", description: "Spicy beef stew in tomato sauce", price: "₱220", imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop", isPopular: true },
          { id: 58, name: "Menudo", description: "Pork and liver stew with potatoes", price: "₱180", imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "More Stews",
        items: [
          { id: 59, name: "Afritada", description: "Chicken stew in tomato sauce", price: "₱170", imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop" },
          { id: 60, name: "Pochero", description: "Beef in tomato sauce with plantains", price: "₱200", imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop" },
          { id: 61, name: "Mechado", description: "Beef marinated in soy and citrus", price: "₱190", imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "With Rice",
        items: [
          { id: 62, name: "Adobo with Rice", description: "Chicken adobo with steamed rice", price: "₱200", imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop" },
          { id: 63, name: "Sinigang with Rice", description: "Sinigang with steamed rice", price: "₱230", imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
  "Halo-Halo Paradise": {
    cuisine: "Desserts • Shakes • Sweet",
    rating: 4.7,
    deliveryTime: "15-25 min",
    deliveryFee: "Free",
    imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=400&h=300&fit=crop",
    categories: [
      {
        name: "Halo-Halo Specials",
        items: [
          { id: 64, name: "Halo-Halo Supreme", description: "Shaved ice with 12+ toppings and milk", price: "₱180", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop", isPopular: true },
          { id: 65, name: "Halo-Halo Special", description: "Shaved ice with 8 toppings", price: "₱140", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop", isPopular: true },
          { id: 66, name: "Halo-Halo Leche Flan", description: "Halo-halo topped with leche flan", price: "₱160", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop", isPopular: true },
        ],
      },
      {
        name: "Kakanin & Desserts",
        items: [
          { id: 67, name: "Leche Flan", description: "Caramelized milk custard", price: "₱80", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop" },
          { id: 68, name: "Sapin-Sapin", description: "Layered purple sticky rice dessert", price: "₱90", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop" },
          { id: 69, name: "Bibingka", description: "Rice cake with cheese and coconut", price: "₱70", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop" },
          { id: 70, name: "Maja Blanca", description: "Coconut milk pudding", price: "₱65", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Drinks",
        items: [
          { id: 71, name: "Mais con Yelo", description: "Shaved ice with sweet corn and milk", price: "₱100", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop" },
          { id: 72, name: "Buko Pandan", description: "Young coconut with pandan jelly", price: "₱90", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop" },
          { id: 73, name: "Milktea", description: "Filipino-style milk tea", price: "₱110", imageSrc: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
  "Meryenda Mode": {
    cuisine: "Snacks • Pastries • Street Food",
    rating: 4.4,
    deliveryTime: "15-30 min",
    deliveryFee: "₱20 fee",
    imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
    categories: [
      {
        name: "Sweet Snacks",
        items: [
          { id: 74, name: "Banana Cue", description: "Sugar-coated fried banana on stick", price: "₱35", imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop", isPopular: true },
          { id: 75, name: "Peanut Butter", description: "Bread with peanut butter filling", price: "₱30", imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop", isPopular: true },
          { id: 76, name: "Spanish Bread", description: "Soft bread with butter and sugar", price: "₱25", imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop", isPopular: true },
        ],
      },
      {
        name: "Savory Pastries",
        items: [
          { id: 77, name: "Empanada", description: "Fried pastry with meat filling", price: "₱40", imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop" },
          { id: 78, name: "Piaya", description: "Flat sweet bread with muscovado", price: "₱35", imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop" },
          { id: 79, name: "Pandebong Puti", description: "White braided bread", price: "₱30", imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop" },
          { id: 80, name: "Cheesy Bread", description: "Bread stuffed with cheese", price: "₱45", imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Street Favorites",
        items: [
          { id: 81, name: "Ukoy", description: "Shrimp and vegetable fritter", price: "₱50", imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop" },
          { id: 82, name: "Tuyo na Tiwala", description: "Dried fish with tomatoes", price: "₱60", imageSrc: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
  "Mangkok": {
    cuisine: "Lugaw • Goto • Arroz",
    rating: 4.3,
    deliveryTime: "20-35 min",
    deliveryFee: "₱25 fee",
    imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=400&h=300&fit=crop",
    categories: [
      {
        name: "Lugaw Collection",
        items: [
          { id: 83, name: "Goto ng Tiyangge", description: "Beef tripe porridge with egg", price: "₱140", imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop", isPopular: true },
          { id: 84, name: "Arroz Caldo", description: "Chicken and ginger rice porridge", price: "₱120", imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop", isPopular: true },
          { id: 85, name: "Mangkok na Lugaw", description: "Plain rice porridge in mangkok", price: "₱80", imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop", isPopular: true },
        ],
      },
      {
        name: "Rice Dishes",
        items: [
          { id: 86, name: "Kanin na Malagkit", description: "Sticky rice with coconut", price: "₱90", imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop" },
          { id: 87, name: "Arroz na Tela", description: "Rice wrapped in banana leaf", price: "₱70", imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop" },
          { id: 88, name: "Paksiw na Isda", description: "Steamed fish with ginger", price: "₱150", imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop" },
        ],
      },
      {
        name: "Soup & Meryenda",
        items: [
          { id: 89, name: "Lomi", description: "Thick noodle soup with pork", price: "₱130", imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop" },
          { id: 90, name: "Batchoy", description: "Pork and shrimp noodle soup", price: "₱140", imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop" },
          { id: 91, name: "Pancit Lomi", description: "Stir-fried thick noodles", price: "₱125", imageSrc: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=200&h=200&fit=crop" },
        ],
      },
    ],
  },
};

export default function Restaurant() {
  const params = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const restaurantName = decodeURIComponent(params.name || "");
  const restaurantData = mockMenuData[restaurantName];

  if (!restaurantData) {
    return (
      <div className="min-h-screen bg-background text-on-surface flex items-center justify-center">
        <div className="text-center">
          <h1 className="headline-lg text-on-surface mb-4">
            Restaurant Not Found
          </h1>
          <button onClick={() => navigate("/home")} className="btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id.toString(),
      name: item.name,
      price: parseFloat(item.price.replace('₱', '')),
      imageSrc: item.imageSrc,
      restaurant: restaurantName,
      restaurantId: restaurantName.toLowerCase().replace(/\s+/g, '-'),
    });
    notify.success(`${item.name} added to cart`);
  };

  const handleItemClick = (item: any) => {
    navigate(`/menu-item/${item.id}`);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/home" />
      <main className="pb-28">
        <div className="relative">
          <div className="relative w-full h-48">
            <img
              src={restaurantData.imageSrc}
              alt={restaurantName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="px-6 -mt-8 relative z-10">
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h1 className="headline-lg text-on-surface mb-2">
                {restaurantName}
              </h1>
              <p className="body-md text-on-surface-variant mb-3">
                {restaurantData.cuisine}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <i className="fa-solid fa-star text-secondary-container text-lg"></i>
                  <span className="label-lg text-on-surface font-semibold">
                    {restaurantData.rating}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-on-surface-variant">
                  <i className="fa-solid fa-clock text-lg"></i>
                  <span className="label-sm">
                    {restaurantData.deliveryTime}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-on-surface-variant">
                  <i className="fa-solid fa-motorcycle text-lg"></i>
                  <span className="label-sm">
                    {restaurantData.deliveryFee}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 mt-6 space-y-6">
          {restaurantData.categories.map((category, categoryIndex) => (
            <section key={categoryIndex}>
              <h2 className="headline-md text-on-surface mb-4">
                {category.name}
              </h2>
              <div className="space-y-3">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className="card p-3 flex gap-3 cursor-pointer hover:border-primary/30 transition-all"
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="body-md text-on-surface font-semibold">
                            {item.name}
                          </h3>
                          {item.isPopular && (
                            <span className="bg-secondary-container text-on-secondary-container text-xs px-2 py-0.5 rounded-full">
                              Popular
                            </span>
                          )}
                        </div>
                        <p className="label-sm text-on-surface-variant line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                      <p className="text-lg text-primary font-bold">
                        {item.price}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(item);
                      }}
                      className="absolute -bottom-2 -right-2 bg-primary text-on-primary w-8 h-8 rounded-full flex items-center justify-center shadow-md hover:bg-primary-hover active:scale-95 transition-all"
                    >
                      <i className="fa-solid fa-plus text-lg"></i>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}