import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import api from '../../api/axiosConfig';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';
import { Minus, Plus, ShoppingBag, Loader2, ArrowLeft, Check } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        // Set default size if available
        if (res.data.sizes && res.data.sizes.length > 0) {
          setSelectedSize(res.data.sizes[0]);
        }
      } catch (err) {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    // Scroll to top on new product
    window.scrollTo(0, 0); 
  }, [id]);

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      toast.error('Please select a size.');
      return;
    }
    
    // Add to cart 'quantity' times
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity} x ${product.name} added to bag!`, { icon: '🛍️' });
  };

  if (loading) return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin text-gray-900" /></div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!product) return null;

  const imageUrl = product.images?.[0] || 'https://via.placeholder.com/800x1000?text=Aura+Apparel';

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb / Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft size={16} /> Back to Shop
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          
          {/* LEFT: IMAGE */}
          <div className="relative aspect-[4/5] w-full bg-gray-100 rounded-2xl overflow-hidden mb-10 lg:mb-0">
            <img 
              src={imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover object-center"
            />
            {product.stockQuantity <= 5 && product.stockQuantity > 0 && (
              <span className="absolute top-6 left-6 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                Only {product.stockQuantity} left
              </span>
            )}
            {product.stockQuantity === 0 && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="bg-white text-gray-900 text-lg font-bold px-6 py-3 rounded-full">Sold Out</span>
              </div>
            )}
          </div>

          {/* RIGHT: DETAILS */}
          <div className="lg:py-10 flex flex-col">
            <p className="text-sm font-medium text-indigo-600 uppercase tracking-wider mb-2">
              {product.category?.name || 'Collection'}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-gray-900 mb-8">${product.price.toFixed(2)}</p>

            <p className="text-base text-gray-600 leading-relaxed mb-10">{product.description}</p>

            {/* SIZE SELECTOR */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Select Size</h3>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 border rounded-lg text-sm font-medium transition-all ${
                        selectedSize === size
                          ? 'border-gray-900 bg-gray-900 text-white shadow-md'
                          : 'border-gray-200 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QUANTITY & ADD TO CART */}
            <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-8 border-t border-gray-100">
              {/* Quantity Selector */}
              <div className="flex items-center border border-gray-300 rounded-full w-full sm:w-auto">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-3 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-6 text-base font-medium text-gray-900 min-w-[40px] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => Math.min(product.stockQuantity, q + 1))}
                  className="p-3 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Add to Bag Button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stockQuantity === 0}
                className={`flex-1 flex items-center justify-center gap-3 py-4 px-8 rounded-full text-base font-bold tracking-wide transition-all ${
                  product.stockQuantity === 0
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-900 text-white hover:bg-indigo-600 hover:shadow-lg transform hover:-translate-y-0.5'
                }`}
              >
                <ShoppingBag size={20} />
                {product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Bag'}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-gray-50 rounded-xl">
                <Check className="mx-auto h-5 w-5 text-green-500 mb-2" />
                <p className="text-xs font-medium text-gray-600">Free Shipping</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <Check className="mx-auto h-5 w-5 text-green-500 mb-2" />
                <p className="text-xs font-medium text-gray-600">Easy Returns</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <Check className="mx-auto h-5 w-5 text-green-500 mb-2" />
                <p className="text-xs font-medium text-gray-600">Secure Checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;