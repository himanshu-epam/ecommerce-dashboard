/** Represents a product in our store */
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

/**
 * A cart item extends Product with a quantity.
 * WHY separate from Product?
 * - A Product exists in the catalog regardless of the cart
 * - A CartItem is a Product + how many the user wants
 * - Clean separation of concerns
 */
export interface CartItem extends Product {
  quantity: number;
}
