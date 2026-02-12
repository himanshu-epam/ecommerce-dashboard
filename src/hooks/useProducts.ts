import { useState, useMemo } from "react";
import type { Product } from "../types/types";

/**
 * Custom Hook: useProducts
 *
 * WHY a custom hook?
 * ==================
 * This hook encapsulates ALL product filtering logic:
 * - Search by name
 * - Filter by category
 * - Memoized filtered results
 *
 * Without this hook, filtering logic would be mixed into the component's JSX,
 * making it harder to read, test, and reuse.
 *
 * RULES OF CUSTOM HOOKS:
 * 1. Name MUST start with "use" — React enforces this
 * 2. Can call other hooks inside (useState, useMemo, etc.)
 * 3. Returns whatever the consumer needs (state + setters + computed values)
 *
 * Angular Analogy:
 * This is like an Angular Service that manages filter state:
 *
 * @Injectable()
 * export class ProductFilterService {
 *   private search$ = new BehaviorSubject('');
 *   private category$ = new BehaviorSubject('all');
 *   filteredProducts$ = combineLatest([...]).pipe(map(...));
 * }
 *
 * But in React, it's a function that uses hooks — simpler syntax, same idea.
 */
export const useProducts = (products: Product[]) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  /**
   * Extract unique categories from products.
   * useMemo because products array is static — no need to recalculate.
   */
  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category))];
    return ["all", ...unique.sort()];
  }, [products]);

  /**
   * Filtered products — the main output of this hook.
   *
   * useMemo ensures this only recalculates when search, category,
   * or products change — NOT on every render.
   *
   * Imagine 10,000 products — filtering on every keystroke without
   * memoization would be noticeably slow. With useMemo, it only
   * runs when the inputs actually change.
   */
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesCategory =
        category === "all" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  /** Count for showing "X of Y products" */
  const resultCount = filteredProducts.length;
  const totalCount = products.length;

  return {
    search,
    setSearch,
    category,
    setCategory,
    categories,
    filteredProducts,
    resultCount,
    totalCount,
  };
};
