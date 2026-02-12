import {
  createContext,
  useContext,
  useReducer,
  useMemo,
  type ReactNode,
} from "react";
import type { CartItem, Product } from "../types/types";

/**
 * STEP 1: Define the shape of our context.
 *
 * This interface describes WHAT the context provides to consumers.
 * Any component using this context will have access to these values.
 *
 * Angular Analogy: This is like defining the public API of a Service.
 * @Injectable({ providedIn: 'root' })
 * export class CartService {
 *   items: CartItem[];
 *   addToCart(product: Product): void;
 *   removeFromCart(productId: number): void;
 *   clearCart(): void;
 *   totalPrice: number;
 *   totalItems: number;
 * }
 */
interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
}

/**
 * STEP 2: Define reducer actions and the reducer function.
 *
 * We use useReducer (from Day 3!) because cart has multiple operations.
 */
type CartAction =
  | { type: "ADD_ITEM"; payload: Product }
  | { type: "REMOVE_ITEM"; payload: { id: number } }
  | { type: "CLEAR" };

const cartReducer = (state: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingIndex = state.findIndex(
        (item) => item.id === action.payload.id,
      );

      // If product already in cart, increase quantity
      if (existingIndex !== -1) {
        return state.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      // Otherwise, add as new item with quantity 1
      return [...state, { ...action.payload, quantity: 1 }];
    }

    case "REMOVE_ITEM":
      return state.filter((item) => item.id !== action.payload.id);

    case "CLEAR":
      return [];

    default:
      return state;
  }
};

/**
 * STEP 3: Create the Context.
 *
 * createContext creates a "container" that holds a value.
 * We initialize with `null` and type it as CartContextType | null
 * because the actual value is provided by the Provider below.
 */
const CartContext = createContext<CartContextType | null>(null);

/**
 * STEP 4: Create the Provider component.
 *
 * This component WRAPS parts of the app that need cart access.
 * It holds the actual state and provides it to all children.
 *
 * Angular Analogy:
 * This is like wrapping your app module with a provider:
 * providers: [CartService]
 *
 * Except in React, it's done via JSX wrapping:
 * <CartProvider>
 *   <App />
 * </CartProvider>
 */
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, dispatch] = useReducer(cartReducer, []);

  const addToCart = (product: Product) => {
    dispatch({ type: "ADD_ITEM", payload: product });
  };

  const removeFromCart = (productId: number) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id: productId } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR" });
  };

  /**
   * useMemo for totalPrice — only recalculates when items change.
   * Without this, total would recalculate on EVERY render of ANY child.
   */
  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  /**
   * useMemo on the entire context value object.
   * WHY? Without this, a new object is created every render,
   * which would cause ALL context consumers to re-render.
   */
  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      clearCart,
      totalPrice,
      totalItems,
    }),
    [items, totalPrice, totalItems],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

/**
 * STEP 5: Custom hook to consume the context.
 *
 * WHY a custom hook instead of using useContext directly?
 * 1. Cleaner API: useCart() vs useContext(CartContext)
 * 2. Null safety: Throws a helpful error if used outside Provider
 * 3. Single import: Components just import useCart, not CartContext
 *
 * Angular Analogy: Like creating a facade service that simplifies injection.
 */
export const useCart = (): CartContextType => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used within a <CartProvider>. " +
        "Wrap your app with <CartProvider> in main.tsx.",
    );
  }

  return context;
};
