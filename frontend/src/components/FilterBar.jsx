import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';

const FilterBar = ({ categories, onSearch, onCategoryChange, onPriceChange }) => (
  <div className="sticky top-16 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 py-3">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <SearchBar onSearch={onSearch} />
        <div className="flex items-center gap-2">
          <CategoryFilter categories={categories} onCategoryChange={onCategoryChange} />
          <PriceFilter onPriceChange={onPriceChange} />
        </div>
      </div>
    </div>
  </div>
);

export default FilterBar;