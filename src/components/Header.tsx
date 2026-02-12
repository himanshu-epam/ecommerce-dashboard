import { useCart } from "../context/CartContext";

interface HeaderProps {
  onCartToggle: () => void;
  isCartOpen: boolean;
}

/**
 * Header uses useCart() to read cart count.
 * Notice: we did NOT pass cart data as props from App.
 * The component reaches into context directly — no prop drilling!
 */
const Header = ({ onCartToggle, isCartOpen }: HeaderProps) => {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-30 bg-gray-950/80 backdrop-blur-md border-b border-gray-800/50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          🛍️ ShopDash
        </h1>

        <p className="hidden sm:block text-gray-500 text-sm">
          Day 4 — useContext + Custom Hooks + useMemo
        </p>

        {/* Cart button */}
        <button
          onClick={onCartToggle}
          className="relative p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-xl border 
                     border-gray-700/50 transition-all duration-200 hover:scale-105 
                     active:scale-95 cursor-pointer"
          aria-label={`${isCartOpen ? "Close" : "Open"} cart`}
        >
          <svg
            className="w-5 h-5 text-gray-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
            />
          </svg>

          {/* Badge — only shows when cart has items */}
          {totalItems > 0 && (
            <span
              className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs 
                         font-bold rounded-full flex items-center justify-center 
                         animate-[bounceIn_0.3s_ease-out]"
            >
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
