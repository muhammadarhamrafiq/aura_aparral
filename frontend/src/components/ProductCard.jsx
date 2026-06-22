import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import { Link } from 'react-router'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to bag!`, {
      icon: '🛍️',
      style: { borderRadius: '10px', background: '#333', color: '#fff' },
    });
  };

  // Fallback image if the product doesn't have one yet
  const imageUrl = product.images?.[0] || 'https://via.placeholder.com/400x500?text=Aura+Apparel';

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white hover:shadow-lg transition-shadow duration-300">
      
      {/* MAKE IMAGE CLICKABLE */}
      <Link to={`/product/${product._id}`} className="block aspect-[3/4] w-full overflow-hidden bg-gray-100">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {/* MAKE TITLE CLICKABLE */}
        <Link to={`/product/${product._id}`} className="text-sm font-medium text-gray-900 truncate hover:text-indigo-600 transition-colors">
          {product.name}
        </Link>
        
        <p className="mt-1 text-xs text-gray-500 capitalize">{product.category?.name || 'Uncategorized'}</p>
        
        <div className="mt-auto flex items-center justify-between pt-4">
          <p className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</p>
          
          {/* KEEP ADD BUTTON AS IS (Stops propagation so clicking Add doesn't navigate) */}
          <button
            onClick={(e) => { e.preventDefault(); handleAddToCart(); }}
            disabled={product.stockQuantity === 0}
            className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              product.stockQuantity === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-indigo-600'
            }`}
          >
            <ShoppingBag size={14} />
            {product.stockQuantity === 0 ? 'Sold Out' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;