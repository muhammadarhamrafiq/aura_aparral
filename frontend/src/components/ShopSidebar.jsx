import { X } from 'lucide-react';

const ShopSidebar = ({ 
  categories, 
  selectedCategory, 
  priceRange, 
  onCategoryChange, 
  onPriceChange, 
  onClearAll,
  onCloseMobile
}) => {
  
  const handlePriceApply = (type, value) => {
    onPriceChange({ ...priceRange, [type]: value });
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-fit sticky top-24">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">Filters</h2>
        <button 
          onClick={onClearAll}
          className="text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Categories Section */}
      <div className="mb-8">
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Categories</h3>
        <ul className="space-y-3">
          <li>
            <button
              onClick={() => onCategoryChange('')}
              className={`text-sm transition-colors ${
                selectedCategory === '' ? 'text-indigo-600 font-bold' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All Collections
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat._id}>
              <button
                onClick={() => onCategoryChange(cat._id)}
                className={`text-sm transition-colors flex items-center justify-between w-full ${
                  selectedCategory === cat._id ? 'text-indigo-600 font-bold' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>{cat.name}</span>
                {selectedCategory === cat._id && <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Section */}
      <div className="mb-6">
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Price Range</h3>
        <div className="flex items-center gap-3">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) => handlePriceApply('min', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) => handlePriceApply('max', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
      </div>

    </div>
  );
};

export default ShopSidebar;