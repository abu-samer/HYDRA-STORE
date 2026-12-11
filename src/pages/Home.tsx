import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { useProducts } from '../hooks/useProducts';

interface HomeProps {
  addToCart: (product: Product) => void;
}

export default function Home({ addToCart }: HomeProps) {
  const { products, loading, error } = useProducts();
  const featuredProducts = products.slice(0, 3);

  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
        <span className="inline-block px-4 py-1 mb-4 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/40 rounded-full">
          New Arrivals 2026
        </span>

        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Simple Tech for <span className="text-blue-600 dark:text-blue-400">Everyday Use</span>
        </h1>

        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-8">
          Find reliable headphones, keyboards, and desk accessories designed for daily work and study.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/products"
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Shop Now
          </Link>
          <Link
            to="/products"
            className="px-6 py-3 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-semibold border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="max-w-6xl mx-auto px-4 py-12 scroll-mt-16">
        <div className="mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Check out some of our most popular items
          </p>
        </div>

        {/* Products Grid */}
        {loading ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-12 mb-16">
            Loading featured products...
          </p>
        ) : error ? (
          <p className="text-center text-red-600 dark:text-red-400 py-12 mb-16">
            {error}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {featuredProducts.map((product) => (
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

        {/* Store Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white dark:bg-gray-900 p-8 border border-gray-200 dark:border-gray-800 rounded-xl">
          <Link to="/shipping" className="block hover:opacity-80 transition">
            <div className="text-2xl mb-3">🚚</div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">Fast Delivery</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Quick shipping to your door with live order tracking.
            </p>
          </Link>

          <Link to="/warranty" className="block hover:opacity-80 transition">
            <div className="text-2xl mb-3">🛡️</div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">2-Year Warranty</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Free replacement if you face any technical issues.
            </p>
          </Link>

          <div>
            <div className="text-2xl mb-3">⭐</div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">Good Quality</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Built with durable materials made to last.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}