import { Link, useSearchParams } from 'react-router-dom';
import type { Product } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import { useProductFilters } from '../hooks/useProductFilters';

interface ProductsProps {
  addToCart: (product: Product) => void;
}

export default function Products({ addToCart }: ProductsProps) {
  const { products, loading, error } = useProducts();
  const [searchParams] = useSearchParams();
  const isOffersOnly = searchParams.get('offers') === 'true';

  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    filteredProducts,
  } = useProductFilters(products, isOffersOnly);

  return (
    <main className="flex-grow">
      <section className="max-w-6xl mx-auto px-4 py-12">
        {/* Page Title & Search */}
        <div className="border-b border-gray-200 dark:border-gray-800 pb-6 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              {isOffersOnly ? 'Special Offers' : 'All Products'}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {isOffersOnly
                ? 'Save big on our discounted tech and desk accessories'
                : 'Browse our collection of tech and desk accessories'}
            </p>
          </div>

          <div className="w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm transition cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'font-semibold bg-blue-600 text-white'
                  : 'font-medium bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-12">
            Loading products...
          </p>
        ) : error ? (
          <p className="text-center text-red-600 dark:text-red-400 py-12">
            {error}
          </p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-12">
            No products found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
              >
                <Link to={`/product/${product.id}`} className="flex flex-col flex-grow group">
                  <div className="h-52 w-full bg-white overflow-hidden p-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="px-5 pt-5 flex flex-col flex-grow">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase mb-1">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100 dark:border-gray-800">
                      <div>
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          ${product.price}
                        </span>
                        {product.oldPrice && (
                          <span className="text-sm text-gray-400 dark:text-gray-500 line-through ml-1">
                            ${product.oldPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-yellow-600 dark:text-yellow-400">
                        ★ {product.rating ?? 4.8}
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="p-5 pt-4">
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold py-2.5 rounded-lg hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}