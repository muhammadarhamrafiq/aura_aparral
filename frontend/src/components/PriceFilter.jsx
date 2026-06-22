import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import ProductCard from '../../components/ProductCard';
import ShopSidebar from '../../components/ShopSidebar';
import SearchBar from '../../components/SearchBar';
import { Loader2, ChevronDown } from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Filter & Sort states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('-createdAt'); // Default: Newest

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/products/categories');
        setCategories(res.data);
      } catch (err) { console.error(err); }
    };
    fetchCategories();
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        params.append('page', currentPage);
        params.append('limit', 12); // Show 12 per page for better grid look
        params.append('sort', sortBy);
        
        if (searchTerm) params.append('search', searchTerm);
        if (selectedCategory) params.append('category', selectedCategory);
        if (priceRange.min) params.append('minPrice', priceRange.min);
        if (priceRange.max) params.append('maxPrice', priceRange.max);

        const response = await api.get(`/products?${params.toString()}`);
        
        if (Array.isArray(response.data)) {
          setProducts(response.data);
          setTotalPages(1);
        } else {
          setProducts(response.data.products || []);
          setTotalPages(response.data.totalPages || 1);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [currentPage, searchTerm, selectedCategory, priceRange, sortBy]);

  // Handlers that reset pagination
  const handleFilterChange = (setter) => (val) => {
    setter(val);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setPriceRange({ min: '', max: '' });
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      
      {/* ==========================================
          1. EDITORIAL PAGE HEADER
          ========================================== */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">The Collection</h1>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Explore our curated selection of premium essentials, designed for the modern wardrobe.
          </p>
          
          {/* Search Bar centered below header */}
          <div className="mt-8 max-w-xl mx-auto">
            <SearchBar onSearch={handleFilterChange(setSearchTerm)} />
          </div>
        </div>
      </div>

      {/* ==========================================
          2. MAIN CONTENT (SIDEBAR + GRID)
          ========================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-4 lg:gap-10">
          
          {/* LEFT: FILTERS SIDEBAR (Hidden on mobile for now to keep it clean) */}
          <aside className="hidden lg:block lg:col-span-1">
            <ShopSidebar 
              categories={categories}
              selectedCategory={selectedCategory}
              priceRange={priceRange}
              onCategoryChange={handleFilterChange(setSelectedCategory)}
              onPriceChange={(range) => { setPriceRange(range); setCurrentPage(1); }}
              onClearAll={clearAllFilters}
            />
          </aside>

          {/* RIGHT: PRODUCTS AREA */}
          <div className="lg:col-span-3">
            
            {/* Toolbar: Result Count & Sort Dropdown */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
              <p className="text-sm text-gray-500">
                Showing <span className="font-bold text-gray-900">{products.length}</span> results
              </p>
              
              {/* Sort Dropdown */}
              <div className="relative">
                <select 
                  value={sortBy} 
                  onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
                  className="appearance-none bg-transparent border-none text-sm font-medium text-gray-700 focus:ring-0 cursor-pointer pr-6"
                >
                  <option value="-createdAt">Newest Arrivals</option>
                  <option value="price:1">Price: Low to High</option>
                  <option value="price:-1">Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Active Filters Tags (Mobile & Desktop) */}
            {(selectedCategory || priceRange.min || priceRange.max) && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gray-900 text-white">
                    {categories.find(c => c._id === selectedCategory)?.name}
                    <button onClick={() => handleFilterChange(setSelectedCategory)('')} className="hover:text-gray-300">×</button>
                  </span>
                )}
                {(priceRange.min || priceRange.max) && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gray-900 text-white">
                    ${priceRange.min || 0} - ${priceRange.max || '∞'}
                    <button onClick={() => { setPriceRange({min:'', max:''}); setCurrentPage(1); }} className="hover:text-gray-300">×</button>
                  </span>
                )}
              </div>
            )}

            {/* Product Grid */}
            {loading ? (
              <div className="flex justify-center items-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-gray-900" />
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-4 mt-12">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-5 py-2 text-sm font-medium border border-gray-300 rounded-full hover:bg-gray-900 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-gray-600">Page {currentPage} of {totalPages}</span>
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-5 py-2 text-sm font-medium border border-gray-300 rounded-full hover:bg-gray-900 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-24 bg-white rounded-xl border border-gray-100">
                <p className="text-gray-900 text-lg font-medium">No products found</p>
                <p className="text-gray-500 text-sm mt-2">Try adjusting your filters to find what you're looking for.</p>
                <button onClick={clearAllFilters} className="mt-6 px-6 py-2 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-indigo-600 transition-colors">
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;