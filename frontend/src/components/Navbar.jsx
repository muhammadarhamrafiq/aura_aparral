import { Link, useLocation } from 'react-router';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // TODO: We will connect this to our Cart Context later. 
  // For now, it's hardcoded to 2 to show you how the badge looks.
  const cartCount = 2; 

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Track Order', path: '/track-order' },
  ];

  // Helper to check if a link is active
  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tighter text-gray-900">
          AURA<span className="text-indigo-600">.</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex md:gap-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-indigo-600 ${
                isActive(link.path) 
                  ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1' 
                  : 'text-gray-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side: Search, Cart, Mobile Menu */}
        <div className="flex items-center gap-x-4">
          <button className="text-gray-600 hover:text-indigo-600 transition-colors hidden sm:block">
            <Search size={20} />
          </button>
          
          {/* Cart Icon with Badge */}
          <Link to="/checkout" className="relative text-gray-600 hover:text-indigo-600 transition-colors">
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block text-base font-medium ${
                isActive(link.path) ? 'text-indigo-600' : 'text-gray-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;