import { useState } from "react";
import { products } from "./data/products";
import { useProducts } from "./hooks/useProducts";

import Header from "./components/Header";
import ProductFilters from "./components/ProductFilters";
import ProductGrid from "./components/ProductGrid";
import CartSidebar from "./components/CartSidebar";

const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  /**
   * useProducts custom hook handles ALL filtering logic.
   * The component just receives ready-to-use values.
   *
   * Compare to doing this WITHOUT a custom hook — you'd have
   * search state, category state, useMemo for filtering, categories
   * extraction — all cluttering this component.
   *
   * With the hook, App stays clean and focused on LAYOUT.
   */
  const {
    search,
    setSearch,
    category,
    setCategory,
    categories,
    filteredProducts,
    resultCount,
    totalCount,
  } = useProducts(products);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Background effect */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 -z-10" />
      <div className="fixed top-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl -z-10" />
      <div className="fixed bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl -z-10" />

      <Header
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
        isCartOpen={isCartOpen}
      />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <ProductFilters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          resultCount={resultCount}
          totalCount={totalCount}
        />

        <ProductGrid products={filteredProducts} />
      </main>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default App;
