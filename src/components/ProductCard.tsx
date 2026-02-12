import { useCart } from "../context/CartContext";
import type { Product } from "../types/types";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  /**
   * useCart() — accessing global cart state directly from this component.
   *
   * Without context, we'd need:
   * App → ProductGrid → ProductCard (passing addToCart through 2 levels)
   *
   * With context:
   * ProductCard just calls useCart() — done!
   */
  const { addToCart, items } = useCart();

  /** Check if this product is already in the cart */
  const cartItem = items.find((item) => item.id === product.id);
  const quantityInCart = cartItem?.quantity ?? 0;

  const categoryColors: Record<string, string> = {
    Electronics: "bg-blue-500/15 text-blue-400 border-blue-500/25",
    Sports: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
    Home: "bg-amber-500/15 text-amber-400 border-amber-500/25",
    Fashion: "bg-purple-500/15 text-purple-400 border-purple-500/25",
  };

  return (
    <div
      className="group flex flex-col bg-gray-800/40 border border-gray-700/40 rounded-2xl 
                 overflow-hidden transition-all duration-300 hover:border-gray-600/50 
                 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1"
    >
      {/* Product image area */}
      <div className="relative h-40 bg-gray-900/50 flex items-center justify-center">
        <span className="text-6xl transition-transform duration-300 group-hover:scale-110">
          {product.image}
        </span>

        {/* Quantity badge if in cart */}
        {quantityInCart > 0 && (
          <span
            className="absolute top-3 right-3 px-2.5 py-1 bg-blue-500 text-white text-xs 
                       font-bold rounded-full"
          >
            {quantityInCart} in cart
          </span>
        )}
      </div>

      {/* Product info */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Category badge */}
        <span
          className={`self-start px-2.5 py-1 text-xs font-medium rounded-full border
                     ${categoryColors[product.category] ?? "bg-gray-500/15 text-gray-400 border-gray-500/25"}`}
        >
          {product.category}
        </span>

        <h3 className="text-lg font-semibold text-gray-100 leading-tight">
          {product.name}
        </h3>

        <p className="text-sm text-gray-400 flex-1">{product.description}</p>

        {/* Price and Add button */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-700/30">
          <span className="text-xl font-bold text-gray-100">
            ${product.price.toFixed(2)}
          </span>

          <button
            onClick={() => addToCart(product)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold 
                       rounded-lg transition-all duration-200 active:scale-95 cursor-pointer
                       hover:shadow-lg hover:shadow-blue-500/25"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
