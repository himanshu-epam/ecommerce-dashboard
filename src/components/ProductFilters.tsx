interface ProductFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
  resultCount: number;
  totalCount: number;
}

/**
 * Pure presentational component — receives everything via props.
 * Doesn't know about useProducts hook or context.
 * This makes it highly reusable and testable.
 */
const ProductFilters = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  resultCount,
  totalCount,
}: ProductFiltersProps) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search input */}
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl 
                       text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 
                       focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
          />
        </div>

        {/* Category filter */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-2.5 text-sm font-medium rounded-xl border transition-all 
                         duration-200 capitalize cursor-pointer
                         ${
                           category === cat
                             ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20"
                             : "bg-gray-800/50 border-gray-700/50 text-gray-400 hover:border-gray-600/50 hover:text-gray-300"
                         }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Result count */}
      <p className="text-sm text-gray-500">
        Showing <span className="text-gray-300 font-medium">{resultCount}</span>{" "}
        of <span className="text-gray-300 font-medium">{totalCount}</span>{" "}
        products
      </p>
    </div>
  );
};

export default ProductFilters;
