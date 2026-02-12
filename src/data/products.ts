import type { Product } from "../types/types";

/**
 * Mock product data.
 * In a real app, this would come from an API via useEffect + fetch.
 * We keep it separate so swapping to real API later is easy.
 */
export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    category: "Electronics",
    image: "🎧",
    description: "Premium noise-cancelling wireless headphones",
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 129.99,
    category: "Sports",
    image: "👟",
    description: "Lightweight and comfortable running shoes",
  },
  {
    id: 3,
    name: "Coffee Maker",
    price: 49.99,
    category: "Home",
    image: "☕",
    description: "Programmable drip coffee maker",
  },
  {
    id: 4,
    name: "Backpack",
    price: 59.99,
    category: "Fashion",
    image: "🎒",
    description: "Water-resistant travel backpack",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 149.99,
    category: "Electronics",
    image: "⌨️",
    description: "RGB mechanical keyboard with blue switches",
  },
  {
    id: 6,
    name: "Yoga Mat",
    price: 29.99,
    category: "Sports",
    image: "🧘",
    description: "Non-slip eco-friendly yoga mat",
  },
  {
    id: 7,
    name: "Desk Lamp",
    price: 39.99,
    category: "Home",
    image: "💡",
    description: "LED desk lamp with adjustable brightness",
  },
  {
    id: 8,
    name: "Sunglasses",
    price: 89.99,
    category: "Fashion",
    image: "🕶️",
    description: "Polarized UV protection sunglasses",
  },
  {
    id: 9,
    name: "Portable Speaker",
    price: 69.99,
    category: "Electronics",
    image: "🔊",
    description: "Waterproof Bluetooth portable speaker",
  },
  {
    id: 10,
    name: "Water Bottle",
    price: 24.99,
    category: "Sports",
    image: "🧴",
    description: "Insulated stainless steel water bottle",
  },
  {
    id: 11,
    name: "Scented Candle",
    price: 19.99,
    category: "Home",
    image: "🕯️",
    description: "Natural soy wax lavender scented candle",
  },
  {
    id: 12,
    name: "Leather Wallet",
    price: 44.99,
    category: "Fashion",
    image: "👛",
    description: "Genuine leather bifold wallet",
  },
];
