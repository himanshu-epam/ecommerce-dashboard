import { useCart } from "../context/CartContext";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartSidebar = ({ isOpen, onClose }: CartSidebarProps) => {
  /**
   * Again — useCart() gives us direct access to global cart state.
   * This component is deeply nested, but it doesn't need props
   * passed from App. Context handles it.
   */
  const { items, removeFromCart, clearCart, totalPrice, totalItems } =
    useCart();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-gray-900 border-l border-gray-800 
                    z-50 transform transition-transform duration-300 ease-out flex flex-col
                    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <div>
            <h2 className="text-lg font-bold text-gray-100">Shopping Cart</h2>
            <p className="text-sm text-gray-500">
              {totalItems}
              {totalItems === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors duration-200 cursor-pointer"
            aria-label="Close cart"
          >
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <span className="text-5xl mb-4">🛒</span>
              <p className="text-lg font-medium">Your cart is empty</p>
              <p className="text-sm mt-1">Add some products to get started</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 bg-gray-800/50 border border-gray-700/40 
                           rounded-xl"
              >
                <span className="text-3xl">{item.image}</span>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-200 truncate">
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-400">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                </div>

                <span className="text-sm font-bold text-gray-200 whitespace-nowrap">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-1.5 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 
                             rounded-lg transition-colors duration-200 cursor-pointer"
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer — Total and actions */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 font-medium">Total</span>
              <span className="text-2xl font-bold text-gray-100">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={clearCart}
                className="flex-1 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 
                           font-medium rounded-xl transition-all duration-200 cursor-pointer"
              >
                Clear Cart
              </button>
              <button
                className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white 
                           font-semibold rounded-xl transition-all duration-200 
                           hover:shadow-lg hover:shadow-blue-500/25 cursor-pointer"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartSidebar;
