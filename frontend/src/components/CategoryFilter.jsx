import { useState } from 'react';
import { ChevronDown, Tag } from 'lucide-react';

const CategoryFilter = ({ categories, onCategoryChange }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (id) => {
    setSelectedCategory(id);
    setIsOpen(false);
    onCategoryChange(id);
  };

  const label = categories.find(c => c._id === selectedCategory)?.name || 'Category';
  const hasActive = !!selectedCategory;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-2 text-sm border rounded-lg transition-all ${
          hasActive 
            ? 'border-indigo-300 bg-indigo-50 text-indigo-700' 
            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
        }`}
      >
        <Tag className="h-4 w-4" />
        <span className="truncate max-w-[100px]">{label}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute z-20 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 max-h-56 overflow-y-auto">
            <button
              onClick={() => handleSelect('')}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${!hasActive ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600'}`}
            >
              All Categories
            </button>
            <div className="border-t border-gray-100 my-1" />
            {categories.map(cat => (
              <button
                key={cat._id}
                onClick={() => handleSelect(cat._id)}
                className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${selectedCategory === cat._id ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CategoryFilter;