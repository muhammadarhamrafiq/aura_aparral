import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [newProduct, setNewProduct] = useState({
    name: '', description: '', price: '', stockQuantity: '', category: '', sizes: []
  });

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([api.get('/products'), api.get('/products/categories')]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
      if (catRes.data.length > 0) {
        setNewProduct(prev => ({ ...prev, category: catRes.data[0]._id }));
      }
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products', {
        ...newProduct,
        price: parseFloat(newProduct.price),
        stockQuantity: parseInt(newProduct.stockQuantity),
        sizes: newProduct.sizes.split(',').map(s => s.trim()).filter(s => s) // Convert comma separated string to array
      });
      toast.success('Product added successfully!');
      setNewProduct({ name: '', description: '', price: '', stockQuantity: '', category: categories[0]?._id || '', sizes: '' });
      fetchData();
    } catch (error) {
      toast.error('Failed to add product');
    }
  };

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin h-8 w-8 text-indigo-600" /></div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Products</h1>

      {/* Add Product Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Add New Product</h2>
        <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Product Name" required value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="p-2 border border-gray-300 rounded-lg" />
          <input type="text" placeholder="Sizes (comma separated, e.g. S, M, L)" value={newProduct.sizes} onChange={(e) => setNewProduct({...newProduct, sizes: e.target.value})} className="p-2 border border-gray-300 rounded-lg" />
          <input type="number" placeholder="Price" required value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} className="p-2 border border-gray-300 rounded-lg" />
          <input type="number" placeholder="Stock Quantity" required value={newProduct.stockQuantity} onChange={(e) => setNewProduct({...newProduct, stockQuantity: e.target.value})} className="p-2 border border-gray-300 rounded-lg" />
          <select value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} className="p-2 border border-gray-300 rounded-lg md:col-span-2">
            {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
          </select>
          <textarea placeholder="Description" required value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} className="p-2 border border-gray-300 rounded-lg md:col-span-2" rows="2" />
          <button type="submit" className="md:col-span-2 bg-gray-900 text-white py-2 rounded-lg hover:bg-indigo-600 transition-colors font-medium">Add Product</button>
        </form>
      </div>

      {/* Products Table */}
      <div className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((prod) => (
              <tr key={prod._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{prod.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{prod.category?.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${prod.price.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${prod.stockQuantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {prod.stockQuantity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProducts;