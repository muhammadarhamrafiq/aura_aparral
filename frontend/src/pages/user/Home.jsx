import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  Truck,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
  Loader2,
} from "lucide-react";
import api from "../../api/axiosConfig";
import ProductCard from "../../components/ProductCard";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Replace the useEffect in Home.jsx with this:

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        // Fetch ONLY 4 products, sorted by newest (uses createdAt index)
        const res = await api.get("/products?limit=4&sort=-createdAt");
        setFeaturedProducts(res.data.products || res.data); // Handle both response formats
      } catch (error) {
        console.error("Failed to fetch featured products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="bg-white">
      {/* ==========================================
          1. HERO SECTION 
          ========================================== */}
      <section className="relative h-[85vh] min-h-150 w-full flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80')",
          }}
        >
          {/* Dark Overlay for text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-sm md:text-base font-medium tracking-[0.3em] text-gray-200 uppercase mb-4 animate-fade-in-down">
            New Season Arrivals
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            Elevate Your <br /> Everyday Style.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Discover our curated collection of premium essentials designed for
            comfort, durability, and timeless elegance.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-full text-sm font-bold tracking-wide hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            SHOP THE COLLECTION
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ==========================================
          2. VALUE PROPOSITION BAR
          ========================================== */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center justify-center gap-4">
            <Truck className="text-indigo-600" size={28} />
            <div>
              <h3 className="font-bold text-gray-900">Free Shipping</h3>
              <p className="text-sm text-gray-500">On orders over $100</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <RefreshCw className="text-indigo-600" size={28} />
            <div>
              <h3 className="font-bold text-gray-900">Easy Returns</h3>
              <p className="text-sm text-gray-500">30-day return policy</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <ShieldCheck className="text-indigo-600" size={28} />
            <div>
              <h3 className="font-bold text-gray-900">Secure Checkout</h3>
              <p className="text-sm text-gray-500">100% protected payments</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          3. SHOP BY CATEGORY
          ========================================== */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
            Shop by Category
          </h2>
          <p className="mt-3 text-gray-600">
            Find exactly what you're looking for.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Men's Category Card */}
          <Link
            to="/shop"
            className="group relative h-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
          >
            <img
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80"
              alt="Men's Collection"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <h3 className="text-3xl font-bold mb-2">Men</h3>
              <span className="flex items-center gap-2 text-sm font-medium tracking-wide border-b border-white pb-1 group-hover:border-indigo-400 group-hover:text-indigo-400 transition-colors">
                EXPLORE <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          {/* Women's Category Card */}
          <Link
            to="/shop"
            className="group relative h-[400px] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
          >
            <img
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80"
              alt="Women's Collection"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <h3 className="text-3xl font-bold mb-2">Women</h3>
              <span className="flex items-center gap-2 text-sm font-medium tracking-wide border-b border-white pb-1 group-hover:border-indigo-400 group-hover:text-indigo-400 transition-colors">
                EXPLORE <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ==========================================
          4. FEATURED PRODUCTS
          ========================================== */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
                Trending Now
              </h2>
              <p className="mt-3 text-gray-600">
                Our most popular pieces this week.
              </p>
            </div>
            <Link
              to="/shop"
              className="hidden md:flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center md:hidden">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600"
            >
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          5. NEWSLETTER / FOOTER CTA
          ========================================== */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join the Aura Community</h2>
          <p className="text-gray-400 mb-8">
            Subscribe to get special offers, free giveaways, and exclusive
            deals.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-indigo-600 font-bold hover:bg-indigo-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
