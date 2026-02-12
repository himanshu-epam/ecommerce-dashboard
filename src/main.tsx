import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { CartProvider } from "./context/CartContext";

/**
 * CartProvider wraps the ENTIRE app.
 * Every component inside can now call useCart().
 *
 * Angular Analogy:
 * This is like providing a service at the root module level:
 * @NgModule({ providers: [CartService] })
 */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
);
