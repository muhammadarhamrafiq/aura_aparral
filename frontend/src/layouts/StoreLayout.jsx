import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';

const StoreLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="grow">
        {/* Outlet renders the child routes (Home, Shop, etc.) */}
        <Outlet /> 
      </main>
      <footer className="bg-white border-t border-gray-100 py-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Aura Apparel. All rights reserved.
      </footer>
    </div>
  );
};

export default StoreLayout;